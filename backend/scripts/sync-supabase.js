#!/usr/bin/env node
/**
 * Supabase & Google Cloud Run Database Synchronization Script
 * =========================================================================
 * Đồng bộ hóa toàn diện Cơ sở dữ liệu Supabase PostgreSQL cho dự án ChampaWeb:
 * 1. Kiểm tra kết nối & tự động chuẩn hóa Connection Pooler (cổng 6543 -> 5432).
 * 2. Giữ khóa phân tán độc quyền (PostgreSQL Advisory Lock) chống race-condition khi Cloud Run scale.
 * 3. Chạy toàn bộ Knex Migrations còn thiếu lên Supabase.
 * 4. Chạy Idempotent Database Seeders (02_champa_data_migration_seed & 01_initial_heritage_data).
 * 5. Thiết lập Supabase Row Level Security (RLS) & cấp quyền truy cập bảng cho role `anon` / `authenticated`.
 * 6. Kiểm tra & xuất bảng báo cáo kiểm toán số lượng bản ghi sau khi đồng bộ.
 * =========================================================================
 */

const path = require("path");
const knex = require("knex");

// Tự động nạp biến môi trường từ backend/.env hoặc root .env
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const MIGRATION_LOCK_KEY = 74291847;

// =========================================================================
// 1. CLI FLAGS & ARGUMENT PARSING
// =========================================================================
const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`
📦 [Dana Community Tourism] - Supabase Database Sync CLI

Cú pháp:
  node scripts/sync-supabase.js [options]
  npm run db:sync:supabase -- [options]

Các tùy chọn:
  --url <connection_string>  Ghi đè DATABASE_URL kết nối trực tiếp đến Supabase
  --migrate-only             Chỉ áp dụng các file migration chưa chạy
  --seed-only                Chỉ chạy seeder nạp dữ liệu di sản (idempotent upsert)
  --rls-only                 Chỉ cấu hình Row Level Security (RLS) & Grant quyền Supabase
  --verify-only              Chỉ kiểm tra kết nối & đếm số lượng bản ghi hiện có
  --no-rls                   Bỏ qua bước cấu hình RLS & Grants
  -h, --help                 Hiển thị hướng dẫn này

Ví dụ thực tế:
  DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres" npm run db:sync:supabase
  npm run db:sync:supabase -- --url "postgresql://..." --verify-only
`);
  process.exit(0);
}

const isMigrateOnly = args.includes("--migrate-only");
const isSeedOnly = args.includes("--seed-only");
const isRlsOnly = args.includes("--rls-only");
const isVerifyOnly = args.includes("--verify-only");
const skipRls = args.includes("--no-rls");

let customUrl = null;
const urlIndex = args.indexOf("--url");
if (urlIndex !== -1 && args[urlIndex + 1]) {
  customUrl = args[urlIndex + 1];
}

const rawDatabaseUrl =
  customUrl ||
  process.env.DATABASE_URL ||
  process.env.SUPABASE_DB_URL ||
  process.env.SUPABASE_DATABASE_URL;

if (!rawDatabaseUrl) {
  console.error("❌ [LỖI] Không tìm thấy biến môi trường DATABASE_URL hoặc tham số --url!");
  console.error("💡 Hướng dẫn: Cung cấp connection string của Supabase qua .env hoặc CLI:");
  console.error('   DATABASE_URL="postgresql://postgres:PASSWORD@db.xxx.supabase.co:5432/postgres" npm run db:sync:supabase');
  process.exit(1);
}

// =========================================================================
// 2. SUPABASE CONNECTION STRING SANITIZATION
// =========================================================================
function sanitizeSupabaseUrl(urlString) {
  let cleaned = urlString.trim();

  // Supabase Pooler: Port 6543 là Transaction Mode (PgBouncer)
  // Knex migration & Advisory Locks yêu cầu Session Mode hoặc Direct connection (Port 5432).
  if (cleaned.includes("pooler.supabase.com:6543")) {
    console.log("ℹ️ [SUPABASE DETECTED] Phát hiện Transaction Pooler (cổng 6543).");
    console.log("🔄 Tự động chuyển hướng sang Session Pooler (cổng 5432) để tương thích hoàn toàn với Knex DDL migrations & Advisory locks...");
    cleaned = cleaned.replace("pooler.supabase.com:6543", "pooler.supabase.com:5432");
  }

  return cleaned;
}

