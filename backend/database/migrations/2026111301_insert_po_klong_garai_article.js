/**
 * Knex Migration: 2026111301_insert_po_klong_garai_article.js
 *
 * [Đã gỡ nội dung AI - Sao lưu tại Google Drive: ChampaWeb_AI_Backup/articles_ai/01_migration_thap-po-klong-garai.md]
 * Giữ lại file migration rỗng để đảm bảo lịch sử `knex_migrations` trên cơ sở dữ liệu hiện có không bị lỗi thiếu file.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  // Đảm bảo danh mục 'kalan' vẫn tồn tại nếu chưa có (metadata danh mục không phải nội dung AI)
  const hasCategoriesTable = await knex.schema.hasTable("blog_categories");
  if (hasCategoriesTable) {
    await knex("blog_categories")
      .insert({
        id: "kalan",
        label: "Kiến trúc Đền tháp Kalan",
        description: "Khảo cứu chuyên sâu về các quần thể đền tháp gạch nung Champa cổ.",
        main_category: "lich-su",
        display_order: 4,
      })
      .onConflict("id")
      .ignore();
  }
};

exports.down = async function () {
  // No-op
};
