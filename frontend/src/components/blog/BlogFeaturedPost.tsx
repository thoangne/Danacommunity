import { Link } from "react-router-dom";
import { ArrowRight, Feather } from "lucide-react";
import type { BlogArticle } from "../../types/content";
import SafeImage from "../ui/SafeImage";

interface BlogFeaturedPostProps {
  article?: BlogArticle | null;
  onToggleAudioPlayer?: () => void;
}

export default function BlogFeaturedPost({ article }: BlogFeaturedPostProps) {
  if (!article) {
    return null;
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-margin-mobile xl:px-margin py-space-xl">
      <div className="bg-surface-container-lowest rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 border border-outline-variant/30">
        <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[380px] lg:min-h-[460px] bg-inverse-surface overflow-hidden group">
          <SafeImage
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
            alt={article.title}
            src={article.image}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/95 via-on-background/35 to-transparent" />
          <div className="absolute top-3 left-3 sm:top-space-md sm:left-space-md flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-xs tracking-widest uppercase font-bold shadow-md">
              {article.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-sm text-xs font-semibold shadow-sm">
              {article.readTime}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-space-md sm:left-space-md sm:right-space-md text-surface flex flex-col gap-1">
            <span className="font-label-sm text-xs uppercase tracking-wider text-secondary-container font-semibold">
              {article.fieldLocation}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-surface-variant/85">
              <Feather className="h-3.5 w-3.5 text-secondary-container" />
              <span className="line-clamp-1">{article.author}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 sm:p-space-lg lg:p-space-xl flex flex-col justify-between bg-surface-container-low/40">
          <div className="flex flex-col gap-3">
            <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-bold">
              Bài viết nổi bật
            </span>
            <h2 className="font-serif text-xl sm:text-2xl xl:text-3xl text-on-surface leading-snug font-semibold">
              {article.title}
            </h2>
            <p className="font-body-md text-sm xl:text-base text-on-surface-variant leading-relaxed">
              {article.desc}
            </p>
          </div>

          <div className="pt-space-md flex items-center justify-between border-t border-surface-container/60 mt-space-md">
            <Link
              className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-semibold text-base group cursor-pointer"
              to={`/bai-viet/${article.slug}`}
            >
              <span>Đọc toàn bộ bài viết</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
