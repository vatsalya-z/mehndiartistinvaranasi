import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo/metadata";
import { getPublishedRoutes } from "@/lib/seo/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublishedRoutes().map((route) => ({
    url: buildCanonicalUrl(route.path),
    ...(route.lastModified ? { lastModified: new Date(route.lastModified) } : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
