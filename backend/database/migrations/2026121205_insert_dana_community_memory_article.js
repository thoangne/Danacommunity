/**
 * Knex Migration: 2026121205_insert_dana_community_memory_article.js
 * Thêm bài viết: "Dana - Nơi ký ức văn hoá cộng đồng được lan toả" vào hệ thống.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  const articleSlug = "dana-noi-ky-uc-van-hoa-cong-dong-duoc-lan-toa";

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
  const articleContent = `Di sản không thể tách rời ký ức của một cộng đồng. ‘Tour văn hoá Chăm - từ góc nhìn Katé’ đã đưa chúng ta đến nhiều điểm tham quan mới, mỗi điểm di tích gắn liền với câu chuyện truyền miệng cũng như ký ức về văn hoá Chăm.

## Hành trình 2 ngày 1 đêm khám phá không gian Chăm - Ahier vùng Panrang

Với 2 ngày 1 đêm, Dana đã cho chúng ta hình dung được không gian sinh sống của cộng đồng Chăm - Ahier vùng Panrang (Phan Rang), chính giữa là cánh đồng bao la với những ngôi làng trù phú. Tham quan lễ hội, hiểu thêm về lịch sử Katé được nhiều người biết đến như hôm nay so với 3 công lễ khác trên đền tháp. Bên cạnh đó, điểm đập Nha Trinh chúng ta như quay ngược thời gian trở về vùng đất Panduranga thế kỷ 13-14, nghe sự tích mương đực - mương cái thể hiện sự thông minh, tài ba của Po Klaong Giray, đồng thời lý giải tại sao dân tộc Chăm hôm nay theo chế độ mẫu hệ… vân vân.

![Du khách trải nghiệm chương trình "Văn hoá Chăm - Nhìn từ lễ hội" cùng Dana Community Tourism](/images/blog/dana-ky-uc-van-hoa-du-khach-trai-nghiem-tour.jpg)

## Đối thoại văn hoá thay cho thuyết minh đơn tuyến

Khác với việc thuyết minh đơn tuyến, Dana với du khách có thời gian ngồi trao đổi, chia sẻ cùng nhau để hiểu sâu hơn về văn hoá Chăm.

![Không gian giao lưu, trò chuyện gần gũi giữa cộng đồng người Chăm bản địa và du khách tại sân nhà cổ](/images/blog/dana-ky-uc-van-hoa-giao-luu-cong-dong-cham.jpg)

## Nhà cổ Chăm & triển lãm “Từ Chung đến R-I-Ê-N-G”

Nhà cổ Chăm là không gian kiến tạo mới, nơi di sản nằm dưới lớp bụi thời gian được đánh thức, buổi triển lãm “Từ Chung đến R-I-Ê-N-G” là khoảnh khắc chúng ta được chạm vào ký ức, ngắm nhìn những tác phẩm trưng bày, sắp đặt từ đời thường đến không gian thiêng, thưởng lãm ngôi nhà cổ Chăm hơn 100 năm tuổi trong không gian của đại gia đình mẫu hệ Chăm.

![Tiết mục múa quạt truyền thống Chăm biểu diễn trong không gian ngôi nhà cổ hơn 100 năm tuổi](/images/blog/dana-ky-uc-van-hoa-mua-quat-truyen-thong-cham.jpg)

## Lời cảm ơn từ hành trình khởi nghiệp bằng chất liệu văn hoá Chăm

Dana xin gửi lời cảm ơn đến các vị khách đã dành tình yêu cũng như thời gian quý báu của mình trong nhịp sống hiện đại để đến tham dự Tour Dana, lắng nghe câu chuyện về văn hoá Chăm.

![Các vị bô lão, cộng đồng địa phương và du khách cùng thưởng lãm nghệ thuật và lắng nghe câu chuyện di sản Chăm](/images/blog/dana-ky-uc-van-hoa-tro-chuyen-va-thuong-lam.jpg)

Dana là một nhóm ‘khởi nghiệp’ lấy nền tảng văn hoá Chăm làm chất liệu, đồng thời mong muốn truyền tải văn hoá Chăm đến nhiều người hơn. Hành trình tour chắc chắn có những thiếu sót, Dana mong nhận được góp ý chân thành để tiếp tục phát triển và lan toả nhiều câu chuyện ý nghĩa hơn.

Chân thành cảm ơn! — **Dana Community Tourism.**

## Liên hệ chúng tôi

Liên hệ [#Dana](https://www.facebook.com/profile.php?id=100063464976505) để đồng hành cùng các hành trình khám phá văn hoá Chăm:

- Fanpage: [Dana](https://www.facebook.com/profile.php?id=100063464976505)
- Email: danatourism.vn@gmail.com
- Zalo: [0976029004](https://zalo.me/0976029004)`;

  const tagNames = [
    "Dana",
    "Tour văn hoá Chăm",
    "Lễ hội Katé",
    "Đập Nha Trinh",
    "Nhà cổ Chăm",
    "Từ Chung đến R-I-Ê-N-G",
    "Panduranga",
    "Du lịch cộng đồng",
  ];

  // 4. Thêm hoặc cập nhật bài viết vào blog_articles
  const articlePayload = {
    slug: articleSlug,
    title: "Dana - Nơi ký ức văn hoá cộng đồng được lan toả",
    main_category: "tin-tuc",
    category_id: "tin-tuc",
    badge: "Du lịch Cộng đồng",
    badge_class: "bg-primary/10 text-primary border-primary/20",
    field_location: "Panrang (Phan Rang) • Đập Nha Trinh • Nhà cổ Chăm Dana",
    read_time: "4 phút đọc",
    author_id: authorId,
    author_name: "Dana Community Tourism",
    author_avatar: "/Logo.png",
    summary:
      "Hành trình 2 ngày 1 đêm ‘Tour văn hoá Chăm - từ góc nhìn Katé’ đưa du khách khám phá không gian Chăm - Ahier vùng Panrang, đập Nha Trinh thế kỷ 13-14, đối thoại văn hoá bản địa và buổi triển lãm “Từ Chung đến R-I-Ê-N-G” tại ngôi nhà cổ Chăm hơn 100 năm tuổi.",
    content: articleContent,
    featured_image: "/images/blog/dana-ky-uc-van-hoa-nha-co-trien-lam-tu-chung-den-rieng.jpg",
    gallery_images: [
      "/images/blog/dana-ky-uc-van-hoa-nha-co-trien-lam-tu-chung-den-rieng.jpg",
      "/images/blog/dana-ky-uc-van-hoa-du-khach-trai-nghiem-tour.jpg",
      "/images/blog/dana-ky-uc-van-hoa-giao-luu-cong-dong-cham.jpg",
      "/images/blog/dana-ky-uc-van-hoa-mua-quat-truyen-thong-cham.jpg",
      "/images/blog/dana-ky-uc-van-hoa-tro-chuyen-va-thuong-lam.jpg",
    ],
    is_featured: true,
    is_published: true,
    views_count: 0,
    likes_count: 0,
    seo_title: "Dana - Nơi ký ức văn hoá cộng đồng được lan toả | Dana Community Tourism",
    seo_description:
      "Khám phá hành trình 2 ngày 1 đêm Tour văn hoá Chăm - từ góc nhìn Katé tại Panrang, đập Nha Trinh, ngôi nhà cổ Chăm hơn 100 năm tuổi và triển lãm Từ Chung đến R-I-Ê-N-G cùng Dana.",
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
  const articleSlug = "dana-noi-ky-uc-van-hoa-cong-dong-duoc-lan-toa";

  const hasArticlesTable = await knex.schema.hasTable("blog_articles");
  if (hasArticlesTable) {
    await knex("blog_articles").where("slug", articleSlug).delete();
  }
};
