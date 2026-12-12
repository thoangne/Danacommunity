import { useState, useEffect, type ImgHTMLAttributes } from "react";
import { ImageOff, Landmark, User } from "lucide-react";

export interface SafeImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  alt: string;
  fallbackLabel?: string;
  fallbackVariant?: "default" | "avatar" | "compact" | "dark";
  fallbackIcon?: "image" | "user" | "landmark";
}

export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  fallbackVariant = "default",
  fallbackIcon = "image",
  onError,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  const normalizedSrc = typeof src === "string" ? src.trim() : "";

  useEffect(() => {
    setHasError(false);
  }, [normalizedSrc]);

  if (!normalizedSrc || hasError) {
    const Icon =
      fallbackIcon === "user"
        ? User
        : fallbackIcon === "landmark"
          ? Landmark
          : ImageOff;

    const variantClasses =
      fallbackVariant === "dark"
        ? "bg-stone-900/90 text-stone-300"
        : fallbackVariant === "avatar"
          ? "bg-surface-container-high text-on-surface-variant"
          : "bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low text-on-surface-variant";

    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || "Chưa có hình ảnh"}
        className={`flex flex-col items-center justify-center select-none text-center ${variantClasses} ${className}`}
      >
        <Icon
          className={
            fallbackVariant === "avatar" || fallbackVariant === "compact"
              ? "h-1/2 w-1/2 max-h-6 max-w-6 opacity-60"
              : "h-8 w-8 opacity-45 mb-1.5"
          }
        />
        {fallbackVariant !== "avatar" && fallbackVariant !== "compact" && (
          <span className="text-[11px] font-medium opacity-70 px-3 line-clamp-2 max-w-[220px]">
            {fallbackLabel || "Đang cập nhật hình ảnh thực tế"}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={normalizedSrc}
      alt={alt}
      className={className}
      onError={(e) => {
        setHasError(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
}
