import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationDetailPage } from "@/components/locations/LocationDetailPage";
import { getAllLocationSlugs, getLocationBySlug } from "@/data/locations";
import { createPageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return createPageMetadata({
    title: location.seoTitle,
    description: location.metaDescription,
    path: location.path,
    ogImage: location.heroImage.src,
  });
}

export default async function AreaLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return <LocationDetailPage location={location} />;
}
