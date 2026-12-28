import type { RouteStatus } from "@/config/navigation";

export interface RegisteredRoute {
  path: string;
  status: RouteStatus;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  lastModified?: string;
}

/**
 * Central route registry feeding `sitemap.xml`.
 * Complete multi-page architecture: 19 independent canonical routes.
 * Note: `/thank-you` is intentionally excluded (`noindex`).
 */
export const routeRegistry: RegisteredRoute[] = [
  { path: "/", status: "published", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services", status: "published", changeFrequency: "weekly", priority: 0.9 },
  { path: "/services/bridal-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/wedding-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/engagement-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/festival-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/arabic-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/rajasthani-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/gujarati-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/marwadi-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/sparkle-mehndi-design-varanasi", status: "published", changeFrequency: "monthly", priority: 0.75 },
  { path: "/services/karwa-chauth-mehndi-varanasi", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/gallery", status: "published", changeFrequency: "weekly", priority: 0.9 },
  { path: "/areas-we-serve", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/contact", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/book-bridal-mehndi", status: "published", changeFrequency: "monthly", priority: 0.9 },
  { path: "/wedding-enquiry", status: "published", changeFrequency: "monthly", priority: 0.85 },
  { path: "/faqs", status: "published", changeFrequency: "monthly", priority: 0.8 },
];

export function getPublishedRoutes(): RegisteredRoute[] {
  return routeRegistry.filter((route) => route.status === "published");
}