const targetUrl = sanitizeSupabaseUrl(rawDatabaseUrl);
const isSupabase =
  targetUrl.includes("supabase.co") || targetUrl.includes("pooler.supabase.com");

console.log("\n=======================================================");
console.log("🚀 KHỞI ĐỘNG TIẾN TRÌNH ĐỒNG BỘ DỮ LIỆU SUPABASE");
console.log("=======================================================");
console.log(`🌐 Target Host: ${targetUrl.replace(/:[^:@]+@/, ":****@")}`);
console.log(`📡 Nền tảng: ${isSupabase ? "Supabase Cloud PostgreSQL" : "PostgreSQL Server"}`);
console.log(`⚙️ Chế độ chạy: ${
  isVerifyOnly
    ? "Chỉ kiểm tra (Verify Only)"
    : isMigrateOnly
    ? "Chỉ Migration"
    : isSeedOnly
    ? "Chỉ Seeder"
    : isRlsOnly
    ? "Chỉ cấu hình RLS & Grants"
    : "Đồng bộ toàn diện (Migration + Seed + RLS + Verify)"
}`);

// =========================================================================
// 3. KHỞI TẠO KNEX CLIENT VỚI CẤU HÌNH SSL SUPABASE
// =========================================================================
const db = knex({
  client: "pg",
  connection: {
    connectionString: targetUrl,
    ssl: isSupabase || process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
  },
  pool: {
    min: 1,
    max: 5,
    acquireTimeoutMillis: 30000,
  },
  migrations: {
    directory: path.resolve(__dirname, "../database/migrations"),
    tableName: "knex_migrations",
  },
  seeds: {
    directory: path.resolve(__dirname, "../database/seeds"),
  },
});

