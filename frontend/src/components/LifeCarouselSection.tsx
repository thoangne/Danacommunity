import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MapPin, SunMedium } from "lucide-react";
import { getGalleryPhotos } from "../services/heritageService";
import type { GalleryPhoto } from "../types/content";
import SafeImage from "./ui/SafeImage";

export default function LifeCarouselSection() {
  const [slides, setSlides] = useState<GalleryPhoto[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    getGalleryPhotos({ placement: "life_carousel" }).then((data) => {
      if (isMounted) setSlides(data);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const prevSlide = () => {
    if (slides.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    if (slides.length === 0) return;
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isHovered || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 45) prevSlide();
    if (deltaX < -45) nextSlide();
    touchStartX.current = null;
  };

  return (
    <section className="w-full bg-gradient-to-b from-amber-50/60 via-orange-50/40 to-surface py-space-xl border-y border-amber-200/50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-margin-mobile xl:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-lg flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-300/60 text-amber-900 font-label-sm text-[11px] font-bold uppercase tracking-widest shadow-sm mb-3">
            <SunMedium className="h-3.5 w-3.5 text-amber-600 animate-spin-slow" />
            <span>GÓC BÌNH YÊN BÊN DÒNG THỜI GIAN</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold tracking-tight leading-snug">
            Nhịp Sống Đời Thường Làng Dana
          </h2>

          <p className="font-body-md text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
            Những khoảnh khắc chân thực, chan hòa ánh nắng và tình người nơi xóm Chăm hiền hòa.
          </p>
        </div>

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-3xl overflow-hidden bg-white/70 backdrop-blur-xl border border-amber-200/50 shadow-xl shadow-amber-900/5"
        >
          <div className="relative h-[360px] sm:h-[460px] md:h-[520px] w-full overflow-hidden">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 scale-100 pointer-events-auto z-10"
                      : "opacity-0 scale-105 pointer-events-none z-0"
                  }`}
                >
                  <SafeImage
                    src={slide.imageUrl}
                    alt={slide.title}
                    fallbackVariant="dark"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/20 to-transparent pointer-events-none" />

                  <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 right-6 sm:right-10 flex flex-col items-start gap-2 text-white">
                    <div className="flex flex-wrap items-center gap-2">
                      {slide.badge && (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md ${
                            slide.badgeClass || "bg-amber-500 text-white"
                          }`}
                        >
                          {slide.badge}
                        </span>
                      )}
                      {slide.location && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium border border-white/30">
                          <MapPin className="h-3 w-3 text-amber-300" />
                          <span>{slide.location}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight drop-shadow-sm mt-1">
                      {slide.title}
                    </h3>

                    {slide.description && (
                      <p className="font-body-md text-xs sm:text-sm text-stone-100 max-w-2xl leading-relaxed drop-shadow line-clamp-2">
                        {slide.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={prevSlide}
            type="button"
            aria-label="Hình trước"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-amber-950 backdrop-blur-md shadow-md border border-white/50 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={nextSlide}
            type="button"
            aria-label="Hình kế tiếp"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-amber-950 backdrop-blur-md shadow-md border border-white/50 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute top-5 right-5 z-20 flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
            {slides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                type="button"
                aria-label={`Chuyển tới ảnh ${dotIdx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  dotIdx === currentIndex
                    ? "w-6 h-2 bg-amber-400"
                    : "w-2 h-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
