import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, X } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import BlogDetailHeader from "../components/blog/BlogDetailHeader";
import BlogDetailHero from "../components/blog/BlogDetailHero";
import BlogDetailContent from "../components/blog/BlogDetailContent";
import BlogDetailSidebar from "../components/blog/BlogDetailSidebar";
import BlogDetailRelated from "../components/blog/BlogDetailRelated";
import BlogDetailComments from "../components/blog/BlogDetailComments";
import { getPublishedPostBySlug } from "../services/heritageService";
import type { BlogDetailArticle } from "../types/content";

export default function BlogDetailPage() {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const [article, setArticle] = useState<BlogDetailArticle | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(articleSlug));

  useEffect(() => {
    let isMounted = true;
    setArticle(null);
    if (!articleSlug) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    getPublishedPostBySlug(articleSlug)
      .then((data) => {
        if (isMounted) setArticle(data);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [articleSlug]);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSize, setFontSize] = useState<number>(18);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isAudioBarOpen, setIsAudioBarOpen] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [articleSlug]);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        setScrollProgress((winScroll / height) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleIncreaseFontSize = () => setFontSize((prev) => Math.min(prev + 2, 22));
  const handleDecreaseFontSize = () => setFontSize((prev) => Math.max(prev - 2, 15));

  return (
    <div className="bg-surface text-on-surface font-body-md flex flex-col min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      <div
        className="fixed top-16 xl:top-20 left-0 h-1 bg-gradient-to-r from-secondary to-primary z-50 transition-all duration-150 ease-out shadow-sm"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <Header
        onToggleAudio={() => setIsAudioBarOpen(!isAudioBarOpen)}
        isAudioPlaying={isAudioBarOpen}
      />

      <main className="w-full pt-24 lg:pt-16 xl:pt-20 bg-surface min-h-screen flex flex-col">
        {isLoading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-28 gap-3 text-on-surface-variant">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="font-serif text-base">Đang tải nội dung bài viết...</p>
          </div>
        ) : !article ? (
          <div className="flex-1 flex flex-col items-center justify-center py-28 px-4 text-center gap-4">
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
              Bài viết hiện chưa có hoặc đang được cập nhật
            </h1>
            <p className="text-sm text-on-surface-variant max-w-md">
              Nội dung bạn tìm kiếm không tồn tại trong cơ sở dữ liệu hoặc chưa được xuất bản.
            </p>
            <Link
              to="/bai-viet"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại danh sách bài viết</span>
            </Link>
          </div>
        ) : (
          <>
            <BlogDetailHeader
              article={article}
              fontSize={fontSize}
              onIncreaseFontSize={handleIncreaseFontSize}
              onDecreaseFontSize={handleDecreaseFontSize}
            />

            <BlogDetailHero
              article={article}
              onOpenLightbox={(img) => setLightboxImage(img)}
            />

            <div className="w-full px-margin-mobile xl:px-margin pb-space-xl">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
                <BlogDetailContent
                  article={article}
                  fontSize={fontSize}
                  onOpenLightbox={(img) => setLightboxImage(img)}
                />
                <BlogDetailSidebar article={article} />
              </div>
            </div>

            <section className="w-full bg-surface-container-low/70 py-space-xl px-margin-mobile xl:px-margin border-t border-surface-container-high/60">
              <div className="max-w-7xl mx-auto flex flex-col gap-space-xl">
                <BlogDetailRelated article={article} />
                <BlogDetailComments />
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />

      <AudioPlayerBar
        isOpen={isAudioBarOpen}
        onClose={() => setIsAudioBarOpen(false)}
      />

      <BottomNav />

      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[90vh] flex flex-col items-center"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              type="button"
            >
              <span>Đóng</span>
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage}
              alt="Ảnh phóng to chi tiết"
              className="max-h-[82vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="text-center text-white/80 text-xs mt-3 font-medium">
              Tư liệu hình ảnh độ nét cao • Kho lưu trữ Dana Community Tourism Heritage
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