// =========================================================================
// 4. MAIN SYNCHRONIZATION WORKFLOW
// =========================================================================
async function runSync() {
  let lockAcquired = false;

  try {
    // BƯỚC 1: KIỂM TRA KẾT NỐI & PHIÊN BẢN DATABASE
    console.log("\n⏳ [1/5] Đang kiểm tra kết nối đến PostgreSQL / Supabase...");
    const connCheck = await db.raw("SELECT version(), current_database(), current_user;");
    const dbInfo = connCheck.rows[0];
    console.log(`✅ Kết nối thành công! Database: "${dbInfo.current_database}" | User: "${dbInfo.current_user}"`);
    console.log(`📌 Phiên bản: ${dbInfo.version.split(" on ")[0]}`);

    if (isVerifyOnly) {
      await printAuditReport();
      return;
    }

    // BƯỚC 2: GIỮ KHÓA PHÂN TÁN POSTGRESQL (ADVISORY LOCK)
    console.log("\n⏳ [2/5] Đang yêu cầu khóa phân tán độc quyền (PostgreSQL Advisory Lock)...");
    const lockRes = await db.raw("SELECT pg_try_advisory_lock(?) AS acquired;", [MIGRATION_LOCK_KEY]);
    lockAcquired = lockRes.rows[0]?.acquired;

    if (!lockAcquired) {
      console.warn("⚠️ [CẢNH BÁO] Không thể giữ khóa Advisory Lock. Có thể một tiến trình Cloud Run hoặc dev khác đang chạy migration.");
      console.warn("Vui lòng thử lại sau 30 giây hoặc đảm bảo không có tác vụ nào đang can thiệp.");
      return;
    }
    console.log("🔒 Đã giữ khóa phân tán độc quyền an toàn.");

    // Giải phóng stale lock nếu knex_migrations_lock bị kẹt
    try {
      const hasLockTable = await db.schema.hasTable("knex_migrations_lock");
      if (hasLockTable) {
        const lockRow = await db("knex_migrations_lock").first();
        if (lockRow && lockRow.is_locked) {
          console.warn("⚠️ Phát hiện stale lock trong knex_migrations_lock. Đang giải phóng...");
          await db.migrate.forceFreeMigrationsLock();
        }
      }
    } catch {
      // Bỏ qua nếu chưa có bảng
    }

    // BƯỚC 3: THỰC THI MIGRATIONS
    if (!isSeedOnly && !isRlsOnly) {
      console.log("\n⏳ [3/5] Đang kiểm tra và áp dụng Knex Migrations...");
      const [batchNo, log] = await db.migrate.latest();
      if (!log || log.length === 0) {
        console.log("✨ Cơ sở dữ liệu đã ở phiên bản mới nhất (không có migration tồn đọng).");
      } else {
        console.log(`🎉 Áp dụng thành công ${log.length} migration (Batch #${batchNo}):`);
        log.forEach((file) => console.log(`   + ${file}`));
      }
    } else {
      console.log("\n⏩ [3/5] Bỏ qua bước Migration theo tham số CLI.");
    }

    // BƯỚC 4: THỰC THI SEEDERS (IDEMPOTENT UPSERT)
    if (!isMigrateOnly && !isRlsOnly) {
      console.log("\n⏳ [4/5] Đang thực thi Seeder đồng bộ dữ liệu di sản (02_champa_data_migration_seed)...");
      const seedModule = require("../database/seeds/02_champa_data_migration_seed");
      await seedModule.seed(db);

      // Đồng thời chạy seeder mẫu người dùng & chuyên mục nếu chưa có
      try {
        const initialSeed = require("../database/seeds/01_initial_heritage_data");
        await initialSeed.seed(db);
        console.log("✅ Đã kiểm tra và đồng bộ cấu hình tài khoản & chuyên mục mẫu (01_initial_heritage_data).");
      } catch (seed1Err) {
        console.warn("ℹ️ Bỏ qua 01_initial_heritage_data (đã tồn tại hoặc schema khác):", seed1Err.message);
      }
    } else {
      console.log("\n⏩ [4/5] Bỏ qua bước Seeder theo tham số CLI.");
    }

    // BƯỚC 5: CẤU HÌNH SUPABASE RLS & GRANTS
    if (!skipRls && (isRlsOnly || (!isMigrateOnly && !isSeedOnly))) {
      console.log("\n⏳ [5/5] Đang cấu hình Supabase Row Level Security (RLS) & quyền truy cập Public...");
      await configureSupabaseRlsAndGrants();
    } else {
      console.log("\n⏩ [5/5] Bỏ qua bước cấu hình RLS & Grants.");
    }

    // BƯỚC 6: XUẤT BÁO CÁO KIỂM TOÁN DỮ LIỆU
    await printAuditReport();

    console.log("\n=======================================================");
    console.log("🎉 ĐỒNG BỘ CƠ SỞ DỮ LIỆU SUPABASE THÀNH CÔNG RỰC RỠ!");
    console.log("=======================================================\n");
  } catch (error) {
    console.error("\n❌ [LỖI NGHIÊM TRỌNG TRONG TIẾN TRÌNH ĐỒNG BỘ]:", error.message);
    console.error(error.stack);
    process.exitCode = 1;
  } finally {
    if (lockAcquired) {
      try {
        await db.raw("SELECT pg_advisory_unlock(?);", [MIGRATION_LOCK_KEY]);
        console.log("🔓 Đã giải phóng khóa phân tán PostgreSQL an toàn.");
      } catch (unlockErr) {
        console.warn("⚠️ Không thể giải phóng advisory lock:", unlockErr.message);
      }
    }
    await db.destroy();
  }
}

