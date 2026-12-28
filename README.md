# MehndiArtistInVaranasi.co.in — Complete Multi-Page Website

Luxury bridal and occasion mehndi website targeting **Varanasi, Uttar Pradesh, India**, structured as a true **multi-page Next.js App Router website** with 19 indexable canonical routes, a `noindex` cookie-gated confirmation route (`/thank-you`), a server-validated booking API (`POST /api/enquiries`), and 10 permanent `308` redirects preserving legacy service URLs.

## Complete Route Map (19 Indexable Pages + `/thank-you`)
- `/` — Homepage
- `/about` — About Our Craft & Philosophy
- `/services` — All 10 Mehndi Services Hub
- `/services/bridal-mehndi-design-varanasi`
- `/services/wedding-mehndi-varanasi`
- `/services/engagement-mehndi-varanasi`
- `/services/festival-mehndi-varanasi`
- `/services/arabic-mehndi-design-varanasi`
- `/services/rajasthani-mehndi-design-varanasi`
- `/services/gujarati-mehndi-design-varanasi`
- `/services/marwadi-mehndi-design-varanasi`
- `/services/sparkle-mehndi-design-varanasi`
- `/services/karwa-chauth-mehndi-varanasi`
- `/gallery` — Editorial Masonry Gallery & Fullscreen Lightbox (11 categories)
- `/areas-we-serve` — Varanasi & Nearby Localities Directory (10 neighborhoods)
- `/contact` — Verified Contact Status & Server-Backed Enquiry Form
- `/book-bridal-mehndi` — 5-Step Bridal Booking Enquiry Form (with private reference image upload)
- `/wedding-enquiry` — Wedding & Group Mehndi Enquiry Form
- `/faqs` — Categorized Booking, Care & Styling FAQs
- `/thank-you` — `noindex` confirmation screen gated by `HttpOnly` signed receipt cookie

See [`docs/BOOKING-BACKEND-SETUP.md`](docs/BOOKING-BACKEND-SETUP.md) for Supabase Postgres/Storage, Resend email, Cloudflare Turnstile, and GA4 setup.

Legacy root-level service URLs (`/<slug>`) return permanent HTTP **308** redirects to `/services/<slug>`.

## Scripts
```bash
npm run dev        # Local development server
npm run build      # Production build (static prerender)
npm run start      # Serve production build
npm run lint       # ESLint (flat config)
npm run typecheck  # Strict TypeScript check
npm test           # Vitest unit tests
```
