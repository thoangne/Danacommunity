/**
 * Knex Migration: 2026121204_update_dana_tour_goddess_feminism.js
 * Cập nhật gói trải nghiệm chính thành:
 * "Tour Dana: Dấu ấn nữ thần - nữ quyền trong văn hoá Chăm" (Lễ tục Ca-mbur, 23/12/2026).
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  if (!(await knex.schema.hasTable("tours"))) return;

  const tourPayload = {
    title: "Tour Dana: Dấu ấn nữ thần - nữ quyền trong văn hoá Chăm",
    badge: "Lễ tục Ca-mbur • 23/12/2026",
    badge_class: "bg-primary text-white",
    duration: "Ngày 23/12/2026 • Trong ngày",
    location: "Đền tháp Chăm • Đập Nha Trinh • Nhà cổ Dana • Làng Gốm & Dệt",
    price: "Liên hệ tư vấn",
    description:
      'Nhân lễ tục Ca-mbur của đồng bào Chăm — một trong bốn lễ tục định kỳ được tổ chức trên các đền tháp nhằm tưởng nhớ công đức nữ thần — Dana ra mắt tour: "Dấu Ấn Nữ Thần - Nữ Quyền trong văn hoá Chăm". Nhận khách đoàn từ 8 đến 15 người và khách gia đình (4 người).',
    image: "/images/tours/tour-dau-an-nu-than-cover.jpg",
    chips: JSON.stringify([
      { label: "Thời gian: 23/12/2026", className: "bg-primary/10 text-primary font-bold" },
      { label: "Khách đoàn: 8 – 15 người", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Khách gia đình: 4 người", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Trải nghiệm lễ tục Ca-mbur", className: "bg-surface-container text-on-surface-variant font-medium" },
      { label: "Tìm hiểu Giới & Nữ quyền Chăm", className: "bg-secondary/10 text-secondary font-semibold" },
    ]),
    timeline: JSON.stringify([
      { stage: "01", time: "01. Tín ngưỡng", title: "Tín ngưỡng – Ca-mbur", desc: "Khám phá thế giới tâm linh và tín ngưỡng thờ nữ thần." },
      { stage: "02", time: "02. Lịch sử", title: "Lịch sử – Đập Nha Trinh", desc: "Khám phá văn hóa nông nghiệp và câu chuyện nguồn nước." },
      { stage: "03", time: "03. Kiến trúc", title: "Kiến trúc – Nhà cổ Dana", desc: "Tìm hiểu không gian gia đình và ký ức làng Chăm." },
      { stage: "04", time: "04. Ẩm thực", title: "Ẩm thực – Bữa cơm Chăm", desc: "Thưởng thức hương vị và văn hóa ẩm thực địa phương." },
      { stage: "05", time: "05. Thủ công", title: "Nghề thủ công – Gốm và dệt", desc: "Gặp gỡ nghệ nhân, thực hành và tìm hiểu tri thức nghề truyền thống." },
    ]),
    unique_touches: JSON.stringify([
      {
        step: "01",
        title: 'Dấu ấn "NỮ THẦN" có liên quan gì đến "NỮ QUYỀN"?',
        desc: "Ngoài trải nghiệm lễ tục và các điểm tham quan, đi cùng Dana chúng ta sẽ tìm hiểu thêm về các vấn đề về Giới trong văn hoá, đặc biệt là văn hoá Chăm.",
        highlight: "Đối thoại Giới & Văn hoá Chăm",
      },
      {
        step: "02",
        title: "Mẫu hệ Chăm: Quyền giới hay quyền phụ hệ?",
        desc: "Nghiên cứu về mẫu hệ Chăm, nhiều người cho rằng: Chăm là xã hội theo chế độ mẫu hệ nhưng phụ quyền. Câu hỏi đặt ra, đây là quyền giới trong văn hoá hay quyền phổ quát của nhân loại, hoặc quyền theo kiểu phụ hệ?",
        highlight: "Câu hỏi nghiên cứu mẫu hệ",
      },
      {
        step: "03",
        title: "Từ quyền văn hoá đến quyền phổ quát nhân loại",
        desc: "Từ quyền văn hoá đến quyền phổ quát của nhân loại, phải chăng là sự dịch chuyển theo mỗi giai đoạn lịch sử, phát xuất từ ý niệm con người, lấy cái gì là trung tâm? Tại sao?",
        highlight: "Góc nhìn lịch sử & con người",
      },
      {
        step: "04",
        title: "Đăng ký tham gia cùng Dana (23/12/2026)",
        desc: "Nhận khách đoàn từ 8 đến 15 người và khách gia đình (4 người). Liên hệ Fanpage: Dana • Zalo: 097 602 90 04 • Email: danatourism.vn@gmail.com.",
        highlight: "Zalo 097 602 90 04 • danatourism.vn@gmail.com",
      },
    ]),
    gallery: JSON.stringify([
      { url: "/images/tours/tour-dau-an-nu-than-cover.jpg", tag: "Lễ tục Ca-mbur • 23/12/2026", caption: "Tour Dana: Dấu ấn Nữ thần – Nữ quyền trong văn hoá Chăm", subcaption: "Lễ Ca-mbur diễn ra vào tháng 9 lịch Chăm (23/12/2026), cúng bái tưởng nhớ công đức nữ thần Yang Po Inâ Nagar." },
      { url: "/images/tours/tour-dau-an-nu-than-lich-trinh.jpg", tag: "Lịch trình 5 trải nghiệm", caption: "5 Trải nghiệm văn hoá Chăm trong ngày & Liên hệ Dana", subcaption: "Tín ngưỡng Ca-mbur • Đập Nha Trinh • Nhà cổ Dana • Bữa cơm Chăm • Gốm và dệt truyền thống." },
      { url: "/images/dana-life/nha_co_dana.png", tag: "Kiến trúc Nhà cổ", caption: "Kiến trúc – Nhà cổ Dana (Palei Baoh Dana)", subcaption: "Tìm hiểu không gian gia đình mẫu hệ nhìn từ góc độ quyền trong văn hoá và ký ức làng Chăm." },
      { url: "/images/dana-life/IMG_9911.JPG", tag: "Nghề truyền thống", caption: "Nghề thủ công – Gốm Bàu Trúc và dệt Mỹ Nghiệp", subcaption: "Gặp gỡ nghệ nhân, thực hành và tìm hiểu tri thức nghề truyền thống." },
      { url: "/images/blog/chu-the-van-hoa-don-doan-nha-co.jpg", tag: "Giao lưu cộng đồng", caption: "Đối thoại văn hoá cùng cộng đồng Dana", subcaption: "Gặp gỡ, trò chuyện về dấu ấn nữ thần, mẫu hệ và nữ quyền trong văn hoá Chăm." },
    ]),
    is_active: true,
    updated_at: knex.fn.now(),
  };

  const existing = await knex("tours").where("slug", "dana-tour").first();
  if (existing) {
    await knex("tours").where("slug", "dana-tour").update(tourPayload);
  } else {
    await knex("tours").insert({ slug: "dana-tour", ...tourPayload });
  }

  await knex("tours").whereNot("slug", "dana-tour").update({
    is_active: false,
    updated_at: knex.fn.now(),
  });
};

exports.down = async function () {
  // Giữ nguyên dữ liệu tour mới
};
