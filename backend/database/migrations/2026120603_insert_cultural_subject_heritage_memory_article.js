/**
 * Knex Migration: 2026120603_insert_cultural_subject_heritage_memory_article.js
 * Thêm bài viết: "Chủ thể văn hóa góp phần làm giàu ký ức di sản" vào hệ thống.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  const articleSlug = "chu-the-van-hoa-gop-phan-lam-giau-ky-uc-di-san";

  // 1. Đảm bảo danh mục 'tin-tuc' đã tồn tại trong blog_categories
  const hasCategoriesTable = await knex.schema.hasTable("blog_categories");
  if (hasCategoriesTable) {
    await knex("blog_categories")
      .insert({
        id: "tin-tuc",
        label: "Tin Tức Di Sản",
        description: "Thông tin bảo tồn di sản, sự kiện và hoạt động cộng đồng Dana.",
        main_category: "tin-tuc",
        display_order: 3,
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
  const articleContent = `Ngày 28/10 vừa qua, [Dana](https://www.facebook.com/profile.php?id=100063464976505) tiếp đón đoàn khách du lịch gồm các bạn hướng dẫn viên, công ty du lịch và cán bộ địa phương đến tham quan ngôi nhà cổ Chăm Dana.

## Biến di sản văn hóa cộng đồng thành sản phẩm công nghiệp văn hóa

Hiện nay, theo chủ trương của Đảng và Nhà nước đã và đang thúc đẩy Công nghiệp Văn hóa, các sản phẩm du lịch địa phương được chú trọng, đặc biệt là di sản văn hóa cộng đồng. Vậy làm sao biến di sản văn hóa cộng đồng trở thành một sản phẩm của công nghiệp văn hóa?

Từ câu hỏi đó, Dana đang cùng các cộng sự và cộng đồng tập trung nghiên cứu xây dựng câu chuyện cho sản phẩm, tạo sự mạch lạc của các tuyến tour di sản thuộc vùng đất Panduranga - Khánh Hòa. Sản phẩm của công nghiệp văn hóa liên quan đến du lịch không chỉ là thuyết trình các điểm đến, mà còn là sự kết nối một cách mạch lạc giữa các điểm tham quan, giúp du khách hình dung được không gian văn hóa của một cộng đồng bản địa và khám phá được nhiều câu chuyện mới giàu ý nghĩa.

![Chia sẻ câu chuyện văn hóa và không gian sinh hoạt truyền thống tại ngôi nhà cổ Chăm Dana](/images/blog/chu-the-van-hoa-thuyet-minh-di-san.jpg)

## Cộng đồng là trung tâm của chuỗi giá trị di sản

Chính vì lẽ đó, cộng đồng luôn giữ vị trí trung tâm. Việc khai thác ký ức cộng đồng, làm sao để ký ức cộng đồng trở thành sản phẩm giới thiệu đến du khách là một bài toán cần giải quyết đối với công nghiệp văn hóa hiện nay. Không những thế, sản phẩm công nghiệp văn hóa là chuỗi giá trị liên kết hài hòa giữa sản phẩm, câu chuyện nghệ nhân và cộng đồng — làm sao để hình ảnh nghệ nhân và cộng đồng không bị mờ đi bởi chính một sản phẩm.

![Giới thiệu tác phẩm điêu khắc và hiện vật di sản bên trong ngôi nhà cổ Chăm Dana](/images/blog/chu-the-van-hoa-tuong-nghe-nhan-nha-co.jpg)

## Quảng bá, truyền thông & hành trình nỗ lực của Dana

Ngoài ra, Công nghiệp Văn hóa còn là sự quảng bá và truyền thông, làm sao để du khách hiểu được giá trị của sản phẩm mình sử dụng, từ đó có sự thấu hiểu và trân quý di sản cũng như câu chuyện ký ức cộng đồng, góp phần bảo tồn và phát huy di sản văn hóa.

![Khám phá chi tiết kết cấu kiến trúc nhà cổ truyền thống của người Chăm](/images/blog/chu-the-van-hoa-kien-truc-nha-san-cham.jpg)

Đó là những gì Dana, người con của dân tộc Chăm đang nỗ lực xây dựng. Dana mong muốn cùng du khách trải nghiệm và khám phá nhiều câu chuyện hay và ý nghĩa của một vùng đất — Panduranga.

## Liên hệ khám phá di sản và văn hóa Chăm

Liên hệ [#Dana](https://www.facebook.com/profile.php?id=100063464976505) để khám phá di sản và văn hóa Chăm:

- Fanpage: [Dana](https://www.facebook.com/profile.php?id=100063464976505)
- Email: danatourism.vn@gmail.com
- Zalo: [0976029004](https://zalo.me/0976029004)`;

  const tagNames = [
    "Chủ thể văn hóa",
    "Công nghiệp văn hóa",
    "Ký ức di sản",
    "Nhà cổ Chăm Dana",
    "Panduranga",
    "Du lịch cộng đồng",
  ];

  // 4. Thêm hoặc cập nhật bài viết vào blog_articles
  const articlePayload = {
    slug: articleSlug,
    title: "Chủ thể văn hóa góp phần làm giàu ký ức di sản",
    main_category: "tin-tuc",
    category_id: "tin-tuc",
    badge: "Tin tức & Sự kiện",
    badge_class: "bg-primary/10 text-primary border-primary/20",
    field_location: "Ngôi nhà cổ Chăm Dana, Panduranga - Khánh Hòa",
    read_time: "4 phút đọc",
    author_id: authorId,
    author_name: "Dana Community Tourism",
    author_avatar: "/Logo.png",
    summary:
      "Hoạt động đón đoàn hướng dẫn viên, công ty du lịch và cán bộ địa phương tại ngôi nhà cổ Chăm Dana cùng trăn trở đưa ký ức cộng đồng và hình ảnh nghệ nhân vào chuỗi giá trị Công nghiệp Văn hóa Panduranga.",
    content: articleContent,
    featured_image: "/images/blog/chu-the-van-hoa-don-doan-nha-co.jpg",
    gallery_images: [
      "/images/blog/chu-the-van-hoa-don-doan-nha-co.jpg",
      "/images/blog/chu-the-van-hoa-thuyet-minh-di-san.jpg",
      "/images/blog/chu-the-van-hoa-tuong-nghe-nhan-nha-co.jpg",
      "/images/blog/chu-the-van-hoa-kien-truc-nha-san-cham.jpg",
    ],
    is_featured: true,
    is_published: true,
    views_count: 0,
    likes_count: 0,
    seo_title: "Chủ thể văn hóa góp phần làm giàu ký ức di sản | Dana Community Tourism",
    seo_description:
      "Đưa di sản văn hóa cộng đồng và ký ức nghệ nhân Chăm thành sản phẩm Công nghiệp Văn hóa bền vững tại ngôi nhà cổ Chăm Dana, vùng Panduranga - Khánh Hòa.",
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
  const articleSlug = "chu-the-van-hoa-gop-phan-lam-giau-ky-uc-di-san";

  const hasArticlesTable = await knex.schema.hasTable("blog_articles");
  if (hasArticlesTable) {
    await knex("blog_articles").where("slug", articleSlug).delete();
  }
};
