import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Landmark,
  BookOpen,
  Maximize2,
  X,
  ArrowRight,
  ShieldCheck,
  Compass,
  Award,
  Phone,
  Clock,
  CheckCircle2,
  Calendar,
  Users,
  ChevronRight,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getPublicSettings, getTours, getTourStations } from "../services/heritageService";
import type { TourGuideStation } from "../types/content";
import type { Tour } from "../types/heritage";
import SafeImage from "./ui/SafeImage";

interface HousePhoto {
  id: string;
  title: string;
  viewLabel: string;
  image: string | null;
  caption: string;
  detail: string;
}

interface AncientCitation {
  source: string;
  chamText: string;
  translation: string;
  meaning: string;
  badge: string;
}

interface ProminentFigure {
  group: string;
  names: string;
  desc: string;
}

export default function DanaTourSection() {
  const [housePhotos, setHousePhotos] = useState<HousePhoto[]>([]);
  const [ancientCitations, setAncientCitations] = useState<AncientCitation[]>([]);
  const [prominentFigures, setProminentFigures] = useState<ProminentFigure[]>([]);
  const [stations, setStations] = useState<TourGuideStation[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<"heritage" | "itinerary" | "packages">("heritage");

  useEffect(() => {
    let isMounted = true;
    Promise.all([getPublicSettings(), getTourStations(), getTours()]).then(
      ([settings, sts, toursData]) => {
        if (!isMounted) return;
        if (settings) {
          if (Array.isArray(settings.about_dana_photos)) {
            setHousePhotos(settings.about_dana_photos as HousePhoto[]);
          }
          if (Array.isArray(settings.about_dana_ancient_citations)) {
            setAncientCitations(settings.about_dana_ancient_citations as AncientCitation[]);
          }
          if (Array.isArray(settings.about_dana_prominent_figures)) {
            setProminentFigures(settings.about_dana_prominent_figures as ProminentFigure[]);
          }
        }
        setStations(sts);
        setTours(toursData);
      }
    );
    return () => {
      isMounted = false;
    };
  }, []);

  const activePhoto = housePhotos[selectedPhotoIndex] ?? housePhotos[0] ?? null;
  const featuredTour = tours[0] ?? null;

  const scrollToSubSection = (id: string, tab: "heritage" | "itinerary" | "packages") => {
    setActiveSubTab(tab);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="dana-tour"
      className="w-full bg-surface py-space-xl scroll-mt-20 relative"
      aria-label="Dana Tour và Không Gian Nhà Cổ Palei Baoh Dana"
    >
      {/* Neo phụ tương thích các liên kết cũ */}
      <span id="ve-dana" className="sr-only" />
      <span id="hanh-trinh" className="sr-only" />

      <div className="max-w-7xl mx-auto px-margin-mobile xl:px-margin">
        {/* ========================================================
            1. TIÊU ĐỀ SECTION CHÍNH & THANH ĐIỀU HƯỚNG TẦNG CON (PC & SP)
        ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-wider mb-space-xs">
              <Compass className="w-3.5 h-3.5 text-primary" />
              <span>Sản Phẩm Cốt Lõi • Dana Community Tourism</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl xl:text-5xl text-on-surface font-semibold leading-tight mt-1">
              Dana Tour: Hành Trình Di Sản Khởi Phát Từ Nhà Cổ Palei Dana
            </h2>

            <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant mt-space-xs leading-relaxed">
              Mô hình du lịch cộng đồng độc bản lấy <strong className="text-on-surface font-semibold">Nhà cổ Chăm làng Chất Thường (xóm Cà-na)</strong> làm trái tim đón tiếp, kết nối mạch sống ngàn năm từ kỳ tích trị thủy đập Nha Trinh, quần thể tháp cổ Po Klaong Garay, Po Ramê đến các làng nghề di sản nhân loại Bàu Trúc & Mỹ Nghiệp.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/tour"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white font-bold text-xs shrink-0 shadow-xs hover:bg-primary/90 transition-all cursor-pointer"
            >
              <span>Xem trang Dana Tour độc lập</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Thanh chuyển đổi nhanh 3 chương nội dung - Tối ưu cho cả SP và PC */}
        <div className="sticky top-14 sm:top-16 xl:top-20 z-30 bg-surface/95 backdrop-blur-md py-2.5 mb-space-lg border-b border-outline-variant/30 overflow-x-auto no-scrollbar flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSubSection("coi-nguon-nha-co", "heritage")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === "heritage"
                ? "bg-primary text-white shadow-xs"
                : "bg-surface-container-high text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. Cội Nguồn & Nhà Cổ Baoh Dana</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSubSection("lo-trinh-8-diem", "itinerary")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === "itinerary"
                ? "bg-primary text-white shadow-xs"
                : "bg-surface-container-high text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>2. Lộ Trình 8 Điểm Chạm</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSubSection("goi-trai-nghiem", "packages")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === "packages"
                ? "bg-primary text-white shadow-xs"
                : "bg-surface-container-high text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>3. Gói Trải Nghiệm & Đặt Tour</span>
          </button>
        </div>

        {/* ========================================================
            CHƯƠNG I: CỘI NGUỒN PALEI DANA & KHÔNG GIAN NHÀ CỔ
        ======================================================== */}
        <div id="coi-nguon-nha-co" className="scroll-mt-28 xl:scroll-mt-36 space-y-space-lg mb-space-xl">
          {/* 1.1 Ý nghĩa Tên gọi Dana & 3 Cổ thư Champa */}
          <div className="p-space-md sm:p-space-lg xl:p-space-xl rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs">
            <div className="max-w-4xl mb-space-md">
              <span className="font-label-md text-xs uppercase tracking-widest text-secondary font-bold block mb-1">
                Ký Ức Cổ Thư • Vùng Đất Panduranga
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
                Dana — Tên một loài cây hóa thành danh xưng làng cổ
              </h3>
              <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant mt-2 leading-relaxed">
                <strong className="text-primary font-serif font-bold">Dana</strong> – tên một loài cây (cây Cà-na) được người Chăm xưa đặt tên cho ngôi làng mình sinh sống, tiếng Việt gọi là <strong className="text-on-surface font-semibold">thôn Chất Thường</strong>, hay dân dã là <strong className="text-on-surface font-semibold">xóm Cà-na</strong>. Cho đến nay, không ai nhớ rõ Palei Dana được hình thành từ khi nào, nhưng danh xưng ấy đã được khắc ghi trang trọng qua nhiều bản văn Chăm cổ:
              </p>
            </div>

            {/* 3 Thẻ Cổ thư: Responsive 1 cột trên SP, 3 cột trên PC */}
            {ancientCitations.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-space-md">
              {ancientCitations.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40 flex flex-col justify-between hover:shadow-sm transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant font-semibold">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="font-serif text-sm sm:text-base font-bold text-on-surface mb-1.5">
                      {item.source}
                    </h4>

                    <div className="p-2.5 rounded-xl bg-surface-container border-l-3 border-primary my-1.5">
                      <p className="font-mono text-xs text-primary font-bold italic">
                        “{item.chamText}”
                      </p>
                      <p className="font-serif text-[11px] sm:text-xs text-on-surface mt-1 font-semibold">
                        → {item.translation}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-on-surface-variant leading-relaxed mt-2 pt-2 border-t border-outline-variant/30">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>
            )}

            {/* 1.2 Đất Gah Praong & Cái nôi trí thức Chăm */}
            <div className="pt-space-md border-t border-outline-variant/30 grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
                  <Landmark className="w-3.5 h-3.5 text-primary" />
                  <span>Cánh đồng phì nhiêu Gah Praong & Đập cổ Nha Trinh</span>
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Palei Dana gắn liền với con <strong className="text-on-surface font-semibold">đập Nha Trinh (Banak Pasa - Bara Caklaing)</strong> huyền thoại thời vua Po Klaong Garay (thế kỷ XIII - XIV). Được gọi là <strong className="text-primary font-semibold">“gah praong” (vùng lớn)</strong> với đất đai màu mỡ đôi bờ sông Dinh, Dana là ngôi làng trù phú, nơi tụ hội những dòng tộc lớn và là cái nôi nuôi dưỡng nhiều nhân sĩ, trí thức Chăm danh tiếng.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap gap-1.5">
                {prominentFigures.map((fig, i) => (
                  <div
                    key={i}
                    className="p-2 sm:p-2.5 rounded-xl bg-surface-container-high border border-outline-variant/30 text-left w-full"
                  >
                    <div className="font-serif text-xs font-bold text-primary flex items-center gap-1">
                      <Award className="w-3 h-3 text-secondary shrink-0" />
                      <span>{fig.group}</span>
                    </div>
                    <div className="font-semibold text-xs text-on-surface mt-0.5">{fig.names}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1.3 KHÔNG GIAN NHÀ CỔ CHĂM - BAOH DANA (3 GÓC ẢNH THỰC TẾ) */}
          {activePhoto && (
          <div className="p-space-md sm:p-space-lg xl:p-space-xl rounded-3xl bg-surface-container-low border border-outline-variant/40 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-md">
              <div>
                <span className="font-label-md text-xs uppercase tracking-widest text-primary font-bold block mb-1">
                  Trái Tim Đón Tiếp Của Dana Tour
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
                  Kiến trúc Nhà Cổ Chăm – Pháp hơn trăm năm tuổi
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
                  Ngôi nhà mộc nguyên bản tọa lạc tại làng Chất Thường, nơi du khách dừng chân thưởng trà, lắng nghe chuyện làng và trải nghiệm nhịp sống mẫu hệ.
                </p>
              </div>

              {/* Bộ chọn góc nhìn nhanh trên SP & PC */}
              <div className="flex items-center gap-1.5 bg-surface-container-highest p-1 rounded-xl self-start md:self-auto border border-outline-variant/40">
                {housePhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(index)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedPhotoIndex === index
                        ? "bg-primary text-white shadow-xs"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {photo.viewLabel.replace("Nhà cổ • ", "")}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Photo Spotlight Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/40 shadow-xs">
              {/* Cột trái: Ảnh chính sắc nét (7 cols trên PC, full width trên SP) */}
              <div className="lg:col-span-7 relative group min-h-[280px] sm:min-h-[380px] xl:min-h-[440px] overflow-hidden bg-black/10">
                <SafeImage
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  fallbackIcon="landmark"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Badge góc ảnh */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-primary text-white shadow-md">
                    Nhà Cổ Baoh Dana • {activePhoto.viewLabel.replace("Nhà cổ • ", "")}
                  </span>
                </div>

                {/* Nút phóng to Lightbox */}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all shadow-md cursor-pointer"
                  title="Phóng to ảnh toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Chú thích trên ảnh */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                  <h4 className="font-serif text-base sm:text-xl xl:text-2xl font-bold mb-1">
                    {activePhoto.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/90 line-clamp-2">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>

              {/* Cột phải: 3 thumbnails chọn góc & ghi chú cấu trúc (5 cols) */}
              <div className="lg:col-span-5 p-space-md sm:p-space-lg flex flex-col justify-between">
                <div>
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-secondary block mb-1">
                    Khảo Cứu Kiến Trúc Mộc Điền Dã
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-on-surface mb-2">
                    {activePhoto.title}
                  </h4>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-space-sm">
                    {activePhoto.detail}
                  </p>

                  <div className="text-xs font-bold text-on-surface mb-2">
                    Chọn góc ảnh để khám phá chi tiết:
                  </div>

                  {/* 3 Thumbs Grid */}
                  <div className="grid grid-cols-3 gap-2">
                    {housePhotos.map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setSelectedPhotoIndex(idx)}
                        className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all cursor-pointer ${
                          selectedPhotoIndex === idx
                            ? "border-primary scale-95 shadow-md"
                            : "border-transparent opacity-70 hover:opacity-100 hover:border-outline-variant"
                        }`}
                      >
                        <SafeImage
                          src={photo.image}
                          alt={photo.title}
                          fallbackVariant="compact"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/25" />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white text-center truncate px-0.5">
                          {photo.viewLabel.replace("Nhà cổ • ", "")}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quy tắc đón tiếp & vị trí */}
                <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Nếp sống mẫu hệ tôn nghiêm</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSubSection("goi-trai-nghiem", "packages")}
                    className="inline-flex items-center gap-1 font-bold text-primary hover:underline cursor-pointer"
                  >
                    <span>Đặt lịch ghé thăm</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>

        {/* ========================================================
            CHƯƠNG II: LỘ TRÌNH 8 ĐIỂM CHẠM DI SẢN PANDURANGA
        ======================================================== */}
        <div id="lo-trinh-8-diem" className="scroll-mt-28 xl:scroll-mt-36 mb-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-md">
            <div>
              <span className="font-label-md text-xs uppercase tracking-widest text-primary font-bold block mb-1">
                Tuyến Hành Trình Kết Nối Vệ Tinh
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
                8 Điểm Chạm Tinh Hoa Lấy Baoh Dana Làm Tâm
              </h3>
              <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
                Tuyến tour được thiết kế khoa học trong bán kính 15km quanh làng Chất Thường: xuất phát từ Nhà cổ Baoh Dana, khám phá đền tháp, đập thủy lợi ngàn năm, làng nghề UNESCO và trở về quây quần bên mâm cơm làng.
              </p>
            </div>

            <Link
              to="/tour"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline self-start md:self-auto cursor-pointer"
            >
              <span>Xem chi tiết lịch trình theo giờ</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid 8 trạm: 2 cột trên SP, 4 cột trên PC */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {stations.map((station) => (
              <div
                key={station.id}
                className={`p-3 sm:p-4 rounded-2xl border transition-all flex flex-col justify-between group ${
                  station.id === "palei-baoh-dana"
                    ? "bg-primary/5 border-primary/40 shadow-xs"
                    : "bg-surface-container-lowest border-outline-variant/30 hover:border-primary/30 hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 mb-2.5">
                    <SafeImage
                      src={station.image}
                      alt={station.title}
                      fallbackIcon="landmark"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${station.badgeClass}`}
                    >
                      Trạm 0{station.order}
                    </span>
                    <span className="absolute bottom-1.5 left-2 right-2 text-[10px] text-white font-medium truncate">
                      {station.ancientName}
                    </span>
                  </div>

                  <h4 className="font-serif text-xs sm:text-sm font-bold text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                    {station.title}
                  </h4>

                  <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-1 leading-snug">
                    {station.tagline}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-outline-variant/20 flex items-center justify-between text-[10px] text-on-surface-variant">
                  <span className="truncate max-w-[120px]">{station.distance}</span>
                  <Link
                    to="/tour"
                    className="text-primary font-bold hover:underline shrink-0"
                  >
                    Chi tiết →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================
            CHƯƠNG III: GÓI TRẢI NGHIỆM & ĐẶT TOUR (100% TỪ DATABASE)
        ======================================================== */}
        <div id="goi-trai-nghiem" className="scroll-mt-28 xl:scroll-mt-36 mb-space-xl">
          <div className="max-w-3xl mb-space-md">
            <span className="font-label-md text-xs uppercase tracking-widest text-primary font-bold block mb-1">
              Trải Nghiệm Văn Hoá Chăm Trong Ngày
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
              {featuredTour?.title || "Gói Trải Nghiệm Di Sản Tại Baoh Dana"}
            </h3>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
              {featuredTour?.description ||
                "Mỗi chuyến đi là một sự gắn kết chân thành giữa du khách và cộng đồng người Chăm bản địa."}
            </p>
          </div>

          {!featuredTour ? (
            <div className="p-8 rounded-3xl bg-surface-container-lowest border border-outline-variant/40 text-center">
              <p className="font-serif text-base font-semibold text-on-surface">
                Gói trải nghiệm đang được cập nhật từ cơ sở dữ liệu.
              </p>
            </div>
          ) : (
            <div className="rounded-3xl bg-surface-container-lowest border border-primary/40 shadow-lg overflow-hidden">
              {/* Top Hero Banner + Meta */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 p-4 sm:p-5 bg-surface-container-low/80 border-b lg:border-b-0 lg:border-r border-outline-variant/30 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                        {featuredTour.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondary">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{featuredTour.duration}</span>
                      </span>
                    </div>

                    {/* Hiển thị trọn vẹn các ảnh poster tour từ DB không bị cắt chữ */}
                    {(featuredTour.gallery && featuredTour.gallery.length >= 2
                      ? featuredTour.gallery.slice(0, 2)
                      : [{ url: featuredTour.image, caption: featuredTour.title }]
                    ).map((media, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl overflow-hidden border border-outline-variant/40 bg-surface-container-lowest shadow-sm group"
                      >
                        <SafeImage
                          src={media.url}
                          alt={media.caption || featuredTour.title}
                          fallbackIcon="landmark"
                          className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-on-surface">
                      <Users className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Nhận khách đoàn: 8 – 15 người • Gia đình: 4 người</span>
                    </div>
                    <p className="text-on-surface-variant leading-relaxed">
                      {featuredTour.location}
                    </p>
                  </div>
                </div>

                {/* 5 Trải nghiệm trong ngày */}
                <div className="lg:col-span-7 p-space-md sm:p-space-lg xl:p-space-xl flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredTour.chips.map((chip) => (
                        <span
                          key={chip.label}
                          className={`px-2.5 py-1 rounded-full text-[11px] ${chip.className || "bg-surface-container text-on-surface-variant font-medium"}`}
                        >
                          {chip.label}
                        </span>
                      ))}
                    </div>

                    {featuredTour.timeline && featuredTour.timeline.length > 0 && (
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5 mb-3">
                          <Clock className="w-3.5 h-3.5" />
                          <span>5 Trải Nghiệm Văn Hoá Chăm Trong Ngày</span>
                        </span>
                        <div className="space-y-2.5">
                          {featuredTour.timeline.map((step, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3"
                            >
                              <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <div>
                                <h4 className="font-serif text-sm font-bold text-on-surface">
                                  {step.title}
                                </h4>
                                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chủ đề đối thoại chuyên sâu về Giới, Nữ thần & Nữ quyền */}
                  {featuredTour.uniqueTouches && featuredTour.uniqueTouches.length > 0 && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-primary/10 via-surface-container-low to-secondary/10 border border-primary/25 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>Đối Thoại Chuyên Sâu Cùng Dana: Giới, Nữ Thần &amp; Nữ Quyền</span>
                      </div>
                      <div className="space-y-2.5">
                        {featuredTour.uniqueTouches.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="text-xs text-on-surface-variant leading-relaxed">
                            <span className="font-serif font-bold text-on-surface block mb-0.5">
                              {item.title}
                            </span>
                            <p>{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA & Thông tin liên hệ trực tiếp */}
                  <div className="pt-4 border-t border-outline-variant/30 flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <a
                        href="https://www.facebook.com/profile.php?id=100063464976505"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 font-semibold text-on-surface flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Fanpage: Dana</span>
                      </a>
                      <a
                        href="https://zalo.me/0976029004"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 font-semibold text-on-surface flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Zalo: 097 602 90 04</span>
                      </a>
                      <a
                        href="mailto:danatourism.vn@gmail.com"
                        className="px-3 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 font-semibold text-on-surface flex items-center justify-center gap-1.5 transition-colors truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">danatourism.vn@gmail.com</span>
                      </a>
                    </div>

                    <Link
                      to={`/tour/${featuredTour.slug}`}
                      className="w-full py-3 px-5 rounded-xl bg-primary text-white hover:bg-primary/90 text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Xem Chi Tiết &amp; Đăng Ký Tour Ngày 23/12/2026</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================
            4. TỔNG KẾT & CAM KẾT DU LỊCH CỘNG ĐỒNG
        ======================================================== */}
        <div className="rounded-3xl p-space-md sm:p-space-lg xl:p-space-xl bg-gradient-to-br from-primary/10 via-surface-container-low to-secondary/10 border border-primary/20 text-center max-w-4xl mx-auto shadow-xs">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Du Lịch Bản Địa Có Trách Nhiệm</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-on-surface font-semibold mb-2">
            Cánh Cửa Baoh Dana Luôn Rộng Mở Đón Chào Bạn
          </h3>

          <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto mb-space-md leading-relaxed">
            Chúng tôi mời bạn bước qua hàng rào dâm bụt, tháo giày bước lên hàng hiên mộc kê đá, uống ngụm trà thảo mộc ngọt lành và cùng người dân bản địa gìn giữ những giá trị văn hóa vô giá của tiền nhân.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/tour"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm shadow-md hover:bg-primary/90 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Xem Lịch Đặt Chỗ Tour 23/12/2026</span>
            </Link>

            <a
              href="tel:0976029004"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-surface-container-highest hover:bg-surface-container text-on-surface font-bold text-xs sm:text-sm border border-outline-variant/40 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Gọi Trực Tiếp: 0976 029 004</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================
          5. LIGHTBOX MODAL XEM ẢNH NHÀ CỔ FULL-SCREEN (PC & SP)
      ======================================================== */}
      {isLightboxOpen && activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
            title="Đóng cửa sổ ảnh"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={activePhoto.image}
              alt={activePhoto.title}
              fallbackVariant="dark"
              className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 sm:mt-4 text-center text-white px-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-primary text-white inline-block mb-1">
                Nhà Cổ Baoh Dana • {activePhoto.viewLabel}
              </span>
              <h4 className="font-serif text-sm sm:text-lg font-bold">{activePhoto.title}</h4>
              <p className="text-[11px] sm:text-xs text-white/80 max-w-xl mx-auto mt-0.5">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
