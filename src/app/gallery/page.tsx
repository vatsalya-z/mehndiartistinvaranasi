import type { Metadata } from "next";
import { GalleryBookingBanner } from "@/components/gallery/GalleryBookingBanner";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { galleryItems } from "@/data/gallery";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Mehndi Design Gallery | Bridal, Arabic & Festive Ideas",
  description:
    "Explore an editorial mehndi gallery showcasing bridal, wedding, engagement, Arabic, Rajasthani, Gujarati, Marwadi, festival, and Karwa Chauth design inspirations.",
  path: "/gallery",
  ogImage: "/images/gallery/bridal/bridal-crimson-lehenga-mehndi-hands.webp",
});

export default function GalleryPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ]);

  const collectionSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mehndi Design Gallery — Mehndi Artist in Varanasi",
    url: buildCanonicalUrl("/gallery"),
    inLanguage: siteConfig.language,
    description:
      "Curated editorial collection of illustrative mehndi inspirations across bridal, traditional, Arabic, and festive styles.",
  };

  return (
    <>
      <GalleryHero />
      <GalleryExperience items={galleryItems} />
      <GalleryBookingBanner />

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />
    </>
  );
}
