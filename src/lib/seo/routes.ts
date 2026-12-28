import type { RouteStatus } from "@/config/navigation";

export interface RegisteredRoute {
  path: string;
  status: RouteStatus;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  lastModified?: string;
}

/**
 * Central route registry feeding `sitemap.xml` and IndexNow batch submission.
 * Complete multi-page architecture: 36 independent canonical routes.
 * Note: `/thank-you` is intentionally excluded (`noindex`).
 * `lastModified` uses genuine content-update dates (never dynamic runtime `new Date()`).
 */
export const routeRegistry: RegisteredRoute[] = [
  { path: "/", status: "published", changeFrequency: "weekly", priority: 1.0, lastModified: "2026-12-28" },
  { path: "/about", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/services", status: "published", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/services/bridal-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/services/wedding-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/services/engagement-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/services/festival-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/services/arabic-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/services/rajasthani-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/services/gujarati-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/services/marwadi-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/services/sparkle-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-28" },
  { path: "/services/karwa-chauth-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/gallery", status: "published", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/areas-we-serve", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/varanasi", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/lanka", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/assi", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/bhelupur", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/sigra", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/mahmoorganj", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/cantt", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/durgakund", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/sarnath", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/areas-we-serve/ramnagar", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
  { path: "/blog", status: "published", changeFrequency: "weekly", priority: 0.85, lastModified: "2026-12-26" },
  { path: "/blog/bridal-mehndi-preparation-guide-varanasi", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-26" },
  { path: "/blog/natural-mehndi-aftercare-rich-stain-tips", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-23" },
  { path: "/blog/rajasthani-vs-arabic-vs-marwadi-bridal-mehndi", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-20" },
  { path: "/blog/planning-family-and-guest-mehndi-varanasi-weddings", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-17" },
  { path: "/blog/karwa-chauth-and-festive-mehndi-ideas-varanasi", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-14" },
  { path: "/blog/engagement-and-minimal-bridal-mehndi-trends", status: "published", changeFrequency: "monthly", priority: 0.75, lastModified: "2026-12-10" },
  { path: "/contact", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/book-bridal-mehndi", status: "published", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-28" },
  { path: "/wedding-enquiry", status: "published", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-28" },
  { path: "/faqs", status: "published", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-28" },
];

export function getPublishedRoutes(): RegisteredRoute[] {
  return routeRegistry.filter((route) => route.status === "published");
}
