/**
 * Database Seeder: 02_champa_data_migration_seed.js
 * Idempotently migrates hardcoded business configurations, waypoints, testimonials,
 * artisans, craft products, carousel slides, and site settings extracted from
 * frontend/src/data/champaData.ts and related files into PostgreSQL.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
const {
  DEFAULT_CAROUSEL_SLIDES,
  DEFAULT_SITE_INFO,
  DEFAULT_BOOKING_OPTIONS,
  DEFAULT_MANIFESTO_METRICS,
  DEFAULT_MANIFESTO_STATS,
  DEFAULT_ABOUT_PHOTOS,
  DEFAULT_ABOUT_CITATIONS,
  DEFAULT_ABOUT_FIGURES,
} = require("../../src/fixtures/adminDefaults");

exports.seed = async function (knex) {
  // =========================================================================
  // 1. HERITAGE WAYPOINTS & STATIONS (8 Trạm di sản từ champaData & baohDanaTourGuideData)
  // =========================================================================
  const waypoints = [
    {
      slug: "po-klaong-garay",
      order_index: 1,
      title: "Đền tháp Po Klaong Garay (Đô Vinh)",
      short_name: "1. Po Klaong Garay",
      ancient_name: "Kalan Po Klaong Garay",
      district: "Đô Vinh, TP. Phan Rang - Tháp Chàm",
      sub: "Cách Phan Rang 7 km • 07:00 - 17:30",
      distance: "Cách Phan Rang 7 km",
      open_hours: "07:00 - 17:30",
      badge: "Trạm 01 • Kiến trúc Thánh điện",
      badge_class: "bg-primary text-white shadow-xs",
      rules: "Trang phục kín đáo qua gối, cởi nón và giày dép khi vào viếng Kalan chính.",
      coords: JSON.stringify([11.6033, 108.9482]),
      google_maps_url: "https://maps.app.goo.gl/FWVdoPUTFZDaNBZW8",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWzz5wVWN2Rre_bf3lzTZ89szZW61A19gyuIM1D6eHB2bgjSvLJ2IjqYRR2_FvWNOaiuYH_mZKTaaCYHyrAo6Y-MHZRm5QMjTQqVYlWO-UTZpP7j-38TvaXGvTC0E43MbjaK6OcYizspkYPA97vZ7ux2qQedU074FLdyFMB7zxmwJM_GGaJUJxVOmC--t3UtTdUYuMj2PhxbPFLX9SyKZLF-p5BPhi_fHZpOUSInajqnNWFka72rYwew",
      tagline: "Đỉnh cao nghệ thuật kiến trúc gạch nung Champa thế kỷ XIII - XIV",
      summary: "Quần thể đền tháp Champa tiêu biểu và đẹp nhất còn tồn tại ở Việt Nam, ngự trên đỉnh Đồi Trầu lộng gió, biểu tượng trường tồn của vị vua trị thủy vĩ đại.",
      paragraphs: JSON.stringify([
        "Đền tháp Po Klaong Garay là một trong những công trình kiến trúc Champa tiêu biểu và đẹp nhất còn tồn tại ở Việt Nam. Di tích nằm trên đồi Trầu thuộc phường Đô Vinh, tỉnh Ninh Thuận.",
        "Tháp được xây dựng vào cuối thế kỷ XIII, đầu thế kỷ XIV dưới thời vua Chăm Jaya Simhavarman III (Chế Mân) để thờ vua Po Klaong Garay.",
        "Quần thể đền tháp gồm ba công trình chính: tháp Chính (Kalan), tháp Cổng (Gopura) và tháp Lửa (Kosagrha). Tháp Chính cao hơn 20 mét, là nơi đặt tượng Mukhalinga.",
      ]),
      highlights: JSON.stringify([
        "Tượng bò thần Nandin linh thiêng",
        "Bia ký Sanskrit ca ngợi công đức trị thủy",
        "Nghệ thuật chạm khắc gạch không lộ mạch vữa",
      ]),
      is_active: true,
    },
    {
      slug: "dap-nha-trinh",
      order_index: 2,
      title: "Đập thuỷ lợi cổ Nha Trinh (Sông Dinh)",
      short_name: "2. Đập Nha Trinh",
      ancient_name: "Bandur Nha Trinh",
      district: "Sông Dinh",
      sub: "Cách Tháp 3 km • Mạch sống ngàn năm",
      distance: "Cách Tháp 3 km",
      open_hours: "Mở cửa cả ngày",
      badge: "Trạm 02 • Di sản Trị thủy",
      badge_class: "bg-sky-600 text-white shadow-xs",
      rules: "Giữ gìn vệ sinh dòng nước sông Cái, không leo trèo thành kè mùa lũ.",
      coords: JSON.stringify([11.612, 108.931]),
      google_maps_url: null,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUfYzm1NZ4arEZYOjXP-ADVRrL2xvxRYpA11bkxwybvUPyaLDDHcbzdna3ORWQdNhRZ691hmCL8NhJzSAjGU5gLcf6loBzxm9LlDDjY-bDf5UiEUEa8dCbgRQO5NwMElBhJX6SjLnotVvZ4SesvgT8Thywsaeywlcgwf1tW1jO8xFQbtJMa3R7BXOwL3MrVqNKr5Y-maFTUq9d3YpEzE5Uvj6QVImJxg-rCyKTWSyfkqmmjoELc7hWkA",
      tagline: "Kỳ tích công trình thủy lợi bằng đá phiến ngàn năm trên dòng sông Cái",
      summary: "Công trình trị thủy cổ xưa do vua Po Klaong Garay khởi xướng, đưa dòng nước ngọt sông Dinh tưới mát toàn bộ cánh đồng lúa xứ Panduranga.",
      paragraphs: JSON.stringify([
        "Đập Nha Trinh là một kiệt tác trị thủy cổ kính nằm trên sông Cái thuộc tỉnh Ninh Thuận.",
        "Trải qua hàng trăm năm, con đập vẫn đóng vai trò huyết mạch trong việc tưới tiêu và điều tiết nguồn nước cho các cánh đồng trù phú.",
      ]),
      highlights: JSON.stringify(["Kỹ thuật xếp đá trọng lực cổ", "Hệ thống mương dẫn nước Nha Trinh - Lâm Cấm"]),
      is_active: true,
    },
    {
      slug: "nui-da-trang",
      order_index: 3,
      title: "Núi Đá Trắng - Cek Yang Patao",
      short_name: "3. Núi Đá Trắng",
      ancient_name: "Cek Yang Patao",
      district: "Phước Hữu",
      sub: "Thôn Như Bình • Thắng cảnh huyền tích",
      distance: "Cách Phan Rang 14 km",
      open_hours: "06:00 - 18:00",
      badge: "Trạm 03 • Thắng cảnh Kỳ quan",
      badge_class: "bg-emerald-600 text-white shadow-xs",
      rules: "Không vẽ bậy lên các vách đá tự nhiên, thu gom rác sạch sẽ khi ngắm cảnh.",
      coords: JSON.stringify([11.512, 108.889]),
      google_maps_url: null,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUfYzm1NZ4arEZYOjXP-ADVRrL2xvxRYpA11bkxwybvUPyaLDDHcbzdna3ORWQdNhRZ691hmCL8NhJzSAjGU5gLcf6loBzxm9LlDDjY-bDf5UiEUEa8dCbgRQO5NwMElBhJX6SjLnotVvZ4SesvgT8Thywsaeywlcgwf1tW1jO8xFQbtJMa3R7BXOwL3MrVqNKr5Y-maFTUq9d3YpEzE5Uvj6QVImJxg-rCyKTWSyfkqmmjoELc7hWkA",
      tagline: "Vách đá hoa cương trắng kỳ vĩ và những truyền thuyết về Thần Vua",
      summary: "Ngọn núi thiêng sừng sững giữa thung lũng, nơi diễn ra các nghi thức cầu mưa và lưu giữ các huyền thoại mở cõi của tiền nhân.",
      paragraphs: JSON.stringify([
        "Núi Đá Trắng (Cek Yang Patao) gắn liền với những câu chuyện huyền thoại về vị thần núi quyền uy bảo hộ bản làng Chăm.",
      ]),
      highlights: JSON.stringify(["Toàn cảnh thung lũng Panduranga từ trên cao", "Các hốc đá thiêng gắn với lễ cầu an"]),
      is_active: true,
    },
    {
      slug: "po-rame",
      order_index: 4,
      title: "Đền tháp Po Ramê (Hậu Sanh)",
      short_name: "4. Tháp Po Ramê",
      ancient_name: "Kalan Po Ramê",
      district: "Hậu Sanh, Ninh Phước",
      sub: "Cách Phan Rang 15 km • Thế kỷ XVII",
      distance: "Cách Phan Rang 15 km",
      open_hours: "07:30 - 17:00",
      badge: "Trạm 04 • Tháp thiêng Vương triều",
      badge_class: "bg-amber-600 text-white shadow-xs",
      rules: "Tháp còn thờ phụng tôn nghiêm, giữ trật tự và bỏ nón khi bước vào bệ thờ.",
      coords: JSON.stringify([11.5178, 108.9205]),
      google_maps_url: null,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd_yrvnJ_UmdnGzLVXjm5HJfxWX-epAuAP73cohAxtCHVP56EKuM52m07N2hY1obT1_Wmh6lUgDS8Ye5va33Sp_Ih3JQB5vwCQfB9tHTZWaggCM2XqEUXoaNx_-AKFbm6o3Qlh0IJLDyt4WaVcS1eO4R7ER_r7FvmnriVoglYc2JHMEote5IwsaQ4KO5jEbpEvgMErIntFFp0iOdJghlh9P7kXsJrT1xrzKEBAkfFj9OWLDV8DTpPJsg",
      tagline: "Ngôi tháp gạch nung cuối cùng của Vương quốc Champa thế kỷ XVII",
      summary: "Được xây dựng vào thế kỷ XVII để thờ vua Po Ramê, vị vua cuối cùng của thời kỳ hoàng kim độc lập.",
      paragraphs: JSON.stringify([
        "Tháp Po Ramê tọa lạc trên một đồi cao thuộc làng Hậu Sanh, xã Phước Hữu, huyện Ninh Phước.",
        "Bên trong tháp chính lưu giữ bức tượng vua Po Ramê tạc bằng sa thạch với phù điêu độc đáo chạm nổi hình thần Shiva.",
      ]),
      highlights: JSON.stringify(["Tượng vua Po Ramê chạm nổi", "Kiến trúc hoa văn thế kỷ XVII nguyên bản"]),
      is_active: true,
    },
    {
      slug: "tho-cam-my-nghiep",
      order_index: 5,
      title: "Thổ cẩm Làng Mỹ Nghiệp (Paley Caklaing)",
      short_name: "5. Dệt Mỹ Nghiệp",
      ancient_name: "Paley Caklaing",
      district: "Ninh Phước",
      sub: "Cách Phan Rang 12 km • 08:00 - 18:00",
      distance: "Cách Phan Rang 12 km",
      open_hours: "08:00 - 18:00",
      badge: "Trạm 05 • Tinh hoa Khung cửi",
      badge_class: "bg-purple-600 text-white shadow-xs",
      rules: "Tôn trọng khung dệt cổ, hỏi ý kiến trước khi quay phim nghệ nhân luồn sợi.",
      coords: JSON.stringify([11.5167, 108.9333]),
      google_maps_url: null,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXDHM6yk37AcZTWKD2kHI9jPGZKP1I4JY5yxSnfX4BbftErgSz5JHk80zz2TUzC_obO4A9NMXDFx8yx6BPBGmoGhCEaCXQvDZl1oXbqVoWkpJ3biH8-ERIAfE760E73pitqQdKh1Cszx9wZVscKNWrs_AhSvA-Knlo8t0FpNAlnZWyKlwoQFLeUtM0rrVeqUM5MhUYT5g8PyjacjFmVVYeo1XjeHE7PUh2mJzLoBrzGxvfV-vafEjkXA",
      tagline: "Không gian dệt thủ công hoa văn Katê cổ truyền lưu giữ hồn cốt mẫu hệ",
      summary: "Làng nghề dệt thổ cẩm cổ xưa nơi đôi bàn tay người phụ nữ Chăm thoăn thoắt dệt nên những dải hoa văn Atâu huyền bí hoàn toàn từ sợi tự nhiên.",
      paragraphs: JSON.stringify([
        "Làng dệt Mỹ Nghiệp (Paley Caklaing) là một trong những làng nghề dệt thủ công cổ xưa nhất còn tồn tại ở miền Trung Việt Nam.",
      ]),
      highlights: JSON.stringify(["Khung dệt mộng gỗ truyền thống", "Hoa văn Atâu và chim công hoàng gia"]),
      is_active: true,
    },
    {
      slug: "gom-bau-truc",
      order_index: 6,
      title: "Gốm Đất nung Bàu Trúc (Paley Hamu Craok)",
      short_name: "6. Gốm Bàu Trúc",
      ancient_name: "Paley Hamu Craok",
      district: "Phước Dân, Ninh Phước",
      sub: "Cách Phan Rang 10 km • Di sản UNESCO",
      distance: "Cách Phan Rang 10 km",
      open_hours: "Mở cửa cả ngày (07:30 - 17:30)",
      badge: "Trạm 06 • UNESCO Vinh Danh",
      badge_class: "bg-primary text-white shadow-xs",
      rules: "Trang phục thoải mái, tháo giày dép khi bước vào sân nhà cổ Muk nặn gốm.",
      coords: JSON.stringify([11.5312, 108.9567]),
      google_maps_url: null,
      image: "/images/dana-life/IMG_9911.JPG",
      tagline: "Kỹ nghệ làm gốm bằng tay không bàn xoay được UNESCO ghi danh Di sản Thế giới",
      summary: "Nơi gìn giữ phương pháp chế tác gốm cổ xưa bậc nhất Đông Nam Á: nặn bằng đôi bàn chân đi giật lùi, nung lộ thiên bằng củi và rơm rạ.",
      paragraphs: JSON.stringify([
        "Gốm Bàu Trúc là di sản văn hóa phi vật thể của nhân loại cần bảo vệ khẩn cấp đã được UNESCO vinh danh năm 2022.",
      ]),
      highlights: JSON.stringify(["Nặn gốm không dùng bàn xoay", "Nung lộ thiên tạo vệt khói tự nhiên"]),
      is_active: true,
    },
    {
      slug: "po-ina-nagar",
      order_index: 7,
      title: "Di tích Đền thờ Po Ina Nagar (Hữu Đức)",
      short_name: "7. Đền Po Ina Nagar",
      ancient_name: "Danaok Po Ina Nagar",
      district: "Hữu Đức, Ninh Phước",
      sub: "Thờ Nữ thần Mẹ Xứ Sở • Làng cổ Chăm",
      distance: "Cách Po Ramê 2 km",
      open_hours: "07:30 - 17:00",
      badge: "Trạm 07 • Đền Mẹ Xứ Sở",
      badge_class: "bg-rose-600 text-white shadow-xs",
      rules: "Kính cẩn trước hòm y trang thánh, không làm ồn trong gian chính tẩm.",
      coords: JSON.stringify([11.505, 108.905]),
      google_maps_url: null,
      image: "/images/dana-life/IMG_9901.JPG",
      tagline: "Thánh địa tôn nghiêm thờ Nữ thần Mẹ Xứ Sở Po Ina Nagar linh thiêng",
      summary: "Không gian tín ngưỡng đặc biệt nơi lưu giữ bộ trang phục nghi lễ thiêng của Mẹ Xứ Sở và là trung tâm của các nghi lễ Katê linh thiêng.",
      paragraphs: JSON.stringify([
        "Đền thờ Po Ina Nagar tại làng Hữu Đức là chốn linh thiêng phụng thờ Nữ thần Mẹ Xứ Sở trong tâm thức của đồng bào Chăm.",
      ]),
      highlights: JSON.stringify(["Hòm y trang thánh tích", "Diễn xướng kèn Saranai và trống Ginăng"]),
      is_active: true,
    },
    {
      slug: "palei-baoh-dana",
      order_index: 8,
      title: "Nhà cổ Chăm - Palei Baoh Dana (Làng Chất Thường)",
      short_name: "8. Nhà cổ Baoh Dana",
      ancient_name: "Palei Baoh Dana",
      district: "Chất Thường, Phước Hậu",
      sub: "Thôn Chất Thường • Trụ sở cộng đồng & Điểm chạm Nhà cổ",
      distance: "Cách Phan Rang 8 km",
      open_hours: "08:00 - 17:30 (Đón khách theo lịch hẹn)",
      badge: "Trạm 08 • Tọa độ Nhà Cổ Baoh Dana",
      badge_class: "bg-emerald-700 text-white shadow-xs",
      rules: "Giữ gìn sự thanh tịnh, tháo giày trước khi lên Thang Ging, tôn trọng không gian gia đình mẫu hệ.",
      coords: JSON.stringify([11.5844183, 108.9116267]),
      google_maps_url: "https://maps.app.goo.gl/FWVdoPUTFZDaNBZW8",
      image: "/images/dana-life/nha_co_dana.png",
      tagline: "Trái tim du lịch cộng đồng Dana, nơi hội tụ không gian nhà cổ Chăm - Pháp trăm năm",
      summary: "Ngôi nhà cổ độc đáo kết hợp hài hòa giữa kiến trúc mộc truyền thống và nét Pháp cổ kính, cái nôi nuôi dưỡng nhiều thế hệ trí thức Chăm.",
      paragraphs: JSON.stringify([
        "Palei Baoh Dana (thôn Chất Thường) là vùng đất trù phú gắn liền với huyền tích Nai Mah Ghang và con đập Nha Trinh.",
        "Ngôi nhà cổ hơn 100 năm tuổi với cấu trúc mộc kê đá tự nhiên là trụ sở của dự án du lịch cộng đồng Dana Community.",
      ]),
      highlights: JSON.stringify(["Mái ngói âm dương trăm năm", "Không gian ẩm thực Chăm nguyên bản Um Bơk"]),
      is_active: true,
    },
  ];

  for (const wp of waypoints) {
    const existing = await knex("heritage_waypoints").where("slug", wp.slug).first();
    if (existing) {
      await knex("heritage_waypoints").where("slug", wp.slug).update({
        ...wp,
        updated_at: new Date(),
      });
    } else {
      await knex("heritage_waypoints").insert(wp);
    }
  }

  // =========================================================================
  // 2. TESTIMONIALS (3 Đánh giá từ champaData TESTIMONIALS)
  // =========================================================================
  const testimonials = [
    {
      slug: "thao-my-kien-truc-su",
      author_name: "Thảo My",
      author_title: "Kiến trúc sư cảnh quan • TP. Hồ Chí Minh",
      initials: "TM",
      avatar_class: "bg-primary-fixed text-primary",
      quote: "“Khoảnh khắc ngồi trên thềm nhà Muk Phan, tự tay miết bùn đất mát rượi và nghe Muk hát bài đồng dao Chăm đã làm tôi rơi nước mắt. Dana đã mang đến một góc nhìn hoàn toàn khác biệt: không thương mại hóa, ấm áp và vô cùng trang trọng.”",
      rating: 5.0,
      display_order: 1,
      is_active: true,
    },
    {
      slug: "david-miller-archaeology",
      author_name: "David Miller",
      author_title: "Archaeology Researcher • Melbourne, Australia",
      initials: "DM",
      avatar_class: "bg-secondary-fixed text-secondary",
      quote: "“As an archaeologist studying Southeast Asian brick temples, the sunrise tour at Po Klong Garai led by Cham scholars was an unmatched experience. The respect shown to sacred rites and local elders is something every tour company should learn from.”",
      rating: 5.0,
      display_order: 2,
      is_active: true,
    },
    {
      slug: "ts-nguyen-van-dung",
      author_name: "TS. Nguyễn Văn Dũng",
      author_title: "Giảng viên Văn hóa học • Hà Nội",
      initials: "ND",
      avatar_class: "bg-tertiary-fixed text-tertiary",
      quote: "“Hành trình 2 ngày 1 đêm ở Mỹ Nghiệp đã giúp các con tôi hiểu thế nào là cội nguồn văn hóa. Đêm nghe tiếng trống Ginăng bập bùng bên bếp lửa làng, mọi âu lo phố thị dường như tan biến. Cảm ơn Dana rất nhiều!”",
      rating: 5.0,
      display_order: 3,
      is_active: true,
    },
  ];

  for (const t of testimonials) {
    const existing = await knex("testimonials").where("slug", t.slug).first();
    if (existing) {
      await knex("testimonials").where("slug", t.slug).update({ ...t, updated_at: new Date() });
    } else {
      await knex("testimonials").insert(t);
    }
  }

  // =========================================================================
  // 3. MASTER ARTISANS (4 Nghệ nhân từ champaData ARTISANS)
  // =========================================================================
  const artisans = [
    {
      id: 1,
      name: "Muk Đàng Thị Phan",
      slug: "muk-dang-thi-phan",
      title: "Nghệ nhân Ưu tú Bàu Trúc",
      experience: "58 năm giữ lửa • Đệ nhất bàn tay vàng gốm mẹ",
      years_of_dedication: 58,
      village: "Làng gốm Bàu Trúc",
      specialty: "Gốm đất nung lộ thiên không bàn xoay",
      achievements: JSON.stringify([
        "Nghệ nhân Ưu tú được Chủ tịch nước phong tặng",
        "Đại diện Việt Nam trình diễn di sản tại UNESCO Paris",
        "Truyền dạy kỹ thuật làm gốm cho hơn 120 học viên trẻ",
      ]),
      workshop_location: "Khu phố Bàu Trúc, Thị trấn Phước Dân, Ninh Phước",
      quote: "“Người Chăm làm gốm bằng đôi chân đi giật lùi, xoay quanh chiếc trụ đất. Đất dẻo theo tâm người, lửa đỏ theo lòng người. Mình thương đất thì đất nuôi mình sống rạng rỡ.”",
      bio: "Muk Phan là một trong những nghệ nhân tiêu biểu đại diện Việt Nam tham gia trình diễn tại trụ sở UNESCO Paris khi di sản gốm Chăm được ghi danh. Tại Bàu Trúc, bà đã truyền dạy kỹ thuật làm gốm không bàn xoay cho hơn 3 thế hệ con gái trong làng, bảo tồn trọn vẹn hồn cốt văn hóa mẫu hệ.",
      schedule: "Lớp truyền dạy & Đón khách: Thứ Bảy & Chủ Nhật hàng tuần (08:30 - 16:30)",
      avatar_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGoBQ0YTbgeC_aU74pGXo1oL2EIQvXidi293uM-D3IC3ytJg2Kb6n6-zQS893aL4Y-1ZeWUHgOy0CXn1RYU6Xg5ERRBTu44GX82RIfmSysT1lBGe11NxBc90UySzTISL4VfCfy2kwAwDqdhlo7-qSU4n9Wq149H7EgzP6jyN0S770xNmbtg8Bb8Sgmfn2GG91FQp1KF8UL6tZrnZDkKMgDqHyyIWjTGrAQtlhGDBIJVsnjy0rGg1nHJw",
      hands_image: "/images/dana-life/IMG_9911.JPG",
      product_image: "/images/dana-life/IMG_9911.JPG",
      product_name: "Bình gốm ngấn khói Bàu Trúc & Lu đất nung lộ thiên",
      featured_product_ids: JSON.stringify(["sp-01", "sp-07"]),
      badge_class: "bg-primary text-on-primary",
      is_active: true,
    },
    {
      id: 2,
      name: "Nghệ nhân Phú Thị Mỡ",
      slug: "nghe-nhan-phu-thi-mo",
      title: "Nghệ nhân Thổ cẩm Mỹ Nghiệp",
      experience: "45 năm dệt khung • Bậc thầy đồ án hoa văn Katê",
      years_of_dedication: 45,
      village: "Làng dệt Mỹ Nghiệp",
      specialty: "Dệt luồn hoa văn cổ hoàng cung & Thảo mộc tự nhiên",
      achievements: JSON.stringify([
        "Phục dựng thành công 20+ mẫu hoa văn Champa thế kỷ XVII",
        "Nghệ nhân Bàn Tay Vàng Làng nghề truyền thống Việt Nam",
        "Chủ nhiệm Hợp tác xã Dệt Thổ cẩm Mỹ Nghiệp",
      ]),
      workshop_location: "Hợp tác xã Thổ cẩm Mỹ Nghiệp, Ninh Phước, Ninh Thuận",
      quote: "“Hoa văn quả trám, hình thần Shiva hay chim công không chỉ để đẹp. Đó là chữ viết không lời của phụ nữ Chăm gởi gắm cho chồng con lúc đi làm xa.”",
      bio: "Bà Phú Thị Mỡ đã phục dựng thành công hơn 20 mẫu hoa văn hoàng cung Champa thế kỷ XVII tưởng chừng đã thất truyền, hoàn toàn sử dụng phẩm màu nhuộm từ thảo mộc thiên nhiên vùng đồi cát.",
      schedule: "Không gian dệt: Hợp tác xã Dệt Mỹ Nghiệp • Đón khách các ngày trong tuần",
      avatar_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9DOa0kU9XPSC4ElDUYdkw-HVXrxst6qmjl-lUQl29coyB3dJ9-vQbqfdakYBl6jppcYvq7Nih94eJY0xa602x9Lm9fSWkwUkez46Mou_js76LipE83WzU-xNC6p9A37bPiJRQnRypjtRBqPGz3udpwc7pbWEAirI405yrHUOQpBqIg_hKppN7Wr772Erm11GCx3XktevmV50KpaZjljmWw7I8dpauAhny2KblbS9-SwL6i64m5yCz0A",
      hands_image: "/images/dana-life/IMG_3237.JPG",
      product_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXDHM6yk37AcZTWKD2kHI9jPGZKP1I4JY5yxSnfX4BbftErgSz5JHk80zz2TUzC_obO4A9NMXDFx8yx6BPBGmoGhCEaCXQvDZl1oXbqVoWkpJ3biH8-ERIAfE760E73pitqQdKh1Cszx9wZVscKNWrs_AhSvA-Knlo8t0FpNAlnZWyKlwoQFLeUtM0rrVeqUM5MhUYT5g8PyjacjFmVVYeo1XjeHE7PUh2mJzLoBrzGxvfV-vafEjkXA",
      product_name: "Khăn thổ cẩm hoa văn chim công & Vải dệt Katê truyền thống",
      featured_product_ids: JSON.stringify(["sp-02", "sp-06"]),
      badge_class: "bg-secondary text-on-secondary",
      is_active: true,
    },
    {
      id: 3,
      name: "Nghệ nhân Đàng Xem",
      slug: "nghe-nhan-dang-xem",
      title: "Bậc Thầy Chế Tác Nhạc Cụ Chăm",
      experience: "48 năm giữ nhịp • Truyền nhân thanh âm thiêng Katê",
      years_of_dedication: 48,
      village: "Làng Chăm Hữu Đức",
      specialty: "Chế tác trọn bộ nhạc khí: Kèn Saranai, Trống Paranưng & Ginăng",
      achievements: JSON.stringify([
        "Bậc thầy chế tác nhạc cụ nghi lễ tiêu biểu vùng Panduranga",
        "Nghệ nhân diễn xướng chính các mùa lễ hội Katê tháp Po Klong Garai",
        "Đào tạo hơn 40 học trò giữ lửa nhạc khí dân tộc",
      ]),
      workshop_location: "Thôn Hữu Đức, Xã Phước Hữu, Huyện Ninh Phước",
      quote: "“Kèn Saranai làm từ gỗ mun, kẹp dăm lá buông thiêng. Tiếng kèn cất lên như ngọn gió Panduranga thổi bùng ký ức tiền nhân trong ngày hội Katê.”",
      bio: "Nghệ nhân Đàng Xem là bậc thầy hiếm hoi nắm giữ bí quyết chế tác thủ công trọn vẹn bộ ba nhạc khí nghi lễ Chăm: Kèn Saranai, Trống Paranưng và Trống Ginăng. Mỗi nhạc cụ qua tay ông đều được thử âm trực tiếp tại chân tháp cổ.",
      schedule: "Không gian diễn xướng Hữu Đức • Đón khách theo lịch hẹn trước",
      avatar_image: "/images/dana-life/IMG_9901.JPG",
      hands_image: "/images/dana-life/IMG_9901.JPG",
      product_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzljZH7__gmKglHYhA2NZtHh2wp1_j6eufhB24fW5dLEg6Q3iVPhcklfXTyfQfftG0s3kkeFa45XwJi0fI0t965d-lV9hy3Bp86bWdiRgQjJMFwqoPZzvC1Puek_bg_vu8Hy90bDTysgtbAXLReE5kLRMopjTkjh5Fgl-uWE2PDhyzuKEA3B_xFsrORw9XqbKdNdrSvBBD0BLP1ezotbfBBmrZCZNeWb86lbUY2kjNCncvJkPSIpv7pA",
      product_name: "Kèn Saranai gỗ mun cổ truyền & Trống Paranưng bịt da",
      featured_product_ids: JSON.stringify(["sp-03", "sp-05"]),
      badge_class: "bg-primary text-on-primary",
      is_active: true,
    },
    {
      id: 4,
      name: "Nghệ nhân Đàng Năng Xoay",
      slug: "nghe-nhan-dang-nang-xoay",
      title: "Nghệ nhân Điêu Khắc Gốm Phù Điêu",
      experience: "42 năm tạo tác • Phục dựng mỹ thuật đền tháp",
      years_of_dedication: 42,
      village: "Làng gốm Bàu Trúc",
      specialty: "Điêu khắc phù điêu thần thoại Champa & Gốm mỹ nghệ cổ vật",
      achievements: JSON.stringify([
        "Giải thưởng Tinh hoa Làng nghề Gốm Việt Nam",
        "Tác giả hơn 50 tác phẩm phù điêu Apsara cỡ lớn tại các bảo tàng di sản",
        "Tiên phong đưa mỹ thuật đền tháp vào ứng dụng không gian kiến trúc",
      ]),
      workshop_location: "Xưởng điêu khắc gốm mỹ nghệ, Làng Bàu Trúc, Ninh Thuận",
      quote: "“Từng thớ đất sét sông Quao qua bàn tay miết không cần bàn xoay, khi chạm khắc phù điêu Apsara là lúc linh hồn đền tháp sống lại trong từng vệt khói.”",
      bio: "Nghệ nhân Đàng Năng Xoay nổi tiếng với tài nghệ kết hợp gốm Bàu Trúc nung lộ thiên cùng nghệ thuật điêu khắc tượng thần, phù điêu Champa cổ được trưng bày tại nhiều triển lãm văn hóa trong và ngoài nước.",
      schedule: "Xưởng gốm mỹ nghệ Bàu Trúc • Đón khách tham quan & học chạm khắc hàng ngày",
      avatar_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd_yrvnJ_UmdnGzLVXjm5HJfxWX-epAuAP73cohAxtCHVP56EKuM52m07N2hY1obT1_Wmh6lUgDS8Ye5va33Sp_Ih3JQB5vwCQfB9tHTZWaggCM2XqEUXoaNx_-AKFbm6o3Qlh0IJLDyt4WaVcS1eO4R7ER_r7FvmnriVoglYc2JHMEote5IwsaQ4KO5jEbpEvgMErIntFFp0iOdJghlh9P7kXsJrT1xrzKEBAkfFj9OWLDV8DTpPJsg",
      hands_image: "/images/dana-life/IMG_9898.JPG",
      product_image: "/images/dana-life/IMG_9898.JPG",
      product_name: "Phù điêu Vũ nữ Apsara gốm nung & Tượng thần hộ pháp",
      featured_product_ids: JSON.stringify(["sp-04", "sp-08"]),
      badge_class: "bg-secondary text-on-secondary",
      is_active: true,
    },
  ];

  for (const a of artisans) {
    const existing = await knex("artisans").where("id", a.id).orWhere("slug", a.slug).first();
    if (existing) {
      await knex("artisans").where("id", existing.id).update({ ...a, id: existing.id, updated_at: new Date() });
    } else {
      await knex("artisans").insert(a);
    }
  }

  // =========================================================================
  // 4. CRAFT PRODUCTS (8 Tác phẩm từ productData sp-01 đến sp-08)
  // =========================================================================
  const craftCategories = [
    { id: "all", label: "Tất cả tác phẩm", village: "Toàn vùng Panduranga", display_order: 1 },
    { id: "gom-bau-truc", label: "Gốm Bàu Trúc", village: "Làng gốm Bàu Trúc", display_order: 2 },
    { id: "tho-cam-my-nghiep", label: "Thổ Cẩm Mỹ Nghiệp", village: "Làng dệt Mỹ Nghiệp", display_order: 3 },
  ];

  for (const cat of craftCategories) {
    const existing = await knex("craft_categories").where("id", cat.id).first();
    if (existing) {
      await knex("craft_categories").where("id", cat.id).update(cat);
    } else {
      await knex("craft_categories").insert(cat);
    }
  }

  const products = [
    {
      id: "sp-01",
      name: "Bình Gốm Cổ Men Khói Bàu Trúc",
      slug: "binh-gom-co-men-khoi-bau-truc",
      category_id: "gom-bau-truc",
      village: "Làng gốm Bàu Trúc",
      artisan_id: 1,
      price_estimate: "1.250.000 ₫",
      raw_price: 1250000,
      materials: ["Đất sét sông Quao", "Vỏ tràm", "Cát mịn"],
      dimensions: "Cao 35cm, ĐK 22cm",
      crafting_time: "5 ngày chế tác & nung lộ thiên",
      badge: "Độc Bản UNESCO",
      badge_type: "exclusive",
      summary: "Tạo hình hoàn toàn bằng tay không bàn xoay, lớp men khói tự nhiên từ vỏ tràm nung củi.",
      cultural_meaning: "Dáng bình lấy cảm hứng từ quả bầu hồ lô mang ước nguyện mùa màng no ấm của đồng bào Chăm.",
      images: ["https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=800&q=80"],
      is_featured: true,
      stock_quantity: 4,
    },
    {
      id: "sp-02",
      name: "Khăn Choàng Thổ Cẩm Hoa Văn Katê",
      slug: "khan-choang-tho-cam-hoa-van-kate",
      category_id: "tho-cam-my-nghiep",
      village: "Làng dệt Mỹ Nghiệp",
      artisan_id: 2,
      price_estimate: "680.000 ₫",
      raw_price: 680000,
      materials: ["Sợi bông tự nhiên", "Màu nhuộm vỏ trâm bầu"],
      dimensions: "Dài 180cm, Rộng 50cm",
      crafting_time: "3 ngày dệt tay",
      badge: "Thủ Công Cổ Truyền",
      badge_type: "traditional",
      summary: "Khăn dệt tay với đồ án hoa văn Atâu cổ truyền tượng trưng cho mặt trời và sự sinh sôi nảy nở.",
      cultural_meaning: "Hoa văn dệt luồn chỉ mang ý nghĩa che chở, bình an cho người lữ khách phương xa.",
      images: ["https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?auto=format&fit=crop&w=800&q=80"],
      is_featured: true,
      stock_quantity: 12,
    },
    {
      id: "sp-03",
      name: "Kèn Saranai Gỗ Mun Cổ Truyền",
      slug: "ken-saranai-go-mun-co-truyen",
      category_id: "gom-bau-truc",
      village: "Làng Chăm Hữu Đức",
      artisan_id: 3,
      price_estimate: "2.800.000 ₫",
      raw_price: 2800000,
      materials: ["Gỗ mun tự nhiên", "Đồng thau", "Lá buông rừng"],
      dimensions: "Dài 42cm, ĐK loa kèn 9cm",
      crafting_time: "14 ngày tiện mộc & canh âm",
      badge: "Bảo Tồn Di Sản",
      badge_type: "unesco",
      summary: "Nhạc cụ linh hồn trong dàn nhạc lễ Chăm, được chế tác thủ công chuẩn thang âm ngũ cung Panduranga.",
      cultural_meaning: "Tiếng kèn Saranai nối liền cõi nhân gian với thế giới thần linh trong những dịp lễ hội linh thiêng.",
      images: ["https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80"],
      is_featured: true,
      stock_quantity: 2,
    },
    {
      id: "sp-04",
      name: "Phù Điêu Vũ Nữ Apsara Gốm Sa Thạch",
      slug: "phu-dieu-vu-nu-apsara-gom-sa-thach",
      category_id: "gom-bau-truc",
      village: "Làng gốm Bàu Trúc",
      artisan_id: 4,
      price_estimate: "3.500.000 ₫",
      raw_price: 3500000,
      materials: ["Đất sét sông Quao", "Bột sa thạch tháp cổ"],
      dimensions: "Cao 60cm, Rộng 40cm, Dày 8cm",
      crafting_time: "10 ngày chạm khắc & nung rơm",
      badge: "Mỹ Thuật Đền Tháp",
      badge_type: "exclusive",
      summary: "Tác phẩm chạm nổi hình ảnh vũ nữ thiên giới Apsara trong điệu múa thiêng dâng thần Shiva.",
      cultural_meaning: "Biểu trưng cho sắc đẹp vĩnh cửu, sự thanh cao và tâm hồn nghệ thuật thăng hoa của vương triều xưa.",
      images: ["https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80"],
      is_featured: true,
      stock_quantity: 3,
    },
    {
      id: "sp-05",
      name: "Trống Paranưng Bịt Da Dê Vàng",
      slug: "trong-paranung-bit-da-de-vang",
      category_id: "gom-bau-truc",
      village: "Làng Chăm Hữu Đức",
      artisan_id: 3,
      price_estimate: "3.200.000 ₫",
      raw_price: 3200000,
      materials: ["Gỗ cà te", "Da dê núi phơi sương", "Mây rừng"],
      dimensions: "ĐK mặt trống 45cm, Vành sâu 12cm",
      crafting_time: "7 ngày thuộc da & căng niềng",
      badge: "Nhạc Cụ Nghi Lễ",
      badge_type: "traditional",
      summary: "Trống một mặt biểu tượng cho trời và các đấng linh thiêng, định nhịp trong các vũ điệu thiêng Katê.",
      cultural_meaning: "Âm vang trầm bổng của Paranưng tượng trưng cho nhịp đập trái tim của đất mẹ Panduranga.",
      images: ["https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=800&q=80"],
      is_featured: false,
      stock_quantity: 3,
    },
    {
      id: "sp-06",
      name: "Tấm Treo Tường Thổ Cẩm Hoa Văn Rồng Cổ",
      slug: "tam-treo-tuong-tho-cam-hoa-van-rong-co",
      category_id: "tho-cam-my-nghiep",
      village: "Làng dệt Mỹ Nghiệp",
      artisan_id: 2,
      price_estimate: "1.450.000 ₫",
      raw_price: 1450000,
      materials: ["Sợi bông thiên nhiên", "Chỉ tơ tằm dệt luồn"],
      dimensions: "Dài 150cm, Rộng 70cm",
      crafting_time: "6 ngày dệt khung gỗ cổ",
      badge: "Trang Trí Nội Thất",
      badge_type: "traditional",
      summary: "Bức tranh dệt thủ công độc đáo tái hiện linh vật rồng Naga và hoa văn đền tháp hoàng gia.",
      cultural_meaning: "Rồng Naga mang ý nghĩa cầu mưa thuận gió hòa, đem lại tài lộc và phúc lành cho gia chủ.",
      images: ["https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=800&q=80"],
      is_featured: false,
      stock_quantity: 5,
    },
    {
      id: "sp-07",
      name: "Lu Đất Nung Lộ Thiên Chứa Nước Mát",
      slug: "lu-dat-nung-lo-thien-chua-nuoc-mat",
      category_id: "gom-bau-truc",
      village: "Làng gốm Bàu Trúc",
      artisan_id: 1,
      price_estimate: "850.000 ₫",
      raw_price: 850000,
      materials: ["Đất sét pha cát mịn sông Quao", "Vỏ tràm hun khói"],
      dimensions: "Cao 45cm, Đường kính bụng 38cm",
      crafting_time: "4 ngày tạo hình & nung củi rơm",
      badge: "Vật Dụng Gia Đình",
      badge_type: "ocop",
      summary: "Chiếc lu gốm mộc giữ nước luôn mát lạnh tự nhiên giữa khí hậu nắng gió khắc nghiệt của Ninh Thuận.",
      cultural_meaning: "Chiếc lu đặt trước hiên nhà là biểu tượng hiếu khách, mời người lữ hành ghé chân giải khát.",
      images: ["https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"],
      is_featured: false,
      stock_quantity: 8,
    },
    {
      id: "sp-08",
      name: "Tượng Thần Hộ Pháp Dvarapala Sa Thạch",
      slug: "tuong-than-ho-phap-dvarapala-sa-thach",
      category_id: "gom-bau-truc",
      village: "Làng gốm Bàu Trúc",
      artisan_id: 4,
      price_estimate: "4.800.000 ₫",
      raw_price: 4800000,
      materials: ["Đất sét sông Quao luyện kỹ", "Sa thạch nghiền mịn"],
      dimensions: "Cao 75cm, Chân đế 30x30cm",
      crafting_time: "15 ngày nắn tay & chạm khắc rãnh",
      badge: "Tác Phẩm Triển Lãm",
      badge_type: "exclusive",
      summary: "Tượng thần bảo vệ đền tháp với nét mặt uy nghiêm, phục chế chuẩn xác theo mẫu vật bảo tàng thế kỷ X.",
      cultural_meaning: "Thần Dvarapala trấn giữ cửa đền, xua đuổi tà khí và bảo vệ sự tôn nghiêm của không gian thiêng.",
      images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"],
      is_featured: true,
      stock_quantity: 1,
    },
  ];

  for (const p of products) {
    const existing = await knex("craft_products").where("id", p.id).first();
    if (existing) {
      await knex("craft_products").where("id", p.id).update({ ...p, updated_at: new Date() });
    } else {
      await knex("craft_products").insert(p);
    }
  }

  // =========================================================================
  // 5. FLAGSHIP TOUR (Tour từ champaData TOURS)
  // =========================================================================
  const flagshipTour = {
    id: 1,
    slug: "dana-tour",
    badge: "Hành Trình Độc Quyền Duy Nhất",
    badge_class: "bg-primary text-white shadow-xs",
    duration: "1 Ngày Trọn Vẹn (07:30 - 17:30)",
    location: "Tháp Po Klong Garai • Làng gốm Bàu Trúc • Làng dệt Mỹ Nghiệp",
    price: "Liên hệ báo giá",
    adult_price: 750000,
    child_price: 375000,
    category: "craft",
    rating: 5.0,
    reviews_count: 186,
    title: "Dana Tour: Hành Trình Khám Phá Di Sản Panduranga Trọn Vẹn",
    description: "Hành trình độc bản duy nhất của Dana Community Tourism kết nối trọn vẹn tinh hoa đất thiêng: Đón bình minh và giải mã văn bia Tháp Po Klong Garai, học nắn gốm không bàn xoay tại Bàu Trúc cùng Muk Phan, thưởng thức bữa trưa canh Um Bơk truyền thống và ngồi vào khung cửi dệt thổ cẩm Mỹ Nghiệp cùng nghệ nhân Phú Thị Mỡ.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWzz5wVWN2Rre_bf3lzTZ89szZW61A19gyuIM1D6eHB2bgjSvLJ2IjqYRR2_FvWNOaiuYH_mZKTaaCYHyrAo6Y-MHZRm5QMjTQqVYlWO-UTZpP7j-38TvaXGvTC0E43MbjaK6OcYizspkYPA97vZ7ux2qQedU074FLdyFMB7zxmwJM_GGaJUJxVOmC--t3UtTdUYuMj2PhxbPFLX9SyKZLF-p5BPhi_fHZpOUSInajqnNWFka72rYwew",
    chips: JSON.stringify([
      { label: "Xe đưa đón tận nơi Phan Rang", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Thực hành nặn gốm không bàn xoay", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Học dệt thổ cẩm hoa văn Katê", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Bữa trưa đặc sản Chăm (Um Bơk)", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Tặng bình gốm tự nặn mang về", className: "bg-primary/10 text-primary font-bold" },
    ]),
    is_active: true,
  };

  const existingTour = await knex("tours").where("id", 1).orWhere("slug", flagshipTour.slug).first();
  if (existingTour) {
    await knex("tours").where("id", existingTour.id).update({ ...flagshipTour, id: existingTour.id, updated_at: new Date() });
  } else {
    await knex("tours").insert(flagshipTour);
  }

  // =========================================================================
  // 6. SITE SETTINGS (Site info, Carousel slides, Booking options, Manifesto, About Palei Dana)
  // =========================================================================
  const siteSettings = [
    {
      key: "site_info",
      value: JSON.stringify(DEFAULT_SITE_INFO),
      description: "Thông tin tổng quan về Dana Community Tourism (tên, liên hệ, địa chỉ)",
    },
    {
      key: "home_carousel",
      value: JSON.stringify(DEFAULT_CAROUSEL_SLIDES),
      description: "Danh sách 5 slide carousel di sản trên trang chủ",
    },
    {
      key: "booking_options",
      value: JSON.stringify(DEFAULT_BOOKING_OPTIONS),
      description: "Cấu hình tùy chọn danh sách thả xuống trong form đặt tour và tư vấn hành trình",
    },
    {
      key: "manifesto_metrics",
      value: JSON.stringify(DEFAULT_MANIFESTO_METRICS),
      description: "Các chỉ số cam kết di sản và bảo tồn trên trang chủ",
    },
    {
      key: "manifesto_stats",
      value: JSON.stringify(DEFAULT_MANIFESTO_STATS),
      description: "Số liệu nổi bật về du lịch cộng đồng Champa",
    },
    {
      key: "about_dana_photos",
      value: JSON.stringify(DEFAULT_ABOUT_PHOTOS),
      description: "Hình ảnh kiến trúc Nhà cổ Chăm Baoh Dana",
    },
    {
      key: "about_dana_ancient_citations",
      value: JSON.stringify(DEFAULT_ABOUT_CITATIONS),
      description: "Chứng tích lịch sử qua 3 văn bản Chăm cổ",
    },
    {
      key: "about_dana_prominent_figures",
      value: JSON.stringify(DEFAULT_ABOUT_FIGURES),
      description: "Các danh nhân và trí thức ưu tú xuất thân từ Palei Baoh Dana",
    },
  ];

  for (const s of siteSettings) {
    const existing = await knex("site_settings").where("key", s.key).first();
    if (existing) {
      await knex("site_settings").where("key", s.key).update({ ...s, updated_at: new Date() });
    } else {
      await knex("site_settings").insert(s);
    }
  }

  console.log("✅ [SEED] Đã đồng bộ và di trú toàn bộ hardcoded data di sản vào cơ sở dữ liệu!");
};
