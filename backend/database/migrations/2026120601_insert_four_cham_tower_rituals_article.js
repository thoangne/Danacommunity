/**
 * Knex Migration: 2026120601_insert_four_cham_tower_rituals_article.js
 * Thêm bài viết: "Bạn có biết 04 lễ tục định kỳ trên tháp của người Chăm?" vào hệ thống.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  const articleSlug = "bon-le-tuc-dinh-ky-tren-thap-cua-nguoi-cham";

  // 1. Đảm bảo danh mục 'ritual' đã tồn tại trong blog_categories
  const hasCategoriesTable = await knex.schema.hasTable("blog_categories");
  if (hasCategoriesTable) {
    await knex("blog_categories")
      .insert({
        id: "ritual",
        label: "Phong tục & Mùa Lễ hội",
        description: "Các lễ tục, công lễ định kỳ trên đền tháp và tín ngưỡng truyền thống của đồng bào Chăm.",
        main_category: "van-hoa",
        display_order: 5,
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
  const articleContent = `Người Chăm - Ahier là nhóm cộng đồng ảnh hưởng Bà-la-môn giáo của Ấn Độ. Hiện nay, cộng đồng Chăm vẫn còn thực hành thờ cúng trên các đền tháp. Người Chăm có câu: **"Tajuh haluw klau bimong"** (7 thánh đường và 3 đền tháp). Câu nói đó ám chỉ từ xưa khu vực Panduranga (Ninh - Bình Thuận) chỉ làm lễ tại 3 đền tháp, còn 7 thánh đường chia ra tại các làng Chăm Bani - Ninh Thuận cũ.

## 03 ngôi đền tháp thực hành nghi lễ cúng kính hiện nay

Hiện nay, 03 đền tháp được người Chăm thực hành nghi lễ cúng kính đều thuộc khu vực tỉnh Khánh Hòa (Ninh Thuận cũ), bao gồm:

- **1. Đền Tháp Po Klaong Giray** (hay còn gọi tháp Chàm), được xây dựng vào khoảng thế kỷ 13 - 14.
- **2. Đền Po Ina Nagar:** Theo lịch sử và người xưa kể lại, do chiến tranh loạn lạc, người Chăm đã dời linh hồn đền thiêng về khu vực người Chăm sinh sống; qua mấy lần di dời, nay đền thuộc khu vực làng Hữu Đức. Đền gốc của Po Ina Nagar nay là tháp Bà Thiên Y Ana ở Nha Trang.
- **3. Đền tháp Po Romé:** Thuộc thôn Hậu Sanh, được xây dựng vào khoảng thế kỷ 16 - 17.

Hiện nay tại 03 ngôi đền tháp trên, hàng năm người Chăm vẫn còn tổ chức các công lễ định kỳ. Mỗi khu vực đền tháp sẽ có một vị cả sư trụ trì và phân chia các khu vực làng thờ cúng.

![Nghi lễ truyền thống do các chức sắc Chăm thực hiện bên trong không gian thiêng đền tháp Kalan](/images/blog/le-tuc-cham-nghi-le-trong-thap.jpg)

## 04 công lễ định kỳ hàng năm trên đền tháp

**Thứ nhất: Lễ Yuer Yang (diễn ra vào tháng 04 lịch Chăm)**

Lễ Yuer Yang hay còn gọi là lễ cầu an. Lễ có tính chất quy mô và được tổng hợp với 5 nghi lễ gồm:

- Nghi lễ thánh tẩy *balih*.
- Nghi lễ cầu an *bac agal praong*.
- Nghi lễ tế thần lửa *cuh yang apuei*.
- Nghi lễ cúng trình thần *yang thrua yang*.
- Nghi lễ dâng cúng vật lễ *palieng yang*.

Các nghi lễ trên nhằm cúng tế thần *yang* đền tháp và các thần *yang* khác, với mục đích trả lễ cho thần *yang* hàng năm để cầu xin mưa thuận gió hòa, mùa màng tươi tốt bội thu, muôn sinh vật sinh sôi và con người mạnh khỏe hạnh phúc. Ngoài ra, lễ Yuer Yang còn cúng kêu gọi các linh hồn vạn vật về thụ hưởng.

**Thứ hai: Lễ Katé hay còn gọi là Lễ hội Katé (diễn ra vào tháng 07 lịch Chăm)**

Lễ Katé trên các đền tháp nay được xem là lễ hội lớn của dân tộc Chăm. Mục đích của lễ Katé là cúng bái nhằm tưởng nhớ công đức của nam thần *"yang po yang amâ"* là chính; ngoài ra đồng bào cũng cúng cho các thần *yang* khác cũng như ông bà tổ tiên (*muk kei*) của các tộc họ. Về tổ chức thì do cộng đồng các thôn làng thuộc khu vực đền tháp cùng đóng góp tiền của và công sức để tổ chức thực hiện.

**Thứ ba: Lễ Ca-mbun (diễn ra vào tháng 09 lịch Chăm)**

Nghi lễ với mục đích cúng bái tưởng nhớ công đức nữ thần, tức là *yang po Inâ Nagar* là chính. Ngoài ra, cũng như các lễ tục khác của người Chăm, các vị thần *yang* khác cũng như ông bà tổ tiên (*muk kei*) của các tộc họ thần dân cũng được cúng tế trong dịp này.

**Thứ tư: Nghi lễ mở cửa đền tháp (diễn ra vào tháng 11 lịch Chăm)**

Lễ mở cửa tháp với mục đích cúng bái thần *yang*. Bên cạnh đó, trong lễ này người Chăm mang y trang, y phục thần *yang* đền tháp ra phơi. Tiếp theo là cộng đồng giao nộp gạo lễ *"jiâ brah"* của các loại ruộng xưa để phục vụ đền tháp (*hamu canraow pandok*) cũng như các ruộng lệ của cộng đồng được tính theo đập nước hoặc sự quản lý theo phong tục xưa.

## Giá trị văn hóa & cơ hội phát triển du lịch bản địa

Tóm lại, trong các tháng 04, 07, 09 và 11 theo lịch Chăm, đồng bào Chăm tỉnh Khánh Hòa và Lâm Đồng có 04 công lễ định kỳ được kế thừa từ hàng trăm năm nay.

04 công lễ này là cơ hội để địa phương thúc đẩy du lịch văn hóa, thu hút du khách về trải nghiệm bản sắc Chăm. Hiện nay, đối với 04 lễ tục trên mới chỉ có lễ Katé được truyền thông rộng rãi và diễn ra nhiều sự kiện. 03 lễ tục còn lại, nếu được quan tâm đầu tư quảng bá, truyền thông và tổ chức các sự kiện văn hóa đi kèm, trong tương lai chắc chắn sẽ thu hút thêm nhiều du khách trong và ngoài nước.

- **Sự kiện sắp tới:** Ngày **23/12/2026** (tháng 09 lịch Chăm), cộng đồng Chăm sẽ tổ chức **lễ Ca-mbun** để ghi nhớ công đức Nữ thần tại các đền tháp Chăm - Ninh Thuận cũ.

## Liên hệ đặt tour trải nghiệm văn hóa Chăm

Liên hệ chúng tôi để được tư vấn và đặt tour trải nghiệm văn hóa Chăm bản địa:

- Fanpage: [Dana](https://www.facebook.com/profile.php?id=100063464976505)
- Email: danatourism.vn@gmail.com
- Zalo: [097 602 90 04](https://zalo.me/0976029004)`;

  const tagNames = [
    "Lễ tục Chăm",
    "Chăm Ahier",
    "Lễ Yuer Yang",
    "Lễ hội Katê",
    "Lễ Ca-mbun",
    "Lễ mở cửa tháp",
    "Panduranga",
  ];

  // 4. Thêm hoặc cập nhật bài viết vào blog_articles
  const articlePayload = {
    slug: articleSlug,
    title: "Bạn có biết 04 lễ tục định kỳ trên tháp của người Chăm?",
    main_category: "van-hoa",
    category_id: "ritual",
    badge: "Phong tục & Lễ hội",
    badge_class: "bg-amber-100 text-amber-800",
    field_location: "Đền tháp Chăm khu vực Panduranga (Khánh Hòa & Lâm Đồng)",
    read_time: "6 phút đọc",
    author_id: authorId,
    author_name: "Dana Community Tourism",
    author_avatar: "/Logo.png",
    summary:
      "Tìm hiểu 04 công lễ định kỳ hàng năm trên 03 ngôi đền tháp thiêng của người Chăm - Ahier (Yuer Yang, Katé, Ca-mbun và Lễ mở cửa đền tháp) cùng dấu ấn sắp diễn ra của lễ Ca-mbun ngày 23/12/2026.",
    content: articleContent,
    featured_image: "/images/blog/le-tuc-cham-ca-su-cung-thap.jpg",
    gallery_images: [
      "/images/blog/le-tuc-cham-ca-su-cung-thap.jpg",
      "/images/blog/le-tuc-cham-nghi-le-trong-thap.jpg",
    ],
    is_featured: true,
    is_published: true,
    views_count: 0,
    likes_count: 0,
    seo_title: "04 lễ tục định kỳ trên tháp của người Chăm | Dana Community Tourism",
    seo_description:
      "Khám phá 04 công lễ định kỳ trên 03 ngôi đền tháp Po Klaong Giray, Po Ina Nagar (Hữu Đức) và Po Romé: Yuer Yang, Katé, Ca-mbun và Lễ mở cửa tháp.",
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
  const articleSlug = "bon-le-tuc-dinh-ky-tren-thap-cua-nguoi-cham";

  const hasArticlesTable = await knex.schema.hasTable("blog_articles");
  if (hasArticlesTable) {
    await knex("blog_articles").where("slug", articleSlug).delete();
  }
};
