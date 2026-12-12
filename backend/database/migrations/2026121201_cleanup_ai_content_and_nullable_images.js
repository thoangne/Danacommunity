/**
 * Knex Migration: 2026121201_cleanup_ai_content_and_nullable_images.js
 * 1. Cho phép NULL trên các cột đường dẫn hình ảnh (artisans.avatar_image, tours.image, hero_banners.image_url)
 *    để người dùng có thể xóa ảnh AI/placeholder và thay thế ảnh thật mà không gây crash.
 * 2. Gỡ bỏ các bài viết do AI tạo trong blog_articles (giữ nguyên các bài viết thật của Dana).
 * 3. Đưa về NULL (hoặc mảng rỗng) các URL ảnh AI (aida-public) và ảnh mẫu (unsplash) hiện có trong DB.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const AI_ARTICLE_SLUGS = [
  "thap-po-klong-garai-dinh-cao-kien-truc",
  "ky-thuat-nung-gom-lo-thien-bau-truc",
  "bi-an-gach-nung-khong-vua-po-klong-garai",
  "tieng-ken-saranai-va-nhip-trong-baranung",
];

const AI_URL_PATTERNS = [
  "%lh3.googleusercontent.com/aida-public/%",
  "%images.unsplash.com/%",
];

function isAiUrl(val) {
  if (typeof val !== "string") return false;
  return (
    val.includes("lh3.googleusercontent.com/aida-public/") ||
    val.includes("images.unsplash.com/")
  );
}

exports.up = async function (knex) {
  // 1. Cho phép NULL trên các cột hình ảnh từng đặt NOT NULL (metadata-only trong PostgreSQL)
  if (await knex.schema.hasTable("artisans")) {
    await knex.raw("ALTER TABLE artisans ALTER COLUMN avatar_image DROP NOT NULL");
  }
  if (await knex.schema.hasTable("tours")) {
    await knex.raw("ALTER TABLE tours ALTER COLUMN image DROP NOT NULL");
  }
  if (await knex.schema.hasTable("hero_banners")) {
    await knex.raw("ALTER TABLE hero_banners ALTER COLUMN image_url DROP NOT NULL");
  }

  // 2. Xóa các bài viết AI mẫu khỏi blog_articles (giữ nguyên 3 bài viết thật của Dana)
  if (await knex.schema.hasTable("blog_articles")) {
    await knex("blog_articles").whereIn("slug", AI_ARTICLE_SLUGS).del();

    // Đưa featured_image / author_avatar AI về NULL nếu còn tồn tại trên các bài khác
    for (const pattern of AI_URL_PATTERNS) {
      await knex("blog_articles")
        .where("featured_image", "like", pattern)
        .update({ featured_image: null, updated_at: knex.fn.now() });
      await knex("blog_articles")
        .where("author_avatar", "like", pattern)
        .update({ author_avatar: null, updated_at: knex.fn.now() });
    }
  }

  // 3. Đưa các đường dẫn ảnh AI/Unsplash về NULL trên các bảng dữ liệu di sản
  if (await knex.schema.hasTable("hero_banners")) {
    for (const pattern of AI_URL_PATTERNS) {
      await knex("hero_banners")
        .where("image_url", "like", pattern)
        .update({ image_url: null, updated_at: knex.fn.now() });
    }
  }

  if (await knex.schema.hasTable("heritage_waypoints")) {
    for (const pattern of AI_URL_PATTERNS) {
      await knex("heritage_waypoints")
        .where("image", "like", pattern)
        .update({ image: null, updated_at: knex.fn.now() });
    }
  }

  if (await knex.schema.hasTable("artisans")) {
    for (const pattern of AI_URL_PATTERNS) {
      await knex("artisans")
        .where("avatar_image", "like", pattern)
        .update({ avatar_image: null, updated_at: knex.fn.now() });
      await knex("artisans")
        .where("hands_image", "like", pattern)
        .update({ hands_image: null, updated_at: knex.fn.now() });
      if (await knex.schema.hasColumn("artisans", "product_image")) {
        await knex("artisans")
          .where("product_image", "like", pattern)
          .update({ product_image: null, updated_at: knex.fn.now() });
      }
    }
  }

  if (await knex.schema.hasTable("tours")) {
    for (const pattern of AI_URL_PATTERNS) {
      await knex("tours")
        .where("image", "like", pattern)
        .update({ image: null, updated_at: knex.fn.now() });
    }
  }

  if (await knex.schema.hasTable("profiles")) {
    for (const pattern of AI_URL_PATTERNS) {
      await knex("profiles")
        .where("avatar_url", "like", pattern)
        .update({ avatar_url: null });
    }
  }

  if (await knex.schema.hasTable("craft_products")) {
    const products = await knex("craft_products").select("id", "images");
    for (const prod of products) {
      if (Array.isArray(prod.images) && prod.images.some(isAiUrl)) {
        const cleaned = prod.images.filter((img) => !isAiUrl(img));
        await knex("craft_products")
          .where("id", prod.id)
          .update({ images: cleaned, updated_at: knex.fn.now() });
      }
    }
  }

  // 4. Dọn URL ảnh AI trong site_settings (home_carousel, seo_defaults)
  if (await knex.schema.hasTable("site_settings")) {
    const carouselRow = await knex("site_settings").where("key", "home_carousel").first();
    if (carouselRow && carouselRow.value) {
      const slides =
        typeof carouselRow.value === "string"
          ? JSON.parse(carouselRow.value)
          : carouselRow.value;
      if (Array.isArray(slides)) {
        const cleanedSlides = slides.map((s) =>
          s && isAiUrl(s.image) ? { ...s, image: null } : s
        );
        await knex("site_settings")
          .where("key", "home_carousel")
          .update({ value: JSON.stringify(cleanedSlides), updated_at: knex.fn.now() });
      }
    }

    const seoRow = await knex("site_settings").where("key", "seo_defaults").first();
    if (seoRow && seoRow.value) {
      const seo =
        typeof seoRow.value === "string" ? JSON.parse(seoRow.value) : seoRow.value;
      if (seo && isAiUrl(seo.ogImage)) {
        await knex("site_settings")
          .where("key", "seo_defaults")
          .update({
            value: JSON.stringify({ ...seo, ogImage: null }),
            updated_at: knex.fn.now(),
          });
      }
    }
  }
};

exports.down = async function () {
  // Không khôi phục dữ liệu AI đã gỡ (dữ liệu gốc đã được sao lưu trên Google Drive: ChampaWeb_AI_Backup)
};
