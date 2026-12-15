/**
 * Knex Migration: 2026121502_remove_generic_artisan_dang_thi_phan.js
 * Gỡ bỏ hồ sơ nghệ nhân mẫu/chung về bà Đàng Thị Phan (muk-dang-thi-phan / dang-thi-phan)
 * khỏi bảng artisans; giữ nguyên bài viết chân dung nghệ nhân Đàng Năng Tự.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const TARGET_SLUGS = ["muk-dang-thi-phan", "dang-thi-phan"];

exports.up = async function (knex) {
  const hasArtisans = await knex.schema.hasTable("artisans");
  if (!hasArtisans) return;

  await knex("artisans").whereIn("slug", TARGET_SLUGS).delete();
};

/**
 * Rollback Migration
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function () {
  // Không tự động khôi phục hồ sơ mẫu đã gỡ theo yêu cầu nội dung
};