// =========================================================================
// 5. SUPABASE RLS & PUBLIC GRANTS HELPER
// =========================================================================
async function configureSupabaseRlsAndGrants() {
  const publicTables = [
    { table: "heritage_waypoints", filter: "is_active = true" },
    { table: "testimonials", filter: "is_active = true" },
    { table: "artisans", filter: "is_active = true" },
    { table: "craft_products", filter: "true" },
    { table: "tours", filter: "is_active = true" },
    { table: "site_settings", filter: "true" },
    { table: "blog_categories", filter: "true" },
    { table: "blog_articles", filter: "is_published = true" },
  ];

  try {
    // 1. Cấp quyền truy cập schema public cho anon & authenticated
    await db.raw(`
      GRANT USAGE ON SCHEMA public TO anon, authenticated;
      GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
      ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon, authenticated;
    `).catch((err) => {
      console.warn("ℹ️ Thông báo Grant Schema (có thể cần quyền superuser nếu không phải postgres user):", err.message);
    });

    // 2. Kích hoạt RLS & Thiết lập chính sách SELECT công khai
    for (const { table, filter } of publicTables) {
      const exists = await db.schema.hasTable(table);
      if (!exists) continue;

      const policyName = `Public read access for ${table}`;
      await db.raw(`
        ALTER TABLE public.${table} ENABLE ROW LEVEL SECURITY;
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_policies 
            WHERE tablename = '${table}' AND policyname = '${policyName}'
          ) THEN
            CREATE POLICY "${policyName}" ON public.${table}
              FOR SELECT TO anon, authenticated
              USING (${filter});
          END IF;
        END $$;
      `);
      console.log(`   🛡️ RLS & Policy: ${table} -> ${filter}`);
    }
    console.log("✅ Hoàn tất cấu hình bảo mật RLS và quyền truy cập Public cho Supabase.");
  } catch (rlsErr) {
    console.warn("⚠️ Cảnh báo cấu hình RLS:", rlsErr.message);
  }
}

// =========================================================================
// 6. BÁO CÁO KIỂM TOÁN BẢN GHI (AUDIT REPORT)
// =========================================================================
async function printAuditReport() {
  console.log("\n📊 BÁO CÁO KIỂM TOÁN DỮ LIỆU ĐÃ ĐỒNG BỘ TRÊN SUPABASE:");
  console.log("----------------------------------------------------------------------------------");

  const tablesToCheck = [
    { name: "heritage_waypoints", desc: "Trạm & Điểm di sản Champa" },
    { name: "testimonials", desc: "Đánh giá & Trải nghiệm thực tế" },
    { name: "artisans", desc: "Hồ sơ Nghệ nhân Bàu Trúc & Mỹ Nghiệp" },
    { name: "craft_products", desc: "Tác phẩm gốm & thổ cẩm thủ công" },
    { name: "tours", desc: "Hành trình & Tour di sản văn hóa" },
    { name: "site_settings", desc: "Cài đặt hệ thống, Carousel & Manifesto" },
    { name: "blog_articles", desc: "Bài viết khảo cứu văn hóa & lịch sử" },
    { name: "blog_categories", desc: "Chuyên mục khảo cứu" },
  ];

  for (const t of tablesToCheck) {
    const exists = await db.schema.hasTable(t.name);
    if (!exists) {
      console.log(`  ❌ ${t.name.padEnd(22)} | Chưa tồn tại bảng`);
      continue;
    }

    try {
      const countRes = await db(t.name).count("id as count").first().catch(async () => {
        // Fallback cho site_settings (primary key là key)
        return await db(t.name).count("* as count").first();
      });
      const count = countRes?.count || "0";
      console.log(`  ✅ ${t.name.padEnd(22)} | ${String(count).padStart(4)} bản ghi | ${t.desc}`);
    } catch (err) {
      console.log(`  ⚠️ ${t.name.padEnd(22)} | Lỗi đếm: ${err.message}`);
    }
  }

  // Hiển thị chi tiết các key đã nạp trong site_settings
  try {
    const settings = await db("site_settings").select("key");
    const keys = settings.map((s) => s.key).join(", ");
    console.log(`\n  🔑 Các cấu hình site_settings đã nạp: [${keys}]`);
  } catch {
    // Bỏ qua
  }

  console.log("----------------------------------------------------------------------------------");
}

// Khởi chạy tiến trình
runSync();
