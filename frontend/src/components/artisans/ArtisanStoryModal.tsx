import { useEffect, useId, useRef } from "react";
import { X, Quote, MapPin, Calendar, Sparkles } from "lucide-react";
import type { Artisan } from "../../types/heritage";
import SafeImage from "../ui/SafeImage";

interface ArtisanStoryModalProps {
  artisan: Artisan;
  onClose: () => void;
  onBook?: (artisan: Artisan) => void;
}

function renderStoryParagraphs(content: string) {
  return content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      if (block.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="font-serif text-xl sm:text-2xl font-bold text-on-surface mt-7 mb-3"
          >
            {block.replace(/^##\s+/, "")}
          </h2>
        );
      }

      if (block.startsWith("**") && block.endsWith("**") && block.length > 4) {
        return (
          <p
            key={index}
            className="font-serif text-sm sm:text-base font-semibold text-on-surface leading-relaxed mt-6 p-4 sm:p-5 rounded-2xl bg-surface-container-low border-l-4 border-primary"
          >
            {block.slice(2, -2)}
          </p>
        );
      }

      return (
        <p
          key={index}
          className="font-body-md text-sm sm:text-[15.5px] text-on-surface-variant leading-[1.85] my-4 whitespace-pre-line"
        >
          {block}
        </p>
      );
    });
}

export default function ArtisanStoryModal({
  artisan,
  onClose,
  onBook,
}: ArtisanStoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => {
      // Ignore stale async `close` events queued during React StrictMode cleanup before remount reopened the dialog
      if (dialog.open) return;
      dialog.returnValue = "";
      onCloseRef.current();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    let removeFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const handlePointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const handlePointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
      removeFallback = () => {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removeFallback?.();
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const handleRequestClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      onCloseRef.current();
    }
  };

  const handleBookFromStory = () => {
    handleRequestClose();
    if (onBook) {
      onBook(artisan);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-testid="artisan-story-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
      className="artisan-story-dialog w-[calc(100%-1.5rem)] sm:w-full max-w-3xl max-h-[90dvh] m-auto p-0 rounded-3xl bg-surface text-on-surface border border-outline-variant/50 shadow-2xl overflow-hidden"
    >
      {/* Header cố định */}
      <div className="px-5 sm:px-7 py-3.5 bg-surface-container-lowest border-b border-outline-variant/40 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            Chân dung Nghệ nhân
          </span>
          <span className="text-xs text-on-surface-variant truncate hidden sm:inline">
            {artisan.village}
          </span>
        </div>

        <form method="dialog">
          <button
            type="submit"
            autoFocus
            aria-label="Đóng bài viết"
            className="w-8 h-8 rounded-full bg-surface-container-high hover:bg-primary hover:text-white text-on-surface transition-colors flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Nội dung bài viết cuộn */}
      <div className="overflow-y-auto px-5 sm:px-8 md:px-10 py-6 sm:py-8">
        <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-2">
          {artisan.title} • {artisan.village}
        </span>

        <h1
          id={titleId}
          className="font-serif text-2xl sm:text-3xl md:text-[34px] font-bold text-on-surface leading-tight"
        >
          {artisan.storyTitle || artisan.name}
        </h1>

        {/* Trích dẫn mở đầu */}
        {artisan.quote && (
          <blockquote className="mt-5 p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30 relative">
            <Quote className="absolute right-3.5 top-3.5 w-6 h-6 text-primary/20" />
            <p className="font-serif text-base sm:text-lg italic text-on-surface leading-relaxed pr-7">
              {artisan.quote}
            </p>
            <footer className="mt-2 text-xs font-semibold text-secondary">
              — {artisan.name}
            </footer>
          </blockquote>
        )}

        {/* Ảnh chân dung nghệ nhân */}
        {artisan.image && (
          <figure className="mt-6">
            <div className="rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant/30 shadow-md">
              <SafeImage
                src={artisan.image}
                alt={artisan.name}
                fallbackIcon="user"
                className="w-full max-h-[440px] object-cover object-center"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-on-surface-variant italic">
              {artisan.name} tại {artisan.village}
            </figcaption>
          </figure>
        )}

        {/* Nội dung bài viết chi tiết */}
        <div className="mt-6">
          {artisan.storyContent ? (
            renderStoryParagraphs(artisan.storyContent)
          ) : (
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {artisan.bio}
            </p>
          )}
        </div>

        {/* Footer hành động */}
        <div className="mt-8 pt-5 border-t border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 text-xs text-on-surface-variant">
            {artisan.workshopLocation && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>{artisan.workshopLocation}</span>
              </div>
            )}
            {artisan.schedule && (
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{artisan.schedule}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {onBook && (
              <button
                type="button"
                onClick={handleBookFromStory}
                className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Đặt hẹn ghé thăm xưởng</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRequestClose}
              className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold transition-colors cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
