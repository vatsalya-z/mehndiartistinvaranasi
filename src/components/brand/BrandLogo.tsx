import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export type BrandLogoVariant = "light" | "dark" | "mobile";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
}

const LOGO_ASSETS: Record<
  BrandLogoVariant,
  { src: string; width: number; height: number }
> = {
  light: {
    src: "/images/brand/logo-light.png",
    width: 960,
    height: 616,
  },
  dark: {
    src: "/images/brand/logo-dark.png",
    width: 960,
    height: 616,
  },
  mobile: {
    src: "/images/brand/logo-mobile.png",
    width: 560,
    height: 360,
  },
};

/**
 * Single source-of-truth component rendering the approved official
 * "Mehndi Artist in Varanasi" brand logo across light, dark, and mobile surfaces.
 * Preserves the exact original aspect ratio (1.5575:1) with zero distortion.
 */
export function BrandLogo({
  variant = "light",
  className,
  priority = false,
}: BrandLogoProps) {
  const asset = LOGO_ASSETS[variant];

  return (
    <Image
      src={asset.src}
      alt={siteConfig.brandName}
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={cn("h-auto w-auto select-none object-contain", className)}
    />
  );
}
