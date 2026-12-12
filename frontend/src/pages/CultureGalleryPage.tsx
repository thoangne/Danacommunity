import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import AudioPlayerBar from "../components/AudioPlayerBar";
import PhotoGallerySection from "../components/digital-heritage/PhotoGallerySection";

export default function CultureGalleryPage() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  return (
    <div className="bg-surface text-on-surface font-body-md flex flex-col min-h-screen">
      <Header
        onToggleAudio={() => setIsAudioPlaying((p) => !p)}
        isAudioPlaying={isAudioPlaying}
      />

      <main className="w-full pt-24 lg:pt-16 xl:pt-20 bg-surface flex-1">
        <PhotoGallerySection />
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
