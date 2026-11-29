import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import {
  ShieldCheck,
  Scale,
  BookOpen,
  Compass,
  Landmark,
  FileText,
  AlertCircle,
  Printer,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  HelpCircle,
  Share2,
  Check,
} from "lucide-react";

interface SectionItem {
  id: string;
  number: string;
  title: string;
  summary: string;
}

const SECTIONS: SectionItem[] = [
  {
    id: "dieu-1",
    number: "Điều 1",
    title: "Định nghĩa & Phạm vi Áp dụng",
    summary: "Xác định các thuật ngữ cốt lõi và phạm vi áp dụng quy chế hoạt động.",
  },
  {
    id: "dieu-2",
    number: "Điều 2",
    title: "Tài khoản Thành viên & Bảo mật",
    summary: "Điều kiện khởi tạo, quyền hạn và nghĩa vụ bảo mật tài khoản người dùng.",
  },
  {
    id: "dieu-3",
    number: "Điều 3",
    title: "Quyền Sở hữu Trí tuệ & Bản quyền Di sản",
    summary: "Quy định bảo hộ tư liệu số hoá, văn bia Akhar Thrah và tri thức bản địa.",
  },
  {
    id: "dieu-4",
    number: "Điều 4",
    title: "Quy tắc Ứng xử Di sản & Tôn trọng Văn hóa",
    summary: "Chuẩn mực văn hóa khi tham quan thực địa và thảo luận học thuật.",
  },
  {
    id: "dieu-5",
    number: "Điều 5",
    title: "Dịch vụ Tour Trải nghiệm Văn hóa (Dana Tour)",
    summary: "Quy trình đặt chỗ, giữ chỗ, thanh toán, hủy đổi và cam kết tại đền tháp.",
  },
  {
    id: "dieu-6",
    number: "Điều 6",
    title: "Tác phẩm Thủ công Mỹ nghệ & Nghệ nhân Làng nghề",
    summary: "Đặc thù chế tác thủ công độc bản gốm Bàu Trúc, dệt thổ cẩm Mỹ Nghiệp.",
  },
  {
    id: "dieu-7",
    number: "Điều 7",
    title: "Quyền & Trách nhiệm của Ban Quản trị Dana Community",
    summary: "Cam kết vận hành hệ thống, kiểm duyệt nội dung và hỗ trợ người dùng.",
  },
  {
    id: "dieu-8",
    number: "Điều 8",
    title: "Giới hạn Trách nhiệm & Bất khả kháng",
    summary: "Phạm vi miễn trừ trách nhiệm trước thiên tai, sự kiện thời tiết và nghi lễ cấm.",
  },
  {
    id: "dieu-9",
    number: "Điều 9",
    title: "Sửa đổi, Bổ sung & Chấm dứt Thỏa thuận",
    summary: "Quy trình điều chỉnh điều khoản định kỳ theo luật pháp và thực tiễn.",
  },
  {
    id: "dieu-10",
    number: "Điều 10",
    title: "Luật Điều chỉnh & Giải quyết Tranh chấp",
    summary: "Thẩm quyền pháp lý và tinh thần đối thoại, hòa giải cộng đồng văn hóa.",
  },
];

