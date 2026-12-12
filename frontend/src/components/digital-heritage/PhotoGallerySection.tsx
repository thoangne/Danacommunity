import { useState, useEffect, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { getGalleryPhotos } from "../../services/heritageService";
import type { GalleryPhoto } from "../../types/content";
import GalleryPhotoCard from "./GalleryPhotoCard";
import PhotoLightboxModal from "./PhotoLightboxModal";
import type { PhotoGallerySectionProps } from "./types";

const GALLERY_CATEGORY_LABELS: Record<string, string> = {
  all: "Tất cả kho ảnh",
  kalan: "Đền tháp Kalan",
  craft: "Làng nghề Gốm & Thổ cẩm",
  ritual: "Lễ hội Katê & Nghi thức",
  portrait: "Chân dung Panduranga",
};

export default function PhotoGallerySection({
  initialCategory = "all",
  onPhotoClick,
}: PhotoGallerySectionProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<string>(initialCategory);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    let isMounted = true;
    getGalleryPhotos({ placement: "culture_gallery" })
      .then((data) => {
        if (isMounted) setPhotos(data);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    photos.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    const keys = Array.from(new Set(["kalan", "craft", "ritual", "portrait", ...counts.keys()]));
    return [
      { id: "all", label: GALLERY_CATEGORY_LABELS.all, count: photos.length },
      ...keys.map((id) => ({
        id,
        label: GALLERY_CATEGORY_LABELS[id] || id,
        count: counts.get(id) || 0,
      })),
    ];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedGalleryCategory === "all") return photos;
    return photos.filter((p) => p.category === selectedGalleryCategory);
  }, [photos, selectedGalleryCategory]);

  const activePhotoIndex = useMemo(() => {
    if (!activePhoto) return -1;
    return filteredPhotos.findIndex((p) => p.id === activePhoto.id);
  }, [activePhoto, filteredPhotos]);

  const handleNextPhoto = () => {
    if (activePhotoIndex === -1 || filteredPhotos.length === 0) return;
    setActivePhoto(filteredPhotos[(activePhotoIndex + 1) % filteredPhotos.length]);
  };

  const handlePrevPhoto = () => {
    if (activePhotoIndex === -1 || filteredPhotos.length === 0) return;
    setActivePhoto(
      filteredPhotos[(activePhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length]
    );
  };

  const handleOpenPhoto = (photo: GalleryPhoto) => {
    setActivePhoto(photo);
    onPhotoClick?.(photo);
  };

  return (
    <div className="flex flex-col animate-in fade-in duration-200">
      <section className="w-full max-w-7xl mx-auto px-margin-mobile xl:px-margin py-space-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => {
              const isActive = selectedGalleryCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedGalleryCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all cursor-pointer shadow-sm ${
                    isActive
                      ? "bg-primary text-on-primary ring-2 ring-primary/20 shadow-md hover:-translate-y-0.5"
                      : "bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-outline-variant/30"
                  }`}
                  type="button"
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive
                        ? "bg-primary-container text-on-primary"
                        : "bg-surface-container-high text-on-surface-variant"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-secondary font-semibold">
            {filteredPhotos.length} BỨC ẢNH ĐIỀN DÃ ĐỘ NÉT CAO
          </span>
        </div>

        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-on-surface-variant">
            <Loader2 className="w-7 h-7 animate-spin text-primary" />
            <span className="text-sm">Đang tải kho ảnh di sản từ cơ sở dữ liệu...</span>
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="py-16 text-center bg-surface-container-low/50 rounded-3xl border border-dashed border-outline-variant/60">
            <p className="font-serif text-xl text-on-surface">Chưa có hình ảnh nào trong chuyên mục này</p>
            <p className="text-sm text-on-surface-variant mt-1">
              Quản trị viên có thể thêm hình ảnh mới trong mục Thư viện Ảnh tại Admin CMS.
            </p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo) => (
              <GalleryPhotoCard
                key={photo.id}
                photo={photo}
                onClick={handleOpenPhoto}
              />
            ))}
          </div>
        )}
      </section>

      {activePhoto && (
        <PhotoLightboxModal
          photo={activePhoto}
          currentIndex={activePhotoIndex}
          totalCount={filteredPhotos.length}
          onClose={() => setActivePhoto(null)}
          onPrev={handlePrevPhoto}
          onNext={handleNextPhoto}
        />
      )}
    </div>
  );
}
