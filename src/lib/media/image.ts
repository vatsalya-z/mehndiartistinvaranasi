/**
 * Responsive image sizing presets, aspect ratio helpers, and a warm-ivory
 * inline SVG blur placeholder to prevent Cumulative Layout Shift (CLS).
 */

export const IMAGE_SIZES = {
  hero: "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1280px",
  galleryCard: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  featureSplit: "(max-width: 1024px) 100vw, 50vw",
  thumbnail: "(max-width: 640px) 45vw, 180px",
} as const;

export type ImageAspectRatio = "square" | "portrait" | "arch" | "landscape" | "wide";

export const ASPECT_RATIO_CLASSES: Record<ImageAspectRatio, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  arch: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

/** Warm-ivory / soft gold shimmer placeholder encoded as a tiny SVG data URI. */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIGZpbGw9IiNGN0YxRTMiLz48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMCIgZmlsbD0iI0VGRTVEMSIvPjwvc3ZnPg==";

export function isSvgSource(src: string): boolean {
  return src.trim().toLowerCase().split("?")[0]?.endsWith(".svg") ?? false;
}
