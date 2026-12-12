/**
 * Knex Migration: 2026121203_enable_rls_on_public_tables.js
 * Bật Row Level Security (RLS) cho toàn bộ bảng trong schema public
 * nhằm chặn truy cập trực tiếp không kiểm soát qua Supabase Data API (anon/authenticated),
 * trong khi backend Express/Knex (postgres / service_role) vẫn hoạt động bình thường.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const PUBLIC_TABLES = [
  "knex_migrations",
  "knex_migrations_lock",
  "blog_categories",
  "blog_articles",
  "blog_comments",
  "artisans",
  "craft_categories",
  "craft_products",
  "tours",
  "tour_bookings",
  "trip_inquiries",
  "newsletter_subscriptions",
  "view_logs",
  "media_files",
  "tags",
  "article_tags",
  "site_settings",
  "activity_logs",
  "hero_banners",
  "heritage_waypoints",
  "testimonials",
  "gallery_photos",
  "digital_heritage_sites",
  "digital_models_3d",
  "digital_inscriptions",
];

exports.up = async function (knex) {
  for (const tbl of PUBLIC_TABLES) {
    if (await knex.schema.hasTable(tbl)) {
      await knex.raw(`ALTER TABLE "public"."${tbl}" ENABLE ROW LEVEL SECURITY;`);
    }
  }
  await knex.raw(
    `ALTER VIEW IF EXISTS "public"."view_logs_daily_summary" SET (security_invoker = true);`
  );
  await knex.raw(`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM pg_proc p
        JOIN pg_namespace n ON n.oid = p.pronamespace
        WHERE n.nspname = 'public' AND p.proname = 'handle_new_user'
      ) THEN
        REVOKE EXECUTE ON FUNCTION "public"."handle_new_user"() FROM PUBLIC, anon, authenticated;
      END IF;
    END $$;
  `);
};

exports.down = async function (knex) {
  for (const tbl of PUBLIC_TABLES) {
    if (await knex.schema.hasTable(tbl)) {
      await knex.raw(`ALTER TABLE "public"."${tbl}" DISABLE ROW LEVEL SECURITY;`);
    }
  }
};
