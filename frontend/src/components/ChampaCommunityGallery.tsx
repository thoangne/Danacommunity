import { useState, useEffect, useMemo } from "react";
import { Maximize2, X, MapPin, Camera } from "lucide-react";
import { getGalleryPhotos } from "../services/heritageService";
import type { GalleryPhoto } from "../types/content";
import SafeImage from "./ui/SafeImage";

export default function ChampaCommunityGallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    let isMounted = true;
    getGalleryPhotos({ placement: "community_marquee" }).then((data) => {
      if (isMounted) setPhotos(data);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const { row1, row2, row3 } = useMemo(() => {
    const r1 = photos.filter((p) => (p.rowGroup || 1) === 1);
    const r2 = photos.filter((p) => p.rowGroup === 2);
    const r3 = photos.filter((p) => p.rowGroup === 3);
    return {
      row1: r1.length > 0 ? [...r1, ...r1] : [],
      row2: r2.length > 0 ? [...r2, ...r2] : [],
      row3: r3.length > 0 ? [...r3, ...r3] : [],
    };
  }, [photos]);

  if (photos.length === 0) {
    return null;
  }

  const renderPhotoCard = (item: GalleryPhoto, index: number) => (
    <div
      key={`${item.id}-${index}`}
      onClick={() => setSelectedPhoto(item)}
      className="group relative h-40 sm:h-48 lg:h-56 shrink-0 rounded-2xl overflow-hidden bg-stone-900 border border-surface-container-high/70 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer select-none"
    >
      <SafeImage
        src={item.imageUrl}
        alt={item.title}
        fallbackVariant="dark"
        fallbackLabel={item.title}
        className="h-full w-auto min-w-[220px] max-w-[340px] sm:max-w-[420px] object-contain sm:object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3 sm:p-4 text-white z-10">
        <div className="flex items-center justify-between">
          <span className="px-2 py-0.5 rounded-full bg-primary/90 text-white text-[10px] font-bold uppercase tracking-wider">
            {item.category}
          </span>
          <div className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white/90">
            <Maximize2 className="h-3.5 w-3.5" />
          </div>
        </div>

        <div>
          <h4 className="text-xs sm:text-sm font-bold font-serif line-clamp-1 leading-snug text-white">
            {item.title}
          </h4>
          {item.location && (
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-white/80 mt-1">
              <MapPin className="h-3 w-3 text-amber-400 shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative w-full py-8 sm:py-12 lg:py-16 bg-surface overflow-hidden hover-pause-marquee">
      <div className="relative w-full flex flex-col gap-3 sm:gap-4 lg:gap-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 lg:w-44 bg-gradient-to-r from-surface to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 lg:w-44 bg-gradient-to-l from-surface to-transparent z-20" />

        {row1.length > 0 && (
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-row-1 gap-3 sm:gap-4 lg:gap-5">
              {row1.map((item, idx) => renderPhotoCard(item, idx))}
            </div>
          </div>
        )}

        {row2.length > 0 && (
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-row-2 gap-3 sm:gap-4 lg:gap-5 -ml-16 sm:-ml-24">
              {row2.map((item, idx) => renderPhotoCard(item, idx))}
            </div>
          </div>
        )}

        {row3.length > 0 && (
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-row-3 gap-3 sm:gap-4 lg:gap-5 -ml-32 sm:-ml-48">
              {row3.map((item, idx) => renderPhotoCard(item, idx))}
            </div>
          </div>
        )}
      </div>

      <div className="text-center mt-6 text-xs text-on-surface-variant/70 font-medium">
        <span>Rê chuột vào hình ảnh để dừng chuyển động và xem chú thích</span>
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200 select-none"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="flex items-center justify-between text-white w-full max-w-6xl mx-auto z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/10 text-white font-label-sm text-xs font-bold uppercase tracking-wider">
                {selectedPhoto.category}
              </span>
              <span className="text-white/80 text-xs sm:text-sm font-serif">
                {selectedPhoto.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.title}
              fallbackVariant="dark"
              className="max-h-[80vh] max-w-[90vw] min-h-[260px] min-w-[320px] object-contain rounded-2xl shadow-2xl"
            />
          </div>

          <div
            className="flex items-center justify-between text-white/80 w-full max-w-6xl mx-auto z-10 text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              <span>{selectedPhoto.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Camera className="h-3.5 w-3.5 text-amber-400" />
              <span>{selectedPhoto.author}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
