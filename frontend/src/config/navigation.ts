import type { NavItem, PcNavLink } from "../types/heritage";
import type { BlogMainCategoryItem } from "../types/content";

export const LOGO_URL = "/Logo.png";

export const NAV_ITEMS: NavItem[] = [
  { path: "cong-di-san", icon: "temple_buddhist", label: "Cổng di sản" },
  { path: "hanh-trinh-kham-pha", icon: "explore", label: "Dana Tour" },
  { path: "ban-do-thap-cham", icon: "map", label: "Bản đồ số" },
  { path: "dat-tour-trai-nghiem", icon: "calendar_month", label: "Đặt tour" },
];

export const PC_NAV_LINKS: PcNavLink[] = [
  {
    href: "/dana-center",
    label: "Dana Center",
    children: [
      {
        href: "/bai-viet?category=lich-su",
        label: "1. Nghiên cứu",
        desc: "Khảo cứu lịch sử, vương triều & di tích ngàn năm",
      },
      {
        href: "/so-hoa-di-san?tab=van-bia",
        label: "2. Số hoá di sản",
        desc: "Giải mã văn bia sa thạch Sanskrit - Chăm cổ",
      },
      {
        href: "/so-hoa-di-san?tab=ngon-ngu",
        label: "3. Ngôn ngữ Chăm",
        desc: "Ký tự Akhar Thrah tương tác, âm thanh & từ điển",
      },
      {
        href: "/so-hoa-di-san?tab=hinh-anh",
        label: "4. Hình ảnh văn hoá",
        desc: "Kho ảnh nghệ thuật điền dã & bảo tàng số",
      },
    ],
  },
  { href: "/tour", label: "Dana Tour" },
  {
    href: "/bai-viet",
    label: "Bài Viết",
    children: [
      {
        href: "/bai-viet?category=tin-tuc",
        label: "Tin tức",
        desc: "Sự kiện, bảo tồn & nhịp sống bản địa",
      },
      {
        href: "/bai-viet?category=lich-su",
        label: "Lịch sử",
        desc: "Vương triều, khảo cổ học & di tích ngàn năm",
      },
      {
        href: "/bai-viet?category=van-hoa",
        label: "Văn Hoá",
        desc: "Đền tháp, làng nghề gốm - dệt & lễ hội",
      },
    ],
  },
  { href: "/nghe-nhan", label: "Chân dung nghệ nhân" },
  { href: "/san-pham", label: "Sản phẩm" },
];

export const BLOG_MAIN_CATEGORIES: BlogMainCategoryItem[] = [
  { id: "all", label: "Tất cả bài viết", desc: "Toàn bộ kho tàng khảo cứu & ký ức" },
  { id: "tin-tuc", label: "Tin tức & Sự kiện", desc: "Bảo tồn, lễ hội mới nhất & nhịp sống bản địa" },
  { id: "lich-su", label: "Tiến trình Lịch sử", desc: "Vương triều, bi ký cổ & khảo cổ học Champa" },
  { id: "van-hoa", label: "Văn hóa & Nghệ thuật", desc: "Đền tháp, làng nghề gốm - dệt, âm nhạc & tín ngưỡng" },
];
