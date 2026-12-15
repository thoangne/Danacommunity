import { useState, useMemo, useEffect, useCallback } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import { getArtisans, getCraftProducts } from "../services/heritageService";
import type { CraftProduct } from "../types/content";
import type { Artisan } from "../types/heritage";
import {
  ArtisansHeroSection,
  ArtisansVillageFilter,
  ArtisansListSection,
  ArtisanWorkshopsSection,
  ArtisansCTASection,
  ArtisanBookingModal,
  ArtisanStoryModal,
} from "../components/artisans";

const CRAFT_CONFIG = [
  { id: "all", label: "Tất cả nghệ nhân" },
  { id: "det", label: "Nghệ Nhân Dệt" },
  { id: "gom", label: "Nghệ Nhân Gốm" },
  { id: "dan-gian", label: "Nghệ nhân dân gian (Múa & nhạc cụ)" },
];

function resolveArtisanCategory(artisan: Artisan): string {
  if (artisan.categoryKey) return artisan.categoryKey;
  const villageLower = (artisan.village || "").toLowerCase();
  const titleLower = (artisan.title || "").toLowerCase();
  if (villageLower.includes("dệt") || titleLower.includes("thổ cẩm")) {
    return "det";
  }
  if (villageLower.includes("gốm") || titleLower.includes("gốm")) {
    return "gom";
  }
  return "dan-gian";
}

export default function ArtisansPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [artisansList, setArtisansList] = useState<Artisan[]>([]);
  const [productsList, setProductsList] = useState<CraftProduct[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    Promise.all([getArtisans(), getCraftProducts()])
      .then(([arts, prods]) => {
        if (!isMounted) return;
        setArtisansList(arts);
        setProductsList(prods);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // State Modal đặt hẹn ghé thăm xưởng / lớp học trải nghiệm
  const [bookingArtisan, setBookingArtisan] = useState<Artisan | null>(null);
  const [experienceType, setExperienceType] = useState<string>(
    "Tham quan & Trải nghiệm thực tế"
  );

  // Nguồn sự thật duy nhất (single source of truth) cho Modal đọc bài viết chân dung từ ?story=
  const storyParam = searchParams.get("story");
  const storyArtisan = useMemo(() => {
    if (!storyParam || artisansList.length === 0) return null;
    const matched = artisansList.find(
      (a) =>
        (a.slug && a.slug === storyParam) ||
        String(a.id) === storyParam
    );
    return matched && matched.storyContent ? matched : null;
  }, [storyParam, artisansList]);

  const handleOpenStory = useCallback(
    (artisan: Artisan) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set("story", artisan.slug || String(artisan.id));
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const handleCloseStory = useCallback(() => {
    setSearchParams(
      (prev) => {
        if (!prev.has("story")) return prev;
        const next = new URLSearchParams(prev);
        next.delete("story");
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  // Cuộn mượt tới đúng vị trí nghệ nhân khi URL có hash (#artisan-1) sau khi dữ liệu đã nạp
  useEffect(() => {
    if (!location.hash || artisansList.length === 0) return;
    const elementId = location.hash.replace("#", "");
    const elem = document.getElementById(elementId);
    if (elem) {
      const timer = setTimeout(() => {
        elem.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location.hash, artisansList.length]);

  // Dynamic craft tabs count derived from artisans data
  const craftTabs = useMemo(() => {
    return CRAFT_CONFIG.map((cfg) => ({
      ...cfg,
      count:
        cfg.id === "all"
          ? artisansList.length
          : artisansList.filter((a) => resolveArtisanCategory(a) === cfg.id).length,
    }));
  }, [artisansList]);

  // Filtered artisans based on active craft tab
  const filteredArtisans = useMemo(() => {
    if (selectedCategory === "all") return artisansList;
    return artisansList.filter((a) => resolveArtisanCategory(a) === selectedCategory);
  }, [selectedCategory, artisansList]);

  const handleOpenBooking = useCallback(
    (artisan: Artisan, type = "Tham quan & Trải nghiệm thực tế") => {
      setBookingArtisan(artisan);
      setExperienceType(type);
    },
    []
  );

  const handleCloseBooking = useCallback(() => {
    setBookingArtisan(null);
  }, []);

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      <Header
        onToggleAudio={() => setIsAudioPlaying(!isAudioPlaying)}
        isAudioPlaying={isAudioPlaying}
      />

      <main className="w-full pt-24 lg:pt-16 xl:pt-20 bg-surface flex-1">
        {/* 1. Hero: Ký ức trong đôi bàn tay */}
        <ArtisansHeroSection />

        {/* 2. Bộ lọc theo Lĩnh vực Nghệ thuật & Nghề truyền thống */}
        <ArtisansVillageFilter
          selectedVillage={selectedCategory}
          onSelectVillage={setSelectedCategory}
          tabs={craftTabs}
        />

        {/* 3. Danh sách Chân dung Nghệ nhân */}
        <ArtisansListSection
          artisans={filteredArtisans}
          products={productsList}
          isLoading={isLoading}
          onBook={handleOpenBooking}
          onReadStory={handleOpenStory}
        />

        {/* 4. Lớp học nghề & Trải nghiệm thực tế tại làng */}
        <ArtisanWorkshopsSection
          artisans={artisansList}
          onSelectWorkshop={handleOpenBooking}
        />

        {/* 5. CTA: Tour làng nghề trọn gói & Sản phẩm */}
        <ArtisansCTASection />
      </main>

      {/* Modal đọc bài viết chân dung nghệ nhân */}
      {storyArtisan && (
        <ArtisanStoryModal
          key={storyArtisan.id}
          artisan={storyArtisan}
          onClose={handleCloseStory}
          onBook={handleOpenBooking}
        />
      )}

      {/* Modal đặt hẹn ghé thăm xưởng / Trải nghiệm thực tế */}
      {bookingArtisan && (
        <ArtisanBookingModal
          key={`${bookingArtisan.id}-${experienceType}`}
          artisan={bookingArtisan}
          initialExperienceType={experienceType}
          onClose={handleCloseBooking}
        />
      )}

      <Footer />
      <BottomNav />
      <AudioPlayerBar />
    </div>
  );
}
