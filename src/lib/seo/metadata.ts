import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  ogImage?: string;
}

/**
 * Normalizes any route path into an absolute canonical URL against siteConfig.url.
 * Strips query/hash fragments and trailing slashes (except root `/`).
 */
export function buildCanonicalUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const cleanPath = path.split("?")[0]?.split("#")[0]?.trim() || "/";
  if (cleanPath === "/" || cleanPath === "") {
    return base;
  }
  const normalized = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
  return `${base}${normalized.replace(/\/+$/, "")}`;
}

const DEFAULT_OG_IMAGE = "/images/hero/hero-bridal-varanasi-royal.jpg";

/**
 * Builds consistent Next.js Metadata objects with canonical, OpenGraph (en_IN),
 * Twitter card, and safe robots defaults.
 */
export function createPageMetadata(options: PageMetadataOptions = {}): Metadata {
  const {
    title,
    description = siteConfig.defaultDescription,
    path = "/",
    noIndex = false,
    ogImage = DEFAULT_OG_IMAGE,
  } = options;

  const canonical = buildCanonicalUrl(path);
  const resolvedTitle = title ?? siteConfig.defaultTitle;
  const isRoot = path === "/" || path === "";
  const titleAlreadyHasBrand = Boolean(
    title && title.toLowerCase().includes(siteConfig.brandName.toLowerCase())
  );

  const metadataTitle: Metadata["title"] = isRoot
    ? { default: resolvedTitle, template: siteConfig.titleTemplate }
    : titleAlreadyHasBrand
      ? { absolute: resolvedTitle }
      : resolvedTitle;

  return {
    metadataBase: new URL(siteConfig.url),
    title: metadataTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.brandName,
      title: resolvedTitle,
      description,
      images: [{ url: ogImage, alt: resolvedTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}
