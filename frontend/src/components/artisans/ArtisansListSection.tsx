import type { Artisan } from "../../types/heritage";
import type { CraftProduct } from "../../types/content";
import ArtisanCard from "./ArtisanCard";

interface ArtisansListSectionProps {
  artisans: Artisan[];
  products?: CraftProduct[];
  onBook: (artisan: Artisan) => void;
  onReadStory?: (artisan: Artisan) => void;
}

export default function ArtisansListSection({
  artisans,
  products = [],
  onBook,
  onReadStory,
}: ArtisansListSectionProps) {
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