export default function TermsOfServicePage() {
  const [activeSection, setActiveSection] = useState<string>("dieu-1");
  const [copiedLink, setCopiedLink] = useState(false);

  // Lắng nghe scroll để cập nhật active section trong Table of Contents
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Header điều hướng chung */}
      <Header />

      <main className="flex-1 pb-24 md:pb-16">
        {/* ========================================================
            HERO HEADER BANNER: Phong cách biên khảo & văn hóa đền tháp
        ======================================================== */}
        <section className="relative overflow-hidden bg-gradient-to-b from-surface-container-low via-surface to-surface border-b border-surface-container-high/60 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#8f4e00_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="max-w-7xl mx-auto px-margin-mobile xl:px-margin relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-on-surface-variant mb-6 font-medium">
              <Link to="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-outline" />
              <span className="text-primary font-semibold">Điều khoản dịch vụ</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                {/* Badge chuẩn mực */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container text-secondary border border-outline-variant/40 text-xs font-semibold mb-4 shadow-2xs">
                  <Scale className="w-4 h-4 text-primary" />
                  <span>Quy chế Pháp lý & Văn hóa Di sản Champa</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface tracking-tight leading-tight">
                  Điều Khoản & Điều Kiện Dịch Vụ
                </h1>

                <p className="mt-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  Chào mừng bạn đến với Cổng thông tin & Nền tảng Di sản Văn hóa{" "}
                  <strong className="text-on-surface font-semibold">Dana Community</strong> (
                  <span className="text-primary font-medium">danacommunity.vn</span>). Bản điều khoản này xác lập quyền hạn, nghĩa vụ và quy tắc ứng xử văn hóa ràng buộc giữa bạn với nền tảng khi tiếp cận kho lưu trữ số, tham gia hành trình trải nghiệm di sản và đồng hành cùng nghệ nhân bản địa.
                </p>
              </div>

              {/* Meta & Quick Tools */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-xs sm:text-sm font-medium text-on-surface hover:border-primary hover:text-primary transition-all shadow-2xs cursor-pointer"
                  title="Sao chép liên kết điều khoản"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Đã chép liên kết</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 text-on-surface-variant" />
                      <span>Chia sẻ</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs sm:text-sm font-semibold transition-all shadow-2xs cursor-pointer active:scale-[0.98]"
                  title="In bản điều khoản"
                >
                  <Printer className="w-4 h-4" />
                  <span>In bản in văn bản</span>
                </button>
              </div>
            </div>

            {/* Revision Meta Bar */}
            <div className="mt-8 pt-4 border-t border-surface-container-high/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-on-surface-variant">
              <div>
                <span className="text-outline">Phiên bản:</span>{" "}
                <span className="font-semibold text-on-surface">2.4 — Ban hành chính thức</span>
              </div>
              <div>
                <span className="text-outline">Cập nhật lần cuối:</span>{" "}
                <span className="font-semibold text-on-surface">Tháng 11/2026</span>
              </div>
              <div>
                <span className="text-outline">Áp dụng cho:</span>{" "}
                <span className="font-semibold text-on-surface">Độc giả, Du khách, Học viên & Đối tác</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            4 TRỤ CỘT NGUYÊN TẮC: Tóm tắt dễ hiểu cho người dùng
        ======================================================== */}
        <section className="max-w-7xl mx-auto px-margin-mobile xl:px-margin -mt-6 sm:-mt-8 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <Landmark className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-sm font-bold text-on-surface">
                  1. Tôn trọng Không gian Thiêng
                </h2>
                <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
                  Tuyệt đối tôn trọng đền tháp Kalan, trang phục nghiêm trang, không xâm phạm hoặc làm tổn hại kiến trúc gạch ngàn năm.
                </p>
              </div>
              <span className="mt-3 text-[11px] font-semibold text-primary uppercase tracking-wider">
                Quy chuẩn di tích
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-3">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-sm font-bold text-on-surface">
                  2. Bản quyền Di sản Số
                </h2>
                <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
                  Bảo hộ văn bia Akhar Thrah, ảnh khảo cứu thực địa và dữ liệu dịch thuật; khuyến khích trích dẫn học thuật phi thương mại.
                </p>
              </div>
              <span className="mt-3 text-[11px] font-semibold text-secondary uppercase tracking-wider">
                Quyền sở hữu trí tuệ
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-sm font-bold text-on-surface">
                  3. Minh bạch Dịch vụ Tour
                </h2>
                <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
                  Lịch trình thực tế có người bản địa hướng dẫn, chính sách hoãn hủy công khai và bảo hiểm đầy đủ cho du khách.
                </p>
              </div>
              <span className="mt-3 text-[11px] font-semibold text-tertiary uppercase tracking-wider">
                Minh bạch lịch trình
              </span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-amber-800/10 text-amber-900 flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-sm font-bold text-on-surface">
                  4. Đồng hành Nghệ nhân
                </h2>
                <p className="mt-1.5 text-xs text-on-surface-variant leading-relaxed">
                  Sản phẩm gốm nung củi và thổ cẩm dệt tay giữ nguyên vẹn giá trị bản sắc, trích doanh thu hỗ trợ trực tiếp nghệ nhân.
                </p>
              </div>
              <span className="mt-3 text-[11px] font-semibold text-amber-900 uppercase tracking-wider">
                Bảo trợ cộng đồng
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================
            NỘI DUNG CHÍNH: 2 CỘT (MỤC LỤC BÊN TRÁI + VĂN BẢN BÊN PHẢI)
        ======================================================== */}
        <section className="max-w-7xl mx-auto px-margin-mobile xl:px-margin mt-10 sm:mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Cột trái: Mục lục điều khoản (Sticky Navigation) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 hidden lg:block">
              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/80 shadow-2xs">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-surface-container-high text-on-surface">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="font-serif font-bold text-sm">Mục Lục Điều Khoản</span>
                </div>

                <nav className="flex flex-col gap-1 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
                  {SECTIONS.map((sec) => {
                    const isSelected = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`text-left px-3 py-2 rounded-xl text-xs transition-all flex flex-col gap-0.5 cursor-pointer ${
                          isSelected
                            ? "bg-surface-container-lowest text-primary font-semibold shadow-xs border-l-2 border-primary"
                            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[11px] uppercase tracking-wider">
                            {sec.number}
                          </span>
                          {isSelected && <ChevronRight className="w-3.5 h-3.5 text-primary" />}
                        </div>
                        <span className="truncate line-clamp-1">{sec.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-4 pt-4 border-t border-surface-container-high text-xs text-on-surface-variant">
                  <p className="flex items-center gap-1.5 font-medium text-secondary">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    <span>Cần tư vấn thêm điều khoản?</span>
                  </p>
                  <p className="mt-1 text-[11px] text-outline">
                    Bộ phận Thư ký Pháp chế tiếp nhận giải đáp qua{" "}
                    <a href="mailto:admin@danacommunity.vn" className="text-primary underline">
                      admin@danacommunity.vn
                    </a>
                  </p>
                </div>
              </div>
            </aside>

            {/* Cột phải: Toàn văn 10 Điều khoản chi tiết */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              {/* Lời tựa mở đầu */}
              <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs">
                <h2 className="font-serif text-lg font-bold text-on-surface mb-2">
                  Lời Nói Đầu & Tôn Chỉ Hoạt Động
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Dự án <strong className="text-on-surface font-semibold">Dana Community</strong> được kiến tạo với sứ mệnh bảo tồn, phục dựng và lan tỏa kho tàng di sản ngàn năm của văn hóa Champa trong dòng chảy đương đại. Chúng tôi tin rằng công nghệ số, du lịch di sản trách nhiệm và thương mại thủ công công bằng chỉ có thể phát triển bền vững khi dựa trên sự tôn trọng sâu sắc đối với các nghệ nhân bản địa, các bậc cao niên và chuẩn mực đạo đức của cộng đồng người Chăm.
                </p>
                <div className="mt-4 p-3.5 rounded-xl bg-surface-container-low border border-surface-container-high flex items-start gap-3 text-xs text-on-surface-variant">
                  <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Bằng việc truy cập trang web, tạo tài khoản thành viên, đăng ký tour hoặc đặt mua sản phẩm, bạn xác nhận đã đọc, hiểu và cam kết tuân thủ toàn bộ các điều khoản được trình bày dưới đây.
                  </span>
                </div>
              </div>

              {/* ĐIỀU 1 */}
              <article
                id="dieu-1"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">
                    Điều 1
                  </span>
                  <span className="text-xs text-outline font-medium">Khung khổ pháp lý</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Định nghĩa & Phạm vi Áp dụng
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>1.1. Nền tảng (Platform):</strong> Bao gồm website chính thức{" "}
                    <code>danacommunity.vn</code>, các phân hệ con (Dana Center, Thư viện số hoá di sản, Cổng đặt tour Dana Tour, Tác phẩm làng nghề) và các kênh truyền thông chính thức được vận hành bởi Ban Quản trị Dana Community.
                  </p>
                  <p>
                    <strong>1.2. Người dùng (User):</strong> Bất kỳ cá nhân hoặc tổ chức nào truy cập, tra cứu tư liệu, bình luận học thuật, đăng ký tài khoản, đăng ký tour du lịch di sản hoặc mua sắm tác phẩm thủ công mỹ nghệ.
                  </p>
                  <p>
                    <strong>1.3. Kho tư liệu số (Digital Heritage Archives):</strong> Toàn bộ dữ liệu số hoá về văn bia Akhar Thrah, âm thanh phát âm tiếng Chăm, hình ảnh khảo cứu, bản vẽ 3D đền tháp và các bài nghiên cứu lịch sử do Dana Community chủ trì hoặc phối hợp với các nhà nghiên cứu sưu tầm, biên dịch.
                  </p>
                  <p>
                    <strong>1.4. Dana Tour:</strong> Các gói trải nghiệm văn hóa, khảo cổ học đền tháp và làng nghề thực địa có sự tham gia trực tiếp của nghệ nhân và hướng dẫn viên bản địa Chăm.
                  </p>
                  <p>
                    <strong>1.5. Phạm vi hiệu lực:</strong> Các điều khoản này có giá trị áp dụng trên phạm vi toàn cầu đối với mọi hành vi truy cập và giao dịch được thực hiện thông qua hệ thống của chúng tôi.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 2 */}
              <article
                id="dieu-2"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">
                    Điều 2
                  </span>
                  <span className="text-xs text-outline font-medium">Bảo mật thông tin</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Tài khoản Thành viên & Bảo mật Thông tin
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>2.1. Đăng ký tài khoản:</strong> Người dùng có thể duyệt xem nội dung công khai mà không cần tạo tài khoản. Tuy nhiên, khi tham gia bình luận học thuật, lưu lại lộ trình nghiên cứu, đặt tour hoặc mua sản phẩm làng nghề, bạn cần khởi tạo tài khoản với thông tin họ tên, email chính xác và số điện thoại liên lạc hợp lệ.
                  </p>
                  <p>
                    <strong>2.2. Trách nhiệm bảo mật:</strong> Bạn chịu hoàn toàn trách nhiệm duy trì tính bảo mật của thông tin đăng nhập và mật khẩu cá nhân. Mọi hoạt động phát sinh từ tài khoản của bạn sẽ được xem là do chính bạn thực hiện hoặc ủy quyền hợp pháp.
                  </p>
                  <p>
                    <strong>2.3. Khóa tài khoản vi phạm:</strong> Dana Community có quyền đình chỉ tạm thời hoặc hủy bỏ vĩnh viễn tài khoản trong các trường hợp: (i) Cung cấp thông tin giả mạo; (ii) Giả danh chuyên gia, nghệ nhân hoặc ban quản lý di tích; (iii) Sử dụng công cụ tự động (bot, crawler độc hại) can thiệp vào máy chủ nền tảng; (iv) Vi phạm quy tắc ứng xử văn hóa quy định tại Điều 4.
                  </p>
                  <p>
                    <strong>2.4. Quyền riêng tư:</strong> Chính sách thu thập và xử lý dữ liệu cá nhân của thành viên tuân thủ nghiêm ngặt Luật An toàn thông tin mạng và Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 3 */}
              <article
                id="dieu-3"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary font-bold text-xs">
                    Điều 3
                  </span>
                  <span className="text-xs text-outline font-medium">Quyền tác giả & Di sản</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Quyền Sở hữu Trí tuệ & Bản quyền Di sản
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>3.1. Quyền sở hữu tài sản số:</strong> Mọi bài viết khảo cứu, đồ họa kiến trúc, bản dịch ngữ văn văn bia, file phát âm âm vị học tiếng Chăm và thiết kế giao diện trên nền tảng thuộc quyền sở hữu trí tuệ hợp pháp của Dana Community hoặc được cấp phép sử dụng từ các tác giả, viện nghiên cứu liên kết.
                  </p>
                  <p>
                    <strong>3.2. Tôn trọng tri thức bản địa Chăm:</strong> Các hoa văn cổ truyền (hoa văn bướm Ka-mơu, rùa, rồng Chăm Makara), bí quyết kỹ nghệ gốm nung củi Bàu Trúc và dệt thổ cẩm Mỹ Nghiệp là tài sản văn hóa thuộc về cộng đồng Chăm. Nghiêm cấm mọi hành vi đăng ký bảo hộ nhãn hiệu hoặc khai thác thương mại độc quyền gây phương hại đến danh dự và quyền lợi của nghệ nhân bản địa.
                  </p>
                  <p>
                    <strong>3.3. Quy định về trích dẫn học thuật:</strong> Người dùng, sinh viên và các nhà nghiên cứu được quyền trích dẫn miễn phí tài liệu của Dana Community cho mục đích học tập, giảng dạy và nghiên cứu phi thương mại, với điều kiện bắt buộc phải ghi rõ nguồn trích dẫn: <em>"Nguồn: Dana Community (danacommunity.vn)"</em> kèm đường dẫn trực tiếp (URL) đến bài viết gốc.
                  </p>
                  <p>
                    <strong>3.4. Nghiêm cấm sao chép nguyên trạng:</strong> Tuyệt đối không tự ý sao chép toàn bộ cơ sở dữ liệu số hoá di sản, cào dữ liệu hàng loạt nhằm tái tạo một nền tảng đối thủ hoặc phục vụ mục đích thương mại khi chưa có văn bản chấp thuận từ Ban Quản trị.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 4 */}
              <article
                id="dieu-4"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary font-bold text-xs">
                    Điều 4
                  </span>
                  <span className="text-xs text-outline font-medium">Văn hóa & Tín ngưỡng</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Quy tắc Ứng xử Di sản & Tiêu chuẩn Cộng đồng
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>4.1. Tôn trọng tín ngưỡng và tập quán:</strong> Đền tháp Kalan (như Po Klong Garai, Po Rome, Mỹ Sơn) và các thánh đường, đền thờ không đơn thuần là điểm tham quan mà là không gian tín ngưỡng thiêng liêng của tín đồ Chăm Bà-la-môn và Chăm Bani. Người dùng khi bình luận hoặc tham gia thực địa phải tuyệt đối giữ thái độ kính cẩn, không có lời lẽ báng bổ, coi thường tôn giáo hay tín ngưỡng truyền thống.
                  </p>
                  <p>
                    <strong>4.2. Các hành vi bị nghiêm cấm trên nền tảng:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                    <li>Đăng tải nội dung xuyên tạc lịch sử, chia rẽ khối đại đoàn kết toàn dân tộc hoặc kích động thù hằn sắc tộc;</li>
                    <li>Sử dụng từ ngữ tục tĩu, công kích cá nhân, xúc phạm danh dự nghệ nhân hoặc ban quản lý di sản;</li>
                    <li>Bình luận mang tính chất quảng cáo rác (spam), đường dẫn độc hại hoặc phát tán phần mềm gián điệp;</li>
                    <li>Lan truyền thông tin giả mạo về niên đại di tích, giá trị cổ vật hoặc kỹ nghệ truyền thống.</li>
                  </ul>
                  <p>
                    <strong>4.3. Quyền biên tập và gỡ bỏ:</strong> Ban biên tập Dana Community bảo lưu toàn quyền kiểm duyệt trước hoặc xóa ngay lập tức bất kỳ bình luận, thảo luận nào vi phạm chuẩn mực văn hóa nêu trên mà không cần báo trước.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 5 */}
              <article
                id="dieu-5"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">
                    Điều 5
                  </span>
                  <span className="text-xs text-outline font-medium">Dana Tour & Du lịch di sản</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Dịch vụ Tour Trải nghiệm Văn hóa (Dana Tour)
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>5.1. Đăng ký & Xác nhận dịch vụ:</strong> Sau khi gửi yêu cầu đặt tour trên nền tảng, tư vấn viên của Dana Tour sẽ liên hệ xác nhận trong vòng 24 giờ. Lịch trình chính thức chỉ có hiệu lực khi khách hàng hoàn tất việc thanh toán đặt cọc theo tỷ lệ quy định cho từng tour.
                  </p>
                  <p>
                    <strong>5.2. Quy tắc ứng xử khi tham quan thực địa:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                    <li><strong>Trang phục:</strong> Mặc trang phục lịch sự, kín đáo (áo có tay, quần hoặc váy dài quá đầu gối) khi vào khu vực tế tự và lòng tháp Kalan. Khuyến khích du khách trải nghiệm mặc trang phục truyền thống Chăm theo hướng dẫn của người địa phương;</li>
                    <li><strong>Bảo vệ di tích:</strong> Tuyệt đối không ngồi, đứng, trèo lên bệ thờ Yoni - Linga; không sờ nắn các bức phù điêu đá cổ và gạch tháp xốp ngàn năm; không viết, vẽ hoặc để lại rác thải trong khuôn viên di tích;</li>
                    <li><strong>Nghi thức tôn giáo:</strong> Tuân thủ chỉ dẫn của người trông coi tháp (Pamuơng) và hướng dẫn viên bản địa khi có các nghi thức cúng lễ đang diễn ra.</li>
                  </ul>
                  <p>
                    <strong>5.3. Chính sách hủy tour và hoàn tiền:</strong>
                  </p>
                  <div className="overflow-x-auto my-3">
                    <table className="w-full text-xs text-left border border-outline-variant/40 rounded-xl overflow-hidden">
                      <thead className="bg-surface-container text-on-surface font-semibold">
                        <tr>
                          <th className="p-2.5">Thời gian thông báo hủy</th>
                          <th className="p-2.5">Phí hủy áp dụng</th>
                          <th className="p-2.5">Mức hoàn trả</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/30">
                        <tr>
                          <td className="p-2.5">Trước ngày khởi hành ≥ 7 ngày</td>
                          <td className="p-2.5">0% (Miễn phí hủy)</td>
                          <td className="p-2.5 text-emerald-700 font-semibold">Hoàn 100% tiền cọc</td>
                        </tr>
                        <tr>
                          <td className="p-2.5">Từ 3 đến 6 ngày trước khởi hành</td>
                          <td className="p-2.5">30% giá trị tour</td>
                          <td className="p-2.5">Hoàn 70% số tiền đã đóng</td>
                        </tr>
                        <tr>
                          <td className="p-2.5">Từ 1 đến 2 ngày trước khởi hành</td>
                          <td className="p-2.5">50% giá trị tour</td>
                          <td className="p-2.5">Hoàn 50% số tiền đã đóng</td>
                        </tr>
                        <tr>
                          <td className="p-2.5">Trong vòng 24 giờ hoặc vắng mặt</td>
                          <td className="p-2.5">100% giá trị tour</td>
                          <td className="p-2.5 text-error font-medium">Không hoàn lại</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p>
                    <strong>5.4. Trường hợp thời tiết bất lợi hoặc ngày kiêng cữ:</strong> Nếu đền tháp tạm đóng cửa do nghi lễ nội bộ của cộng đồng Chăm hoặc điều kiện thời tiết khắc nghiệt (mưa lũ, gió bão cát lớn), Dana Community sẽ linh hoạt điều chỉnh lịch trình thay thế phù hợp hoặc hỗ trợ dời ngày khởi hành hoàn toàn miễn phí.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 6 */}
              <article
                id="dieu-6"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">
                    Điều 6
                  </span>
                  <span className="text-xs text-outline font-medium">Thủ công làng nghề</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Tác phẩm Thủ công Mỹ nghệ & Nghệ nhân Làng nghề
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>6.1. Bản chất độc bản của sản phẩm thủ công:</strong> Gốm Bàu Trúc là di sản văn hóa phi vật thể của nhân loại được UNESCO ghi danh, được chế tác hoàn toàn thủ công bằng kỹ thuật "tay quay, mông xoay" và nung lộ thiên bằng củi rơm, trấu. Do đó, mỗi sản phẩm sẽ có sắc màu hỏa biến (vệt ám khói, loang đỏ vàng nâu) tự nhiên và sai số kích thước nhỏ (1–3%). Khách hàng ghi nhận đây là giá trị nghệ thuật nguyên bản chứ không phải lỗi sản xuất.
                  </p>
                  <p>
                    <strong>6.2. Thổ cẩm dệt tay Mỹ Nghiệp:</strong> Từng tấm vải được dệt trên khung cửi truyền thống với các loại sợi chỉ mộc, hoa văn mang triết lý nhân sinh Chăm. Sắc độ màu sắc hiển thị trên ảnh chụp có thể chênh lệch nhẹ (khoảng 5%) so với thực tế do ánh sáng màn hình.
                  </p>
                  <p>
                    <strong>6.3. Chính sách giao nhận & Bảo hiểm gãy vỡ:</strong> Sản phẩm gốm được đóng gói chuyên dụng chống sốc. Khi nhận hàng, khách hàng có quyền đồng kiểm tra ngoại quan cùng nhân viên chuyển phát. Nếu phát hiện vỡ mẻ do vận chuyển, khách hàng vui lòng chụp ảnh/quay video và từ chối nhận hàng để Dana Community tiến hành gửi sản phẩm thay thế tương đương hoặc hoàn tiền 100%.
                  </p>
                  <p>
                    <strong>6.4. Trách nhiệm xã hội:</strong> Doanh thu từ việc tiêu thụ tác phẩm được trích một phần để tái đầu tư vào quỹ khuyến nghề và hỗ trợ trực tiếp các nghệ nhân cao tuổi tại làng gốm Bàu Trúc và làng dệt Mỹ Nghiệp.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 7 */}
              <article
                id="dieu-7"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary/10 text-tertiary font-bold text-xs">
                    Điều 7
                  </span>
                  <span className="text-xs text-outline font-medium">Trách nhiệm quản trị</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Quyền & Trách nhiệm của Ban Quản trị Dana Community
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>7.1. Đảm bảo tính khả dụng của nền tảng:</strong> Chúng tôi nỗ lực duy trì hệ thống hoạt động ổn định 24/7. Tuy nhiên, các đợt nâng cấp kỹ thuật, bảo trì cơ sở dữ liệu định kỳ sẽ được thông báo trước trên trang chủ hoặc gửi qua email tới người dùng.
                  </p>
                  <p>
                    <strong>7.2. Chuẩn xác trong tư liệu học thuật:</strong> Các bài viết lịch sử, văn hóa đều dựa trên các công trình nghiên cứu đã được công bố của các học giả uy tín. Tuy nhiên, khảo cổ học và văn khắc Champa luôn có những cách tiếp cận khoa học đa chiều; Dana Community hoan nghênh những góp ý trao đổi mang tính xây dựng từ cộng đồng học thuật.
                  </p>
                  <p>
                    <strong>7.3. Hỗ trợ khách hàng:</strong> Chúng tôi có trách nhiệm tiếp nhận và xử lý các khiếu nại liên quan đến tài khoản, đặt tour và đơn hàng trong thời gian sớm nhất, tối đa không quá 03 ngày làm việc kể từ thời điểm nhận thông tin.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 8 */}
              <article
                id="dieu-8"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary/10 text-tertiary font-bold text-xs">
                    Điều 8
                  </span>
                  <span className="text-xs text-outline font-medium">Miễn trừ trách nhiệm</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Giới hạn Trách nhiệm & Bất khả kháng
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>8.1. Sự kiện bất khả kháng (Force Majeure):</strong> Dana Community được miễn trừ hoàn toàn khỏi trách nhiệm pháp lý đối với bất kỳ sự gián đoạn dịch vụ, trễ hẹn hoặc thiệt hại phát sinh do các sự kiện nằm ngoài tầm kiểm soát hợp lý, bao gồm: thiên tai bão lũ, sạt lở đồi cát, chiến tranh, dịch bệnh, sự cố gián đoạn cáp quang biển diện rộng, hoặc quyết định phong tỏa cách ly của cơ quan nhà nước có thẩm quyền.
                  </p>
                  <p>
                    <strong>8.2. Liên kết ngoài (Third-Party Links):</strong> Nền tảng có thể chứa đường dẫn liên kết đến các ấn phẩm, video tài liệu hoặc thư viện độc lập của bên thứ ba. Dana Community không chịu trách nhiệm về nội dung, tính an toàn hay chính sách quyền riêng tư của các trang web ngoài này.
                  </p>
                  <p>
                    <strong>8.3. Thiệt hại gián tiếp:</strong> Trong mọi trường hợp, Dana Community không chịu trách nhiệm đối với các thiệt hại gián tiếp, thiệt hại ngẫu nhiên, tổn thất cơ hội kinh doanh hoặc giảm sút lợi nhuận phát sinh từ việc sử dụng hay không thể sử dụng nền tảng của người dùng.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 9 */}
              <article
                id="dieu-9"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-outline/20 text-on-surface font-bold text-xs">
                    Điều 9
                  </span>
                  <span className="text-xs text-outline font-medium">Cập nhật quy chế</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Sửa đổi, Bổ sung & Chấm dứt Thỏa thuận
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>9.1. Quyền sửa đổi điều khoản:</strong> Dana Community có quyền cập nhật, chỉnh sửa nội dung bản Điều khoản này bất kỳ lúc nào để phản ánh đúng thực tế hoạt động và những thay đổi trong quy định pháp luật.
                  </p>
                  <p>
                    <strong>9.2. Thông báo thay đổi:</strong> Các thay đổi quan trọng sẽ được thông báo rõ trên trang chủ ít nhất 07 ngày trước khi chính thức áp dụng. Việc bạn tiếp tục sử dụng nền tảng sau khi điều khoản sửa đổi có hiệu lực đồng nghĩa với việc bạn chấp thuận hoàn toàn các nội dung mới đó.
                  </p>
                  <p>
                    <strong>9.3. Chấm dứt thỏa thuận:</strong> Bạn có thể chấm dứt thỏa thuận này bất kỳ lúc nào bằng cách ngừng truy cập nền tảng và yêu cầu xóa tài khoản cá nhân.
                  </p>
                </div>
              </article>

              {/* ĐIỀU 10 */}
              <article
                id="dieu-10"
                className="p-6 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-xs">
                    Điều 10
                  </span>
                  <span className="text-xs text-outline font-medium">Tranh chấp & Tài phán</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-4">
                  Luật Điều chỉnh & Giải quyết Tranh chấp
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    <strong>10.1. Pháp luật áp dụng:</strong> Các điều khoản và điều kiện này được điều chỉnh và giải thích hoàn toàn theo quy định của pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.
                  </p>
                  <p>
                    <strong>10.2. Hòa giải cộng đồng văn hóa:</strong> Mọi bất đồng hoặc khiếu nại phát sinh trong quá trình trải nghiệm dịch vụ trước hết phải được giải quyết thông qua thương lượng, đối thoại chân thành và hòa giải trên tinh thần tôn trọng lẫn nhau giữa ban quản trị, người dùng và đại diện nghệ nhân địa phương.
                  </p>
                  <p>
                    <strong>10.3. Cơ quan tài phán:</strong> Trong trường hợp hòa giải không thành sau 30 ngày kể từ ngày một bên phát sinh tranh chấp bằng văn bản, vụ việc sẽ được đưa ra giải quyết tại Tòa án nhân dân có thẩm quyền tại Việt Nam theo luật định.
                  </p>
                </div>
              </article>

              {/* PHỤ LỤC LIÊN HỆ PHÁP LÝ */}
              <div className="p-6 sm:p-8 rounded-2xl bg-surface-container border border-outline-variant/40 shadow-xs">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-on-surface">
                      Thông Tin Ban Quản Trị & Tiếp Nhận Pháp Lý
                    </h4>
                    <p className="text-xs text-on-surface-variant">
                      Dự án Bảo tồn Di sản Sống Panduranga — Dana Community
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-surface-container-high text-xs text-on-surface-variant">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-on-surface font-semibold mb-0.5">Địa bàn hoạt động:</strong>
                      <span>Chất Thường, Phước Hậu, Ninh Phước / Khánh Hòa</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-on-surface font-semibold mb-0.5">Email Pháp lý & Học thuật:</strong>
                      <a href="mailto:admin@danacommunity.vn" className="text-primary hover:underline font-medium">
                        admin@danacommunity.vn
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-on-surface font-semibold mb-0.5">Hotline Hỗ trợ Di sản:</strong>
                      <a href="tel:0976029004" className="text-on-surface font-medium hover:text-primary">
                        0976 029 004
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-container-high/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-outline">
                  <span>© 2026 Dana Community. Bảo lưu mọi quyền di sản cộng đồng.</span>
                  <div className="flex items-center gap-4">
                    <Link to="/" className="hover:text-primary transition-colors">
                      Về trang chủ
                    </Link>
                    <span>•</span>
                    <Link to="/tour" className="hover:text-primary transition-colors">
                      Hành trình Dana Tour
                    </Link>
                    <span>•</span>
                    <Link to="/so-hoa-di-san" className="hover:text-primary transition-colors">
                      Kho tư liệu số
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer chung */}
      <Footer />

      {/* Điều hướng mobile đáy */}
      <BottomNav />

      {/* Thanh phát audio văn hóa toàn cục */}
      <AudioPlayerBar />
    </div>
  );
}
