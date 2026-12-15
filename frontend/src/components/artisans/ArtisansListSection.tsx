import type { Artisan } from "../../types/heritage";
import type { CraftProduct } from "../../types/content";
import ArtisanCard from "./ArtisanCard";

interface ArtisansListSectionProps {
  artisans: Artisan[];
  products?: CraftProduct[];
  isLoading?: boolean;
  onBook: (artisan: Artisan) => void;
  onReadStory?: (artisan: Artisan) => void;
}

export default function ArtisansListSection({
  artisans,
  products = [],
  isLoading = false,
  onBook,
  onReadStory,
}: ArtisansListSectionProps) {
  if (isLoading) {
    return (
      <section className="py-space-xl" aria-busy="true">
        <div className="max-w-7xl mx-auto px-margin-mobile xl:px-margin space-y-space-xl">
          {[0, 1].map((skeletonIdx) => (
            <div
              key={skeletonIdx}
              className="rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-outline-variant/30 p-3.5 sm:p-space-lg xl:p-space-xl animate-pulse"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-5 aspect-[16/10] sm:aspect-[4/5] rounded-2xl bg-surface-container-high" />
                <div className="lg:col-span-7 space-y-3">
                  <div className="h-4 w-40 rounded bg-surface-container-high" />
                  <div className="h-8 w-64 rounded bg-surface-container-high" />
                  <div className="h-20 w-full rounded-xl bg-surface-container" />
                  <div className="h-16 w-full rounded-xl bg-surface-container" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (artisans.length === 0) {
    return (
      <section className="py-space-xl">
        <div className="max-w-7xl mx-auto px-margin-mobile xl:px-margin text-center py-12">
          <p className="text-on-surface-variant text-sm">
            Không tìm thấy nghệ nhân thuộc danh mục này.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-space-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile xl:px-margin space-y-space-xl">
        {artisans.map((artisan, index) => (
          <ArtisanCard
            key={artisan.id}
            artisan={artisan}
            index={index}
            products={products.filter((p) => p.artisanId === artisan.id)}
            onBook={onBook}
            onReadStory={onReadStory}
          />
        ))}
      </div>
    </section>
  );
}
