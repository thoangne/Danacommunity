import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import BlogHeroSection from "../components/blog/BlogHeroSection";
import BlogFeaturedPost from "../components/blog/BlogFeaturedPost";
import BlogArticlesGrid from "../components/blog/BlogArticlesGrid";
import BlogCTASection from "../components/blog/BlogCTASection";
import { getBlogCategories, getPublishedPosts } from "../services/heritageService";
import type { BlogArticle, BlogCategory, BlogMainCategoryType } from "../types/content";

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get("category") as BlogMainCategoryType) || "all";

  const [mainCategory, setMainCategory] = useState<BlogMainCategoryType>(
    ["tin-tuc", "lich-su", "van-hoa"].includes(initialCategory) ? initialCategory : "all"
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery] = useState<string>("");
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([getPublishedPosts(50), getBlogCategories()]).then(([postsData, catsData]) => {
      if (!isMounted) return;
      setArticles(postsData);
      setCategories(catsData);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const cat = searchParams.get("category") as BlogMainCategoryType;
    if (cat && ["tin-tuc", "lich-su", "van-hoa"].includes(cat)) {
      setMainCategory(cat);
      setSelectedCategory("all");
    } else if (!cat) {
      setMainCategory("all");
    }
  }, [searchParams]);

  const handleSelectMainCategory = (cat: BlogMainCategoryType) => {
    setMainCategory(cat);
    setSelectedCategory("all");
    if (cat === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const toggleAudio = () => {
    setIsAudioPlaying((prev) => !prev);
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchMainCategory =
        mainCategory === "all" || article.mainCategory === mainCategory;
      const matchSubCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchMainCategory && matchSubCategory && matchSearch;
    });
  }, [articles, mainCategory, selectedCategory, searchQuery]);

  const featuredArticle = filteredArticles[0] || null;

  return (
    <div className="bg-surface text-on-surface font-body-md flex flex-col min-h-screen selection:bg-primary-container selection:text-on-primary-container">
      <Header onToggleAudio={toggleAudio} isAudioPlaying={isAudioPlaying} />

      <main className="w-full pt-24 lg:pt-16 xl:pt-20 bg-surface min-h-[calc(100vh-80px)] flex flex-col">
        <BlogHeroSection
          mainCategory={mainCategory}
          onSelectMainCategory={handleSelectMainCategory}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categories={categories}
          totalCount={articles.length}
        />

        <BlogFeaturedPost article={featuredArticle} onToggleAudioPlayer={toggleAudio} />

        <BlogArticlesGrid articles={filteredArticles} />

        <BlogCTASection />
      </main>

      <Footer />

      <AudioPlayerBar
        isOpen={isAudioPlaying}
        onClose={() => setIsAudioPlaying(false)}
      />

      <BottomNav />
    </div>
  );
}
