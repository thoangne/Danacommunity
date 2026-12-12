import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import { getTours, getTourStations } from "../services/heritageService";
import type { Tour } from "../types/heritage";
import type { TourGuideStation } from "../types/content";
import {
  TourHeroSection,
  TourShowcaseCard,
  TourStationsShowcase,
  TourTrustSection,
} from "../components/tour";

export default function TourListPage() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [tours, setTours] = useState<Tour[]>([]);
  const [stations, setStations] = useState<TourGuideStation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    Promise.all([getTours(), getTourStations()])
      .then(([toursData, stationsData]) => {
        if (!isMounted) return;
        setTours(toursData);
        setStations(stationsData);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const danaTour = tours[0] ?? null;

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      <Header
        onToggleAudio={() => setIsAudioPlaying(!isAudioPlaying)}
        isAudioPlaying={isAudioPlaying}
      />

      <main className="w-full pt-24 lg:pt-16 xl:pt-20 bg-surface flex-1">
        <TourHeroSection />
        {danaTour ? (
          <TourShowcaseCard tour={danaTour} />
        ) : (
          <section className="w-full max-w-7xl mx-auto px-margin-mobile xl:px-margin py-space-xl">
            <div className="bg-surface-container-lowest rounded-3xl p-10 text-center border border-outline-variant/40">
              <p className="font-serif text-lg font-semibold text-on-surface">
                {loading
                  ? "Đang tải hành trình Dana Tour từ cơ sở dữ liệu..."
                  : "Chưa có lịch trình tour nào được công bố trong cơ sở dữ liệu."}
              </p>
            </div>
          </section>
        )}
        <TourStationsShowcase
          stations={stations}
          tourSlug={danaTour?.slug || ""}
        />
        <TourTrustSection />
      </main>

      <Footer />
      <BottomNav />
      <AudioPlayerBar />
    </div>
  );
}
