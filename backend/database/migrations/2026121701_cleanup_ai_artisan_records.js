/**
 * Knex Migration: 2026121701_cleanup_ai_artisan_records.js
 * Xóa toàn bộ dữ liệu AI mẫu liên quan đến nghệ nhân đã xác nhận trên production:
 * - 3 hồ sơ nghệ nhân AI trong bảng artisans (Phú Thị Mỡ, Đàng Xem, Đàng Năng Xoay)
 * - 2 mục chân dung AI không có ảnh trong gallery_photos
 * - 1 tour mẫu AI trong tours (trai-nghiem-lang-nghe-bau-truc-my-nghiep)
 * - 1 đánh giá mẫu AI trong testimonials (thao-my-kien-truc-su)
 * Giữ nguyên hồ sơ thật Nghệ nhân Đàng Năng Tự và Tour Dana thật.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const AI_ARTISAN_SLUGS = [
  "muk-dang-thi-phan",
  "dang-thi-phan",
  "nghe-nhan-phu-thi-mo",
  "nghe-nhan-dang-xem",
  "nghe-nhan-dang-nang-xoay",
];

const AI_GALLERY_SLUGS = [
  "culture-anh-mat-muk-phan",
  "culture-nghe-nhan-phu-thi-mo",
];

const AI_TOUR_SLUGS = ["trai-nghiem-lang-nghe-bau-truc-my-nghiep"];

const AI_TESTIMONIAL_SLUGS = ["thao-my-kien-truc-su"];

exports.up = async function (knex) {
  if (await knex.schema.hasTable("gallery_photos")) {
    await knex("gallery_photos").whereIn("slug", AI_GALLERY_SLUGS).del();
  }

  if (await knex.schema.hasTable("testimonials")) {
    await knex("testimonials").whereIn("slug", AI_TESTIMONIAL_SLUGS).del();
  }

  if (await knex.schema.hasTable("tours")) {
    await knex("tours").whereIn("slug", AI_TOUR_SLUGS).del();
  }

  if (await knex.schema.hasTable("artisans")) {
    await knex("artisans").whereIn("slug", AI_ARTISAN_SLUGS).del();
  }
};

/**
 * Rollback Migration
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function () {
  // Không khôi phục dữ liệu AI mẫu đã gỡ theo yêu cầu dọn sạch production
};
