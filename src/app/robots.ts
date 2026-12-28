import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const ALLOWED_CRAWLERS = [
  "*",
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
];

/**
 * Robots.txt policy:
 * - Never blocks `/_next/static/` (CSS/JS/fonts required for rendering).
 * - Blocks internal API routes, dynamic data endpoints, and `noindex` `/thank-you`.
 * - Explicitly welcomes major search engines and AI answer/citation crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOWED_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/", "/thank-you", "/_next/data/"],
    })),
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
