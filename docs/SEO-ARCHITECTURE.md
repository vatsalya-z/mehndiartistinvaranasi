# Technical & Local SEO Architecture (Multi-Page)

## 1. Canonical Route Hierarchy (19 Independent Indexable Pages + 1 `noindex` Confirmation Route)
All public pages are statically prerendered with unique `<title>`, unique `<meta name="description">`, exact `<link rel="canonical">`, `en_IN` OpenGraph, Twitter card, single `<h1>`, and breadcrumb navigation:

- `/` (`WebSite` + verified-only `HealthAndBeautyBusiness`)
- `/about` (`BreadcrumbList` + `AboutPage`)
- `/services` (`BreadcrumbList`)
- `/services/bridal-mehndi-design-varanasi` … `/services/karwa-chauth-mehndi-varanasi` (10 pages, each emitting `BreadcrumbList` + `Service`)
- `/gallery` (`BreadcrumbList` + `CollectionPage`)
- `/areas-we-serve` (`BreadcrumbList`)
- `/contact` (`BreadcrumbList` + `ContactPage`)
- `/book-bridal-mehndi` (`BreadcrumbList`, 5-step bridal enquiry flow)
- `/wedding-enquiry` (`BreadcrumbList`, wedding & group enquiry flow)
- `/faqs` (`BreadcrumbList`; `FAQPage` rich-result JSON-LD intentionally omitted per Google eligibility rules)
- `/thank-you` (`dynamic`, `noindex, nofollow`, gated by HMAC-signed `HttpOnly` cookie, excluded from sitemap)

## 2. Permanent 308 Redirects
Legacy root-level URLs (`/<service-slug>`) redirect permanently (`permanent: true`, HTTP 308) to `/services/<service-slug>` inside `next.config.ts`.

## 3. Sitemap & Robots
- `/sitemap.xml` dynamically emits all 19 canonical URLs from `src/lib/seo/routes.ts` (strictly excluding `/thank-you`).
- `/robots.txt` allows crawling public pages, disallows `/api/`, `/_next/`, and `/thank-you`, and declares `https://mehndiartistinvaranasi.co.in/sitemap.xml`.
