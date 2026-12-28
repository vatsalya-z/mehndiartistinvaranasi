import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo/metadata";
import { getPublishedRoutes } from "@/lib/seo/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublishedRoutes().map((route) => ({
    url: buildCanonicalUrl(route.path),
    lastModified: route.lastModified ? new Date(route.lastModified) : new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
