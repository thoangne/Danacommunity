/**
 * Knex Migration: 2026121202_create_gallery_and_digital_heritage_tables.js
 * Tạo các bảng lưu trữ hoàn toàn trên PostgreSQL cho:
 * 1. gallery_photos (Kho ảnh văn hóa, băng ảnh cộng đồng trang chủ, carousel đời sống)
 * 2. digital_heritage_sites (Điểm di sản số hóa)
 * 3. digital_models_3d (Mô hình 3D hiện vật & kiến trúc)
 * 4. digital_inscriptions (Bản dập & giải mã văn bia cổ)
 *
 * Tất cả cột đường dẫn ảnh đều cho phép NULL để người dùng thay ảnh thật an toàn.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  // 1. Bảng gallery_photos
  if (!(await knex.schema.hasTable("gallery_photos"))) {
    await knex.schema.createTable("gallery_photos", (table) => {
      table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
      table.string("slug", 150).notNullable().unique();
      table.string("title", 255).notNullable();
      table.string("subtitle", 255).nullable();
      table.string("placement", 50).notNullable().defaultTo("culture_gallery");
      table.string("category", 60).notNullable().defaultTo("kalan");
      table.string("badge", 100).nullable();
      table.string("badge_class", 120).nullable();
      table.text("image_url").nullable();
      table.string("author", 150).nullable();
      table.string("location", 255).nullable();
      table.string("year", 20).nullable();
      table.text("description").nullable();
      table.text("curator_note").nullable();
      table.specificType("tags", "text[]").defaultTo("{}");
      table.integer("row_group").notNullable().defaultTo(1);
      table.integer("display_order").notNullable().defaultTo(0);
      table.boolean("is_active").notNullable().defaultTo(true);
      table.timestamp("created_at", { useTz: true }).defaultTo(knex.fn.now());
      table.timestamp("updated_at", { useTz: true }).defaultTo(knex.fn.now());

      table.index(["placement", "is_active", "display_order"], "idx_gallery_placement_active_order");
      table.index(["category"], "idx_gallery_category");
    });
  }

  // 2. Bảng digital_heritage_sites
  if (!(await knex.schema.hasTable("digital_heritage_sites"))) {
    await knex.schema.createTable("digital_heritage_sites", (table) => {
      table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
      table.string("slug", 150).notNullable().unique();
      table.string("name", 255).notNullable();
      table.string("ancient_name", 255).nullable();
      table.string("century", 100).nullable();
      table.string("district", 255).nullable();
      table.jsonb("coords").notNullable().defaultTo("[]");
      table.string("preservation_status", 100).notNullable().defaultTo("Đang bảo tồn tốt");
      table.string("scan_resolution", 150).nullable();
      table.text("model_3d_url").nullable();
      table.text("image_url").nullable();
      table.text("description").nullable();
      table.integer("artifacts_count").notNullable().defaultTo(0);
      table.integer("display_order").notNullable().defaultTo(0);
      table.boolean("is_active").notNullable().defaultTo(true);
      table.timestamp("created_at", { useTz: true }).defaultTo(knex.fn.now());
      table.timestamp("updated_at", { useTz: true }).defaultTo(knex.fn.now());

      table.index(["is_active", "display_order"], "idx_digital_sites_active_order");
    });
  }

  // 3. Bảng digital_models_3d
  if (!(await knex.schema.hasTable("digital_models_3d"))) {
    await knex.schema.createTable("digital_models_3d", (table) => {
      table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
      table.string("slug", 150).notNullable().unique();
      table.string("title", 255).notNullable();
      table.string("category", 60).notNullable().defaultTo("monument");
      table.string("material", 255).nullable();
      table.string("period", 150).nullable();
      table.string("origin", 255).nullable();
      table.string("polygon_count", 100).nullable();
      table.text("preview_image").nullable();
      table.text("model_url").nullable();
      table.text("description").nullable();
      table.jsonb("highlights").notNullable().defaultTo("[]");
      table.integer("display_order").notNullable().defaultTo(0);
      table.boolean("is_active").notNullable().defaultTo(true);
      table.timestamp("created_at", { useTz: true }).defaultTo(knex.fn.now());
      table.timestamp("updated_at", { useTz: true }).defaultTo(knex.fn.now());

      table.index(["is_active", "display_order"], "idx_digital_models_active_order");
    });
  }

  // 4. Bảng digital_inscriptions
  if (!(await knex.schema.hasTable("digital_inscriptions"))) {
    await knex.schema.createTable("digital_inscriptions", (table) => {
      table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
      table.string("code", 100).notNullable().unique();
      table.string("title", 255).notNullable();
      table.string("language", 100).notNullable().defaultTo("Chăm Cổ");
      table.string("material", 255).nullable();
      table.string("found_location", 255).nullable();
      table.string("preservation_place", 255).nullable();
      table.text("transliteration_snippet").nullable();
      table.text("vietnamese_meaning").nullable();
      table.text("image_url").nullable();
      table.integer("display_order").notNullable().defaultTo(0);
      table.boolean("is_active").notNullable().defaultTo(true);
      table.timestamp("created_at", { useTz: true }).defaultTo(knex.fn.now());
      table.timestamp("updated_at", { useTz: true }).defaultTo(knex.fn.now());

      table.index(["is_active", "display_order"], "idx_digital_inscriptions_active_order");
    });
  }
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("digital_inscriptions");
  await knex.schema.dropTableIfExists("digital_models_3d");
  await knex.schema.dropTableIfExists("digital_heritage_sites");
  await knex.schema.dropTableIfExists("gallery_photos");
};
