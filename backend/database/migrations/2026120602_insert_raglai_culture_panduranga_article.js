/**
 * Knex Migration: 2026120602_insert_raglai_culture_panduranga_article.js
 * Thêm bài viết: "Văn hóa Raglai đóng góp rất lớn đối với di sản Panduranga - Khánh Hòa"
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  const articleSlug = "van-hoa-raglai-dong-gop-voi-di-san-panduranga-khanh-hoa";

  // 1. Đảm bảo danh mục 'van-hoa' đã tồn tại trong blog_categories
  const hasCategoriesTable = await knex.schema.hasTable("blog_categories");
  if (hasCategoriesTable) {
    await knex("blog_categories")
      .insert({
        id: "van-hoa",
        label: "Văn Hóa & Phong Tục",
        description: "Các bài viết về lễ hội, tín ngưỡng và phong tục tập quán Champa - Panduranga.",
        main_category: "van-hoa",
        display_order: 1,
      })
      .onConflict("id")
      .ignore();
  }

  // 2. Lấy ID tài khoản Quản trị viên để gán quyền tác giả (nếu có)
  let authorId = null;
  const hasProfiles = await knex.schema.hasTable("profiles");
  if (hasProfiles) {
    const adminUser = await knex("profiles")
      .where("role", "admin")
      .orderBy("created_at", "asc")
      .first();
    if (adminUser) {
      authorId = adminUser.id;
    }
  }

  // 3. Nội dung bài viết định dạng chuẩn chia chương (\n\n## ...) kèm ảnh minh họa
  const articleContent = `Từ lâu, nhiều người biết đến mối quan hệ gắn bó giữa dân tộc Chăm và Raglai như hai chị em qua câu thành ngữ: **"Chăm sa-ai Raglai adei"** (Chăm là chị, Raglai là em gái út). Chính vì thế, nhắc đến di sản Panduranga, chúng ta không thể bỏ qua việc giới thiệu và tôn vinh văn hóa Raglai trong hành trình bảo tồn di sản tương lai.

## Giai điệu núi rừng & nghề thủ công truyền thống Raglai

Đến với đồng bào Raglai, du khách không chỉ được ngắm nhìn thiên nhiên núi rừng hoang sơ mà còn được đắm mình trong giai điệu **mã la** (cồng chiêng), tiếng đàn **Chapi**, kèn **Sarakel** và **đàn đá**, đồng thời trực tiếp học hỏi kỹ thuật **đan lát** truyền thống của người Raglai.

![Giao lưu âm nhạc mã la và đàn Chapi cùng cộng đồng Raglai tại không gian làng bản](/images/blog/van-hoa-raglai-giao-luu-cong-dong.jpg)

## Trải nghiệm không gian làng mạc & câu chuyện bản địa

Bên cạnh việc thưởng thức nghệ thuật diễn xướng, du khách còn được quan sát không gian sinh hoạt làng mạc mộc mạc và lắng nghe những câu chuyện văn hóa, ký ức cộng đồng được kể trực tiếp từ chính người dân địa phương.

![Nghệ nhân Raglai biểu diễn nhạc cụ và chia sẻ câu chuyện văn hóa cùng du khách](/images/blog/van-hoa-raglai-ke-chuyen-am-nhac.jpg)

[Dana](https://www.facebook.com/profile.php?id=100063464976505) với vai trò là người đồng hành và kết nối bạn với cộng đồng, sẽ cùng các bạn khám phá nhiều nét đẹp văn hóa đặc sắc của vùng đất Panduranga - Khánh Hòa.

## Liên hệ trải nghiệm văn hóa Panduranga

Hãy liên hệ với chúng tôi để đồng hành cùng các tour khám phá văn hóa bản địa:

- Fanpage: [Dana](https://www.facebook.com/profile.php?id=100063464976505)
- Email: danatourism.vn@gmail.com
- Zalo: [097 602 90 04](https://zalo.me/0976029004)`;

  const tagNames = [
    "Văn hóa Raglai",
    "Panduranga",
    "Chăm sa-ai Raglai adei",
    "Mã la",
    "Đàn Chapi",
    "Sarakel",
    "Đàn đá",
  ];

  // 4. Thêm hoặc cập nhật bài viết vào blog_articles
  const articlePayload = {
    slug: articleSlug,
    title: "Văn hóa Raglai đóng góp rất lớn đối với di sản Panduranga - Khánh Hòa",
    main_category: "van-hoa",
    category_id: "van-hoa",
    badge: "Văn hóa Cộng đồng",
    badge_class: "bg-emerald-100 text-emerald-800",
    field_location: "Vùng Panduranga - Khánh Hòa",
    read_time: "3 phút đọc",
    author_id: authorId,
    author_name: "Dana Community Tourism",
    author_avatar: "/Logo.png",
    summary:
      "Từ câu thành ngữ 'Chăm sa-ai Raglai adei', khám phá giai điệu mã la, đàn Chapi, Sarakel, đàn đá, nghề đan lát và câu chuyện văn hóa cộng đồng Raglai trong dòng chảy di sản Panduranga - Khánh Hòa.",
    content: articleContent,
    featured_image: "/images/blog/van-hoa-raglai-bieu-dien-ma-la.jpg",
    gallery_images: [
      "/images/blog/van-hoa-raglai-bieu-dien-ma-la.jpg",
      "/images/blog/van-hoa-raglai-giao-luu-cong-dong.jpg",
      "/images/blog/van-hoa-raglai-ke-chuyen-am-nhac.jpg",
    ],
    is_featured: true,
    is_published: true,
    views_count: 0,
    likes_count: 0,
    seo_title: "Văn hóa Raglai và di sản Panduranga - Khánh Hòa | Dana Community Tourism",
    seo_description:
      "Khám phá đóng góp của văn hóa Raglai đối với di sản Panduranga - Khánh Hòa: mã la, đàn Chapi, Sarakel, đàn đá, nghề đan lát và trải nghiệm làng bản cùng Dana.",
    status: "published",
    tags: tagNames,
    updated_at: knex.fn.now(),
  };

  const [insertedArticle] = await knex("blog_articles")
    .insert(articlePayload)
    .onConflict("slug")
    .merge()
    .returning(["id", "slug"]);

  const articleId = insertedArticle ? insertedArticle.id : null;

  // 5. Đồng bộ vào bảng tags và article_tags nếu có tồn tại
  const hasTagsTable = await knex.schema.hasTable("tags");
  const hasArticleTagsTable = await knex.schema.hasTable("article_tags");

  if (hasTagsTable && hasArticleTagsTable && articleId) {
    for (const tagName of tagNames) {
      const tagSlug = tagName
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      const [tag] = await knex("tags")
        .insert({
          name: tagName,
          slug: tagSlug,
        })
        .onConflict("slug")
        .merge()
        .returning(["id"]);

      if (tag && tag.id) {
        await knex("article_tags")
          .insert({
            article_id: articleId,
            tag_id: tag.id,
          })
          .onConflict(["article_id", "tag_id"])
          .ignore();
      }
    }
  }
};

/**
 * Rollback Migration
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  const articleSlug = "van-hoa-raglai-dong-gop-voi-di-san-panduranga-khanh-hoa";

  const hasArticlesTable = await knex.schema.hasTable("blog_articles");
  if (hasArticlesTable) {
    await knex("blog_articles").where("slug", articleSlug).delete();
  }
};
