import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";
import {
  ASPECT_RATIO_CLASSES,
  BLUR_DATA_URL,
  IMAGE_SIZES,
  isSvgSource,
  type ImageAspectRatio,
} from "@/lib/media/image";

interface OptimizedImageProps
  extends Omit<ImageProps, "fill" | "sizes" | "placeholder" | "blurDataURL"> {
  aspectRatio?: ImageAspectRatio;
  sizesPreset?: keyof typeof IMAGE_SIZES;
  sizes?: string;
  containerClassName?: string;
  objectPosition?: string;
}

/**
 * Wraps `next/image` with aspect-ratio containment (zero CLS), lazy loading by
 * default, responsive `sizes` presets, and automatic SVG placeholder safety.
 */
export function OptimizedImage({
  src,
  alt,
  aspectRatio = "arch",
  sizesPreset = "galleryCard",
  sizes,
  priority = false,
  className,
  containerClassName,
  objectPosition = "center",
  ...rest
}: OptimizedImageProps) {
  const srcString = typeof src === "string" ? src : "";
  const svgAsset = isSvgSource(srcString);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-ivory-200",
        ASPECT_RATIO_CLASSES[aspectRatio],
        containerClassName
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? IMAGE_SIZES[sizesPreset]}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        unoptimized={svgAsset || undefined}
        placeholder={svgAsset ? "empty" : "blur"}
        blurDataURL={svgAsset ? undefined : BLUR_DATA_URL}
        style={{ objectPosition }}
        className={cn("object-cover", className)}
        {...rest}
      />
    </div>
  );
}
