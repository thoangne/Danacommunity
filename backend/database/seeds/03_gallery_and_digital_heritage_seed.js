/**
 * Database Seeder: 03_gallery_and_digital_heritage_seed.js
 * Nạp khung dữ liệu ban đầu (Option A) cho:
 * - gallery_photos (Thư viện văn hóa + Băng ảnh cộng đồng + Carousel đời sống)
 * - digital_heritage_sites (8 điểm di sản số hóa)
 * - digital_models_3d (3 mô hình 3D)
 * - digital_inscriptions (2 bản dập văn bia cổ)
 *
 * Mọi vị trí ảnh từng dùng ảnh AI/Unsplash đều để NULL để Admin thay ảnh thật.
 * Các ảnh thật trong /images/dana-life/ được giữ nguyên.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // 1. GALLERY PHOTOS
  const galleryPhotos = [
    // --- A. Culture Gallery (8 items) ---
    {
      slug: "culture-binh-minh-doi-trau",
      title: "Bình minh vương triều trên đỉnh Đồi Trầu",
      placement: "culture_gallery",
      category: "kalan",
      image_url: null,
      author: "Nhiếp ảnh gia Đỗ Hữu Trí",
      location: "Tháp Po Klong Garai, Đô Vinh, Phan Rang",
      year: "2024",
      description:
        "Tia nắng sớm đầu tiên xuyên qua vòm cửa tháp Cổng (Gopura), tôn vinh sắc đỏ trầm mặc của hàng triệu viên gạch đất nung tám trăm năm tuổi.",
      curator_note: "Góc chụp tái hiện tỷ lệ vàng đối xứng của kiến trúc tháp Champa thế kỷ XIII.",
      tags: ["Kalan", "Gạch nung", "Bình minh", "Bảo vật quốc gia"],
      row_group: 1,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "culture-dieu-mua-chim-cong",
      title: "Điệu múa chim công chào đón Nữ thần Xứ sở",
      placement: "culture_gallery",
      category: "ritual",
      image_url: null,
      author: "Bá Minh Cường",
      location: "Sân lễ Đền tháp Po Nagar",
      year: "2024",
      description:
        "Thiếu nữ Chăm trong tà áo dài Aw Kamei Chăm thướt tha uyển chuyển theo nhịp kèn Saranai và tiếng trống Ginăng giòn giã trong ngày hội Katê.",
      curator_note: "Điệu múa thiêng quạt Chăm tượng trưng cho đôi cánh chim công mang lại phồn thực và mưa thuận gió hòa.",
      tags: ["Katê", "Điệu múa Chăm", "Aw Kamei", "Lễ hội"],
      row_group: 1,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "culture-ban-tay-vang-bau-truc",
      title: "Bàn tay vàng miết đất bùn không bàn xoay",
      placement: "culture_gallery",
      category: "craft",
      image_url: "/images/dana-life/IMG_9911.JPG",
      author: "Viện Di sản Panduranga",
      location: "Làng gốm Bàu Trúc, Ninh Phước",
      year: "2023",
      description:
        "Người phụ nữ Chăm đi lùi giật bước chân nhịp nhàng quanh khối đất sét dẻo quánh, từng ngón tay thô ráp tạo nên đường lượn mềm mại của chiếc bình thiêng.",
      curator_note: "Di sản văn hóa phi vật thể của nhân loại được UNESCO vinh danh cần bảo vệ khẩn cấp năm 2022.",
      tags: ["Gốm Bàu Trúc", "UNESCO", "Tay làm chân quay", "Di sản sống"],
      row_group: 1,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "culture-soi-chi-nhuom-vo-rung",
      title: "Sợi chỉ nhuộm màu vỏ rừng bên khung cửi cổ",
      placement: "culture_gallery",
      category: "craft",
      image_url: "/images/dana-life/IMG_3237.JPG",
      author: "Đàng Thị Loan",
      location: "Làng dệt Mỹ Nghiệp (Paley Caklaing)",
      year: "2024",
      description:
        "Từng đường thoi đưa lách cách tái hiện đồ hình vũ trụ và hoa văn quả trám biểu tượng cho trí tuệ người Chăm xưa.",
      curator_note: "Thổ cẩm truyền thống nhuộm hoàn toàn bằng rễ nhàu và vỏ tràm đồi cát.",
      tags: ["Thổ cẩm", "Mỹ Nghiệp", "Khung dệt cổ", "Hoa văn Chăm"],
      row_group: 1,
      display_order: 4,
      is_active: true,
    },
    {
      slug: "culture-anh-mat-muk-phan",
      title: "Ánh mắt người giữ lửa Muk Đàng Thị Phan",
      placement: "culture_gallery",
      category: "portrait",
      image_url: null,
      author: "Trần Tuấn Linh",
      location: "Lò nung gốm lộ thiên Bàu Trúc",
      year: "2024",
      description:
        "Nụ cười hiền hậu và đôi bàn tay phủ đầy vệt đất son của Nghệ nhân Ưu tú hơn 58 năm gìn giữ kỹ nghệ gốm không bàn xoay.",
      curator_note: "Bức chân dung được trưng bày tại triển lãm Di sản Á Đông UNESCO Paris.",
      tags: ["Nghệ nhân", "Muk Phan", "Chân dung", "Bàu Trúc"],
      row_group: 1,
      display_order: 5,
      is_active: true,
    },
    {
      slug: "culture-thap-po-rome-chieu-ta",
      title: "Thần hộ mệnh Po Rome giữa bóng chiều tà",
      placement: "culture_gallery",
      category: "kalan",
      image_url: null,
      author: "Nguyễn Thanh Tùng",
      location: "Tháp Po Rome, Làng Hậu Sanh, Ninh Phước",
      year: "2023",
      description:
        "Ngọn tháp gạch sừng sững trên đồi cát cô đơn, lưu dấu ấn vị vua cuối cùng của triều đại Champa độc lập.",
      curator_note: "Nơi lưu giữ bức tượng vua Po Rome tạc dạng thần Shiva với nét điêu khắc mộc mạc và huyền bí.",
      tags: ["Po Rome", "Hoàng hôn", "Kalan", "Hậu Sanh"],
      row_group: 1,
      display_order: 6,
      is_active: true,
    },
    {
      slug: "culture-hon-thieng-saranai",
      title: "Hồn thiêng Saranai & đôi nhịp trống Paranưng",
      placement: "culture_gallery",
      category: "ritual",
      image_url: "/images/dana-life/IMG_9901.JPG",
      author: "Trương Quang Nam",
      location: "Tháp Đô Vinh",
      year: "2024",
      description:
        "Khoảnh khắc các nghệ nhân bản địa hòa tấu bản nhạc cúng thần, tiếng kèn vút cao như mây trời còn tiếng trống trầm vang như lòng đất mẹ.",
      curator_note: "Bộ ba nhạc cụ Saranai - Ginăng - Paranưng là linh hồn không thể tách rời trong mọi nghi lễ tôn giáo Chăm.",
      tags: ["Saranai", "Ginăng", "Nhạc khí cổ", "Thanh âm thiêng"],
      row_group: 1,
      display_order: 7,
      is_active: true,
    },
    {
      slug: "culture-nghe-nhan-phu-thi-mo",
      title: "Nghệ nhân Phú Thị Mỡ bên hoa văn hoàng cung",
      placement: "culture_gallery",
      category: "portrait",
      image_url: null,
      author: "Lê Hoàng Yến",
      location: "Hợp tác xã Thổ cẩm Mỹ Nghiệp",
      year: "2024",
      description:
        "Bậc thầy phục dựng hoa văn cổ Champa với ánh mắt đam mê gìn giữ di sản cho thế hệ cháu con.",
      curator_note: "Hơn 20 mẫu đồ án hoa văn thất truyền thế kỷ XVII đã được nghệ nhân khôi phục trọn vẹn.",
      tags: ["Nghệ nhân", "Phú Thị Mỡ", "Mỹ Nghiệp", "Chân dung"],
      row_group: 1,
      display_order: 8,
      is_active: true,
    },

    // --- B. Community Marquee (Trang chủ 3 hàng, ưu tiên giữ ảnh thật + khung null để thay ảnh) ---
    {
      slug: "marquee-r1-1",
      title: "Nắng sớm ngõ làng gốm Bàu Trúc",
      placement: "community_marquee",
      category: "Làng nghề",
      image_url: "/images/dana-life/IMG_9898.JPG",
      author: "Ký sự điền dã Dana",
      location: "Làng Bàu Trúc, Ninh Phước",
      row_group: 1,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "marquee-r1-2",
      title: "Nhà cổ Chăm Palei Baoh Dana",
      placement: "community_marquee",
      category: "Kiến trúc",
      image_url: "/images/dana-life/nha_co_dana.png",
      author: "Dana Community",
      location: "Chất Thường, Phước Hậu",
      row_group: 1,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "marquee-r1-3",
      title: "Nụ cười đôn hậu xóm Chăm",
      placement: "community_marquee",
      category: "Con người",
      image_url: "/images/dana-life/IMG_9901.JPG",
      author: "Chân dung bản địa",
      location: "Phước Dân, Ninh Thuận",
      row_group: 1,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "marquee-r1-4",
      title: "Khoảng trời xanh bên nếp nhà gỗ",
      placement: "community_marquee",
      category: "Đời sống",
      image_url: "/images/dana-life/IMG_9911.JPG",
      author: "Kiến trúc bản địa",
      location: "Xóm cổ Mỹ Nghiệp",
      row_group: 1,
      display_order: 4,
      is_active: true,
    },
    {
      slug: "marquee-r2-1",
      title: "Không gian triển lãm nhà cổ Dana",
      placement: "community_marquee",
      category: "Di sản",
      image_url: "/images/dana-life/nha_co_dana2.png",
      author: "Dana Community",
      location: "Palei Baoh Dana",
      row_group: 2,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "marquee-r2-2",
      title: "Giao lưu trong gian nhà cổ Chăm",
      placement: "community_marquee",
      category: "Cộng đồng",
      image_url: "/images/dana-life/IMG_3237.JPG",
      author: "Ký sự điền dã Dana",
      location: "Palei Baoh Dana",
      row_group: 2,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "marquee-r2-3",
      title: "Nghi lễ truyền thống trên đền tháp",
      placement: "community_marquee",
      category: "Lễ hội",
      image_url: "/images/blog/le-tuc-cham-ca-su-cung-thap.jpg",
      author: "Dana Community",
      location: "Đền tháp Chăm Panduranga",
      row_group: 2,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "marquee-r2-4",
      title: "Biểu diễn mã la Raglai",
      placement: "community_marquee",
      category: "Âm nhạc",
      image_url: "/images/blog/van-hoa-raglai-bieu-dien-ma-la.jpg",
      author: "Dana Community",
      location: "Panduranga - Khánh Hòa",
      row_group: 2,
      display_order: 4,
      is_active: true,
    },
    {
      slug: "marquee-r3-1",
      title: "Tác phẩm gốm & thổ cẩm bên ô cửa nhà cổ",
      placement: "community_marquee",
      category: "Nghệ thuật",
      image_url: "/images/dana-life/nha_co_dana3.png",
      author: "Dana Community",
      location: "Nhà cổ Chăm Dana",
      row_group: 3,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "marquee-r3-2",
      title: "Giao lưu văn hóa cộng đồng Raglai",
      placement: "community_marquee",
      category: "Cộng đồng",
      image_url: "/images/blog/van-hoa-raglai-giao-luu-cong-dong.jpg",
      author: "Dana Community",
      location: "Panduranga",
      row_group: 3,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "marquee-r3-3",
      title: "Thuyết minh di sản tại nhà cổ",
      placement: "community_marquee",
      category: "Du lịch cộng đồng",
      image_url: "/images/blog/chu-the-van-hoa-don-doan-nha-co.jpg",
      author: "Dana Community",
      location: "Chất Thường, Phước Hậu",
      row_group: 3,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "marquee-r3-4",
      title: "Không gian thiêng bên trong tháp Chăm",
      placement: "community_marquee",
      category: "Tín ngưỡng",
      image_url: "/images/blog/le-tuc-cham-nghi-le-trong-thap.jpg",
      author: "Dana Community",
      location: "Đền tháp Kalan",
      row_group: 3,
      display_order: 4,
      is_active: true,
    },

    // --- C. Life Carousel (4 items - image_url null chờ ảnh thật) ---
    {
      slug: "life-nang-som-san-gom",
      title: "Nắng Sớm Trút Đầy Sân Gốm",
      subtitle: "Bình minh làng Hamu Trok",
      placement: "life_carousel",
      category: "craft",
      badge: "Nhịp Thở Nghề Cổ",
      badge_class: "bg-amber-500 text-white shadow-amber-500/20",
      image_url: null,
      location: "Làng Bàu Trúc, Ninh Phước",
      description:
        "Những thớt gốm mộc màu đất đỏ hong khô dưới ráng vàng rực rỡ đầu ngày, đẫm hương rơm khô ngọt lành.",
      row_group: 1,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "life-sac-mau-thoi-det",
      title: "Sắc Màu Thoi Dệt Ven Ngõ Cúc Chi",
      subtitle: "Khung cửi bên hiên nhà gỗ",
      placement: "life_carousel",
      category: "craft",
      badge: "Hoa Văn Dân Gian",
      badge_class: "bg-orange-500 text-white shadow-orange-500/20",
      image_url: null,
      location: "Làng Mỹ Nghiệp, Phước Dân",
      description:
        "Tiếng lách cách thoi đưa nhịp nhàng hoà cùng nụ cười đôn hậu của chị em phụ nữ Chăm bên rặng hoa vàng.",
      row_group: 1,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "life-dan-cuu-an-hai",
      title: "Đàn Cừu Về Chuồng Trong Chiều Tà Đồng Cỏ",
      subtitle: "Bình yên vùng bán sa mạc",
      placement: "life_carousel",
      category: "nature",
      badge: "Thiên Nhiên Bản Địa",
      badge_class: "bg-emerald-600 text-white shadow-emerald-600/20",
      image_url: null,
      location: "Đồng cừu An Hải, Ninh Phước",
      description:
        "Ánh hoàng hôn nhuộm hồng triền cát và rặng xương rồng xanh biếc, tiếng chuông đồng vọng lại thanh thản vô ngần.",
      row_group: 1,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "life-nu-cuoi-doi-trau",
      title: "Nụ Cười Trẻ Thơ Bên Đồi Trầu Tháp Cổ",
      subtitle: "Rộn rã mùa lễ hội Katê",
      placement: "life_carousel",
      category: "ritual",
      badge: "Mạch Nguồn Trao Truyền",
      badge_class: "bg-amber-600 text-white shadow-amber-600/20",
      image_url: null,
      location: "Tháp Po Klong Garai, Đô Vinh",
      description:
        "Tà áo dài Chăm thướt tha tung bay trong gió lộng, những ánh mắt trong veo thắp sáng vẻ tôn nghiêm tháp gạch ngàn năm.",
      row_group: 1,
      display_order: 4,
      is_active: true,
    },
  ];

  for (const photo of galleryPhotos) {
    await knex("gallery_photos")
      .insert(photo)
      .onConflict("slug")
      .ignore();
  }

  // 2. DIGITAL HERITAGE SITES (8 điểm di sản số hóa)
  const digitalSites = [
    {
      slug: "site-po-klong-garai",
      name: "Đền tháp Po Klong Garai",
      ancient_name: "Kalan Po Klong Garai",
      century: "Thế kỷ XIII - XIV",
      district: "Đô Vinh, TP. Phan Rang - Tháp Chàm",
      coords: JSON.stringify([11.6033, 108.9482]),
      preservation_status: "Đang bảo tồn tốt",
      scan_resolution: "LIDAR Point Cloud 0.5mm",
      image_url: null,
      description:
        "Quần thể kiến trúc gạch nung đỉnh cao của phong cách muộn Champa, gồm tháp Cổng (Gopura), tháp Lửa (Kosagrha) và tháp Chính (Kalan).",
      artifacts_count: 24,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "site-po-rome",
      name: "Tháp Po Rome",
      ancient_name: "Kalan Po Rome",
      century: "Thế kỷ XVII",
      district: "Làng Hậu Sanh, Huyện Ninh Phước",
      coords: JSON.stringify([11.5178, 108.9205]),
      preservation_status: "Đã trùng tu",
      scan_resolution: "Photogrammetry 4K Multi-angle",
      image_url: null,
      description:
        "Ngôi đền tháp xây dựng trên ngọn đồi đá biệt lập, thờ vị vua cuối cùng được phong thánh trong tâm thức người Chăm.",
      artifacts_count: 12,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "site-bau-truc",
      name: "Di chỉ Làng gốm Bàu Trúc",
      ancient_name: "Paley Hamu Trok",
      century: "Cổ truyền liên tục từ TK XII",
      district: "Thị trấn Phước Dân, Ninh Phước",
      coords: JSON.stringify([11.5312, 108.9567]),
      preservation_status: "Cần bảo vệ khẩn cấp",
      scan_resolution: "Spatial Audio & 3D Motion",
      image_url: null,
      description:
        "Không gian sinh thái sống bảo tồn kỹ thuật nắn gốm bằng tay và nung lộ thiên của phụ nữ Chăm.",
      artifacts_count: 45,
      display_order: 3,
      is_active: true,
    },
    {
      slug: "site-hoa-lai",
      name: "Tháp Hòa Lai",
      ancient_name: "Kalan Ba Tháp",
      century: "Thế kỷ IX",
      district: "Xã Bắc Phong, Huyện Thuận Bắc",
      coords: JSON.stringify([11.6914, 109.0256]),
      preservation_status: "Đã trùng tu",
      scan_resolution: "LIDAR Drone Scan 8K",
      image_url: null,
      description:
        "Một trong những cụm tháp cổ kính bậc nhất Đông Dương còn giữ vẹn nguyên các mảng hoa văn vòm cửa cuốn chạm khắc tinh xảo trực tiếp trên gạch.",
      artifacts_count: 18,
      display_order: 4,
      is_active: true,
    },
    {
      slug: "site-dap-nha-trinh",
      name: "Đập thuỷ lợi Nha Trinh",
      ancient_name: "Banưng Chaklin Nha Trinh",
      century: "Thế kỷ XIII - XIV",
      district: "Sông Dinh, Xã Nhơn Sơn & Đô Vinh",
      coords: JSON.stringify([11.612, 108.931]),
      preservation_status: "Đang bảo tồn tốt",
      scan_resolution: "Drone Orthomosaic 4K",
      image_url: null,
      description:
        "Công trình thủy lợi đá cổ kính điều tiết dòng nước sông Dinh do vua Po Klaong Garay tổ chức thi công.",
      artifacts_count: 8,
      display_order: 5,
      is_active: true,
    },
    {
      slug: "site-nui-da-trang",
      name: "Núi Đá Trắng - Cek Yang Patao",
      ancient_name: "Cek Yang Patao (Núi Thần Vua)",
      century: "Địa mạo hàng triệu năm",
      district: "Thôn Như Bình, Xã Phước Hữu",
      coords: JSON.stringify([11.512, 108.889]),
      preservation_status: "Đang bảo tồn tốt",
      scan_resolution: "DEM Elevation Map 1m",
      image_url: null,
      description:
        "Thắng cảnh núi đá hoa cương trắng tự nhiên gắn với huyền tích Yang Patao giữa đồng bằng Ninh Phước.",
      artifacts_count: 6,
      display_order: 6,
      is_active: true,
    },
    {
      slug: "site-po-ina-nagar",
      name: "Đền thờ Po Ina Nagar Hữu Đức",
      ancient_name: "Paley Hamu Tanran",
      century: "Cổ truyền qua nhiều thế hệ",
      district: "Làng Hữu Đức, Xã Phước Hữu",
      coords: JSON.stringify([11.505, 108.905]),
      preservation_status: "Đang bảo tồn tốt",
      scan_resolution: "Photogrammetry 3D Spatial Audio",
      image_url: null,
      description:
        "Nơi gìn giữ hòm Y trang thiêng liêng của Nữ thần Mẹ Xứ Sở và trung tâm khởi phát tiếng trống hội Katê.",
      artifacts_count: 15,
      display_order: 7,
      is_active: true,
    },
    {
      slug: "site-palei-baoh-dana",
      name: "Làng Văn hóa Chăm Palei Baoh Dana",
      ancient_name: "Paley Baoh Dana (Chất Thường)",
      century: "Định cư liên tục qua nhiều thế kỷ",
      district: "Thôn Chất Thường, Xã Phước Hậu",
      coords: JSON.stringify([11.545, 108.925]),
      preservation_status: "Đang bảo tồn tốt",
      scan_resolution: "Virtual Tour 360 Panorama",
      image_url: "/images/dana-life/nha_co_dana.png",
      description:
        "Trái tim du lịch cộng đồng Dana, nơi giao thoa văn hóa Chăm - Kinh và bảo tồn kiến trúc nhà mẫu hệ cổ truyền.",
      artifacts_count: 20,
      display_order: 8,
      is_active: true,
    },
  ];

  for (const site of digitalSites) {
    await knex("digital_heritage_sites")
      .insert(site)
      .onConflict("slug")
      .ignore();
  }

  // 3. DIGITAL 3D MODELS (3 mô hình 3D)
  const digitalModels = [
    {
      slug: "model-kalan-po-klong-garai",
      title: "Tháp Chính Kalan Po Klong Garai",
      category: "monument",
      material: "Gạch đất nung & Sa thạch",
      period: "Thế kỷ XIII",
      origin: "Đồi Trầu, Ninh Thuận",
      polygon_count: "1.250.000 Đa giác (LOD 1)",
      preview_image: null,
      description:
        "Mô hình 3D độ nét cực cao quét bằng công nghệ LiDAR đo vẽ laser, tái hiện từng vết nứt thời gian và cấu trúc mộng gạch chập khít không dùng vôi vữa.",
      highlights: JSON.stringify([
        "Cửa giả trang trí hình thần Shiva đa thủ",
        "Đỉnh tháp 4 tầng thu nhỏ tượng trưng núi Meru",
        "Tượng bò thần Nandi đá sa thạch trong tiền sảnh",
      ]),
      display_order: 1,
      is_active: true,
    },
    {
      slug: "model-binh-gom-kala-bau-truc",
      title: "Bình Gốm Thiêng Kala Cổ Bàu Trúc",
      category: "ceramic",
      material: "Đất sét bồi sông Quao & Bụi rơm nung",
      period: "Hiện vật phục dựng nguyên bản thế kỷ XIV",
      origin: "Paley Hamu Trok",
      polygon_count: "480.000 Đa giác",
      preview_image: null,
      description:
        "Scan 3D 360 độ bình Kala dùng trong các nghi lễ phong chức chức sắc tôn giáo. Bề mặt phủ lớp nước vỏ hạt điều và khói loang độc bản.",
      highlights: JSON.stringify([
        "Hoa văn khắc vạch hình sóng nước Makara",
        "Miệng bình tạo hình búp hoa sen hé nở",
        "Vết khói loang đỏ vàng đặc trưng nung lộ thiên",
      ]),
      display_order: 2,
      is_active: true,
    },
    {
      slug: "model-phu-dieu-apsara",
      title: "Phù Điêu Nữ Thần Apsara Múa Thiêng",
      category: "sculpture",
      material: "Đá sa thạch xanh mịn",
      period: "Thế kỷ X",
      origin: "Bảo tàng Văn hóa Chăm Ninh Thuận",
      polygon_count: "890.000 Đa giác",
      preview_image: null,
      description:
        "Scan số hóa chi tiết đường nét cơ thể mềm mại, nụ cười bí ẩn và vòng trang sức tinh tế của vũ nữ thiên giới Champa.",
      highlights: JSON.stringify([
        "Tư thế uốn mình Tribhanga tam khúc kinh điển",
        "Mũ miện chạm khắc hoa văn búp sen tinh xảo",
        "Đai lưng nạm ngọc tái hiện qua mặt cắt 3D",
      ]),
      display_order: 3,
      is_active: true,
    },
  ];

  for (const model of digitalModels) {
    await knex("digital_models_3d")
      .insert(model)
      .onConflict("slug")
      .ignore();
  }

  // 4. DIGITAL INSCRIPTIONS (2 văn bia cổ)
  const digitalInscriptions = [
    {
      code: "Bia Ký C.101",
      title: "Văn Bia Tháp Po Klong Garai",
      language: "Song ngữ Sanskrit - Chăm",
      material: "Trụ đá sa thạch nguyên khối",
      found_location: "Bên phải cửa tháp chính Po Klong Garai",
      preservation_place: "Tại chỗ (In-situ)",
      transliteration_snippet: "Om namas Sivaya... Svasti Sri Po Klong Garai raja...",
      vietnamese_meaning:
        "Kính lạy thần Shiva... Chúc tụng đức vua Po Klong Garai đã cho dựng ngọn tháp này để che chở cho dân chúng khỏi hạn hán, dẫn nguồn nước ngọt về muôn nơi...",
      image_url: null,
      display_order: 1,
      is_active: true,
    },
    {
      code: "Bia Ký C.114",
      title: "Văn Bia Tháp Po Rome",
      language: "Chăm Cổ",
      material: "Phiến đá sa thạch đen",
      found_location: "Gần bệ thờ Linga trong tháp Po Rome",
      preservation_place: "Bảo tàng Văn hóa Chăm",
      transliteration_snippet: "Ni ppo Rome yang padruk bi duk sa-ap...",
      vietnamese_meaning:
        "Đây là nơi an nghỉ của đức vua Po Rome, vị thần linh che chở vùng đất Panduranga, công đức lưu truyền đến muôn ngàn đời sau...",
      image_url: null,
      display_order: 2,
      is_active: true,
    },
  ];

  for (const ins of digitalInscriptions) {
    await knex("digital_inscriptions")
      .insert(ins)
      .onConflict("code")
      .ignore();
  }

  console.log("✅ [SEED] Đã nạp thành công dữ liệu gallery_photos & digital_heritage vào PostgreSQL!");
};
