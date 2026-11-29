/**
 * Knex Migration: 2026111501_create_heritage_waypoints_and_testimonials.js
 * Quản lý phiên bản bảng Điểm di sản (Waypoints/Stations) và Đánh giá (Testimonials)
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  // 1. Bảng heritage_waypoints (Đồng bộ từ champaData WAYPOINTS & baohDanaTourGuideData)
  const hasWaypoints = await knex.schema.hasTable("heritage_waypoints");
  if (!hasWaypoints) {
    await knex.schema.createTable("heritage_waypoints", (table) => {
      table.increments("id").primary();
      table.string("slug", 100).notNullable().unique().index();
      table.integer("order_index").defaultTo(0).index();
      table.string("title", 255).notNullable();
      table.string("short_name", 100).notNullable();
      table.string("ancient_name", 150).nullable();
      table.string("district", 150).notNullable();
      table.string("sub", 255).nullable();
      table.string("distance", 100).notNullable();
      table.string("open_hours", 100).notNullable();
      table.string("badge", 100).notNullable();
      table.string("badge_class", 100).notNullable();
      table.text("rules").nullable();
      table.jsonb("coords").notNullable().defaultTo("[]");
      table.text("google_maps_url").nullable();
      table.text("image").nullable();
      table.text("tagline").nullable();
      table.text("summary").nullable();
      table.jsonb("paragraphs").defaultTo("[]");
      table.jsonb("highlights").defaultTo("[]");
      table.boolean("is_active").defaultTo(true).index();
      table.timestamp("created_at").defaultTo(knex.fn.now());
      table.timestamp("updated_at").defaultTo(knex.fn.now());
    });
  }

  // 2. Bảng testimonials (Đồng bộ từ champaData TESTIMONIALS)
  const hasTestimonials = await knex.schema.hasTable("testimonials");
  if (!hasTestimonials) {
    await knex.schema.createTable("testimonials", (table) => {
      table.increments("id").primary();
      table.string("slug", 100).notNullable().unique().index();
      table.string("author_name", 150).notNullable();
      table.string("author_title", 200).notNullable();
      table.string("initials", 10).notNullable();
      table.text("quote").notNullable();
      table.string("avatar_class", 100).defaultTo("bg-primary-fixed text-primary");
      table.decimal("rating", 2, 1).defaultTo(5.0);
      table.integer("display_order").defaultTo(0).index();
      table.boolean("is_active").defaultTo(true).index();
      table.timestamp("created_at").defaultTo(knex.fn.now());
      table.timestamp("updated_at").defaultTo(knex.fn.now());
    });
  }

  // 3. Mở rộng bảng artisans nếu thiếu cột
  const hasArtisans = await knex.schema.hasTable("artisans");
  if (hasArtisans) {
    const hasProductImage = await knex.schema.hasColumn("artisans", "product_image");
    if (!hasProductImage) {
      await knex.schema.alterTable("artisans", (table) => {
        table.text("product_image").nullable();
        table.string("product_name", 255).nullable();
        table.jsonb("featured_product_ids").defaultTo("[]");
      });
    }
  }
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("testimonials");
  await knex.schema.dropTableIfExists("heritage_waypoints");
  const hasArtisans = await knex.schema.hasTable("artisans");
  if (hasArtisans) {
    const hasProductImage = await knex.schema.hasColumn("artisans", "product_image");
    if (hasProductImage) {
      await knex.schema.alterTable("artisans", (table) => {
        table.dropColumn("product_image");
        table.dropColumn("product_name");
        table.dropColumn("featured_product_ids");
      });
    }
  }
};
