/**
 * Seed data: 01_initial_heritage_data.js
 * Cung cấp dữ liệu ban đầu cho môi trường phát triển cục bộ (Local PostgreSQL)
 * Bao gồm: Quản trị viên, Nghệ nhân, Danh mục, Bài viết khảo cứu, Tác phẩm thủ công & Tour trải nghiệm
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // 1. Hồ sơ người dùng mẫu
  const adminId = "00000000-0000-0000-0000-000000000001";
  const demoUserId = "00000000-0000-0000-0000-000000000002";

  // Tạo tài khoản auth.users mẫu nếu có
  await knex.raw(`
    INSERT INTO auth.users (id, email)
    VALUES 
      ('${adminId}', 'admin@champaweb.vn'),
      ('${demoUserId}', 'demo@champaweb.vn')
    ON CONFLICT (id) DO NOTHING;
  `).catch(() => {});

  await knex("profiles")
    .insert([
      {
        id: adminId,
        email: "admin@champaweb.vn",
        full_name: "Quản Trị Viên Di Sản Champa",
        avatar_url: null,
        role: "admin",
        provider: "email",
        phone_number: "+84901234567",
        bio: "Quản trị viên nền tảng du lịch cộng đồng Dana Panduranga.",
      },
      {
        id: demoUserId,
        email: "demo@champaweb.vn",
        full_name: "Nguyễn Chăm Demo",
        avatar_url: null,
        role: "customer",
        provider: "email",
        phone_number: "+84912345678",
        bio: "Khách du lịch yêu mến văn hóa di sản.",
      },
    ])
    .onConflict("id")
    .merge();

  // 2. Danh mục bài viết khảo cứu
  await knex("blog_categories")
    .insert([
      {
        id: "van-hoa",
        label: "Văn Hóa & Phong Tục",
        description: "Các bài viết về lễ hội, tín ngưỡng và phong tục tập quán Champa.",
        main_category: "van-hoa",
        display_order: 1,
      },
      {
        id: "lich-su",
        label: "Lịch Sử & Kiến Trúc",
        description: "Khảo cứu lịch sử vương quốc Champa và kỹ thuật kiến trúc đền tháp.",
        main_category: "lich-su",
        display_order: 2,
      },
      {
        id: "tin-tuc",
        label: "Tin Tức Di Sản",
        description: "Thông tin bảo tồn di sản và hoạt động cộng đồng Dana.",
        main_category: "tin-tuc",
        display_order: 3,
      },
    ])
    .onConflict("id")
    .merge();

  // 3. Bài viết khảo cứu: Đã gỡ 2 bài viết mẫu do AI tạo (sao lưu tại Google Drive: ChampaWeb_AI_Backup).
  // Các bài viết thật được nạp qua các migration 2026120601, 2026120602, 2026120603 hoặc qua Admin CMS.

  // 4. Nghệ nhân tiêu biểu
  await knex("artisans")
    .insert([
      {
        id: 1,
        name: "Đàng Thị Phan",
        slug: "dang-thi-phan",
        title: "Nghệ nhân Ưu tú Gốm Bàu Trúc",
        experience: "Hơn 55 năm gắn bó",
        years_of_dedication: 55,
        village: "Làng gốm Bàu Trúc",
        specialty: "Gốm ngấn khói thủ công",
        workshop_location: "Khu phố 7, thị trấn Phước Dân, Ninh Phước",
        quote: "Đất có linh hồn, người thợ gốm chỉ là người đánh thức vẻ đẹp tiềm ẩn của đất Mẹ.",
        bio: "Bà Đàng Thị Phan là một trong những cây đại thụ của làng gốm Bàu Trúc, từng đại diện Việt Nam trình diễn nghệ thuật gốm Chăm tại nhiều diễn đàn văn hóa quốc tế.",
        schedule: "8:00 - 17:00 hàng ngày",
        avatar_image: null,
        hands_image: null,
        is_active: true,
      },
      {
        id: 2,
        name: "Thuận Thị Trụ",
        slug: "thuan-thi-tru",
        title: "Nghệ nhân Thổ cẩm Mỹ Nghiệp",
        experience: "40 năm gìn giữ khung dệt cổ",
        years_of_dedication: 40,
        village: "Làng dệt Mỹ Nghiệp",
        specialty: "Thổ cẩm hoa văn Atâu & Makara",
        workshop_location: "Thị trấn Phước Dân, Ninh Phước, Ninh Thuận",
        quote: "Từng sợi chỉ màu là nhịp đập của trái tim người phụ nữ Chăm trao gửi cho thế hệ mai sau.",
        bio: "Nghệ nhân Thuận Thị Trụ đã phục dựng thành công hơn 20 mẫu hoa văn thổ cẩm cổ thời Panduranga đang có nguy cơ thất truyền.",
        schedule: "8:30 - 16:30 hàng ngày",
        avatar_image: null,
        hands_image: null,
        is_active: true,
      },
    ])
    .onConflict("id")
    .merge();

  // Reset auto-increment sequence for artisans
  await knex.raw("SELECT setval(pg_get_serial_sequence('artisans', 'id'), coalesce(max(id), 1)) FROM artisans;").catch(() => {});

  // 5. Danh mục sản phẩm thủ công
  await knex("craft_categories")
    .insert([
      {
        id: "gom-bau-truc",
        label: "Gốm Bàu Trúc",
        village: "Bàu Trúc",
        description: "Gốm đất nung lộ thiên truyền thống độc bản.",
        display_order: 1,
      },
      {
        id: "tho-cam-my-nghiep",
        label: "Thổ Cẩm Mỹ Nghiệp",
        village: "Mỹ Nghiệp",
        description: "Vải dệt thủ công hoa văn di sản Champa.",
        display_order: 2,
      },
    ])
    .onConflict("id")
    .merge();

  // 6. Sản phẩm thủ công
  await knex("craft_products")
    .insert([
      {
        id: "prod-gom-001",
        name: "Bình Gốm Phù Điêu Apsara Độc Bản",
        slug: "binh-gom-phu-dieu-apsara-doc-ban",
        category_id: "gom-bau-truc",
        village: "Bàu Trúc",
        artisan_id: 1,
        price_estimate: "1.250.000 ₫",
        raw_price: 1250000,
        materials: ["Đất sét sông Quao", "Nước vỏ cây thị", "Cát mịn"],
        dimensions: "Cao 35cm, Đường kính 22cm",
        crafting_time: "5 ngày chế tác & nung lộ thiên",
        badge: "Độc Bản",
        summary: "Bình gốm tạo tác hoàn toàn bằng tay không bàn xoay, họa tiết nữ thần Apsara múa thiêng.",
        cultural_meaning: "Nữ thần Apsara biểu trưng cho sự hòa bình, thịnh vượng và vẻ đẹp thanh cao trong văn hóa Champa.",
        images: [],
        is_featured: true,
        stock_quantity: 3,
        views_count: 450,
      },
      {
        id: "prod-tc-002",
        name: "Khăn Choàng Thổ Cẩm Hoa Văn Atâu Cổ",
        slug: "khan-choang-tho-cam-hoa-van-atau-co",
        category_id: "tho-cam-my-nghiep",
        village: "Mỹ Nghiệp",
        artisan_id: 2,
        price_estimate: "680.000 ₫",
        raw_price: 680000,
        materials: ["Sợi bông tự nhiên", "Màu nhuộm vỏ cây rừng"],
        dimensions: "Dài 180cm, Rộng 50cm",
        crafting_time: "3 ngày dệt tay",
        badge: "Thủ Công Tinh Xảo",
        summary: "Khăn choàng dệt thủ công với hoa văn cổ Atâu mang ý nghĩa hộ mệnh và may mắn.",
        cultural_meaning: "Họa tiết Atâu là biểu tượng cổ xưa kết nối tâm thức con người với đất trời và tổ tiên.",
        images: [],
        is_featured: true,
        stock_quantity: 10,
        views_count: 320,
      },
    ])
    .onConflict("id")
    .merge();

  // 7. Tour du lịch văn hóa
  await knex("tours")
    .insert([
      {
        id: 1,
        slug: "hanh-trinh-di-san-kalan-po-klong-garai",
        title: "Hành Trình Di Sản Đền Tháp Po Klong Garai",
        badge: "Tour Đặc Sắc",
        badge_class: "bg-red-100 text-red-800",
        duration: "1 Ngày (8:00 - 17:00)",
        location: "Đồi Trầu, Ninh Thuận",
        price: "750.000 ₫ / khách",
        adult_price: 750000,
        child_price: 375000,
        description: "Hành trình trải nghiệm kiến trúc huyền bí của ngọn tháp gạch thế kỷ XIII, thưởng thức hòa tấu kèn Saranai và ẩm thực truyền thống Chăm.",
        image: null,
        category: "heritage",
        rating: 4.9,
        reviews_count: 68,
        keeper_id: 1,
        is_active: true,
        views_count: 890,
      },
      {
        id: 2,
        slug: "trai-nghiem-lang-nghe-bau-truc-my-nghiep",
        title: "Trải Nghiệm Đất & Sợi: Làng Nghề Bàu Trúc - Mỹ Nghiệp",
        badge: "Tương Tác Cộng Đồng",
        badge_class: "bg-amber-100 text-amber-800",
        duration: "Nửa ngày (8:30 - 12:30)",
        location: "Huyện Ninh Phước, Ninh Thuận",
        price: "450.000 ₫ / khách",
        adult_price: 450000,
        child_price: 225000,
        description: "Tự tay nặn gốm không bàn xoay cùng nghệ nhân Ưu tú Đàng Thị Phan và trải nghiệm quay tơ dệt thổ cẩm tại Mỹ Nghiệp.",
        image: null,
        category: "craft",
        rating: 5.0,
        reviews_count: 94,
        keeper_id: 2,
        is_active: true,
        views_count: 1120,
      },
    ])
    .onConflict("id")
    .merge();

  await knex.raw("SELECT setval(pg_get_serial_sequence('tours', 'id'), coalesce(max(id), 1)) FROM tours;").catch(() => {});

  // 8. Đăng ký nhận tin mẫu
  await knex("newsletter_subscriptions")
    .insert([
      {
        email: "di.san.champa@champaweb.vn",
        is_active: true,
      },
    ])
    .onConflict("email")
    .merge();

  console.log("✅ [SEED] Đã nạp thành công bộ dữ liệu mẫu di sản Champa vào cơ sở dữ liệu!");
};

