# SEO, AEO, GEO & External Integrations Setup Guide

This project ships with production-ready code for Technical SEO, AEO, GEO, `/llms.txt`, `/llms-full.txt`, Google Search Console meta verification, Bing IndexNow API, and Google Analytics 4 (SPA-safe).

> **Honesty note:** No external verification tokens, Measurement IDs, or API keys are hardcoded or fabricated. Complete the owner-side steps below in your hosting dashboard (e.g., Vercel Environment Variables) and redeploy.

## 1. Google Search Console (Manual Verification & Sitemap)
1. Open [Google Search Console](https://search.google.com/search-console) and add `https://mehndiartistinvaranasi.co.in` (URL prefix or Domain property).
2. Copy the `content="..."` value from the **HTML tag** verification method.
3. Add it to your Vercel/hosting environment:
   ```env
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_verification_token_here
   ```
4. Redeploy so `<meta name="google-site-verification" ...>` renders in `<head>` on every page.
5. Click **Verify** in Search Console.
6. Go to **Sitemaps** → submit `sitemap.xml` (`https://mehndiartistinvaranasi.co.in/sitemap.xml`).

## 2. Bing Webmaster Tools & IndexNow API
1. Generate a secure random key (`8–128` alphanumeric/hyphen chars), e.g.:
   ```bash
   openssl rand -hex 16
   ```
2. Generate an admin bearer secret for triggering `POST /api/indexnow`:
   ```bash
   openssl rand -hex 24
   ```
3. Set both **server-only** environment variables in Vercel:
   ```env
   INDEXNOW_API_KEY=your_indexnow_key
   INDEXNOW_ADMIN_TOKEN=your_admin_bearer_token
   ```
4. Redeploy. Verify `https://mehndiartistinvaranasi.co.in/indexnow-key.txt` returns HTTP `200` with your exact key as plain text.
5. After publishing or updating pages, trigger a batch submission:
   ```bash
   INDEXNOW_ADMIN_TOKEN=your_admin_bearer_token node scripts/submit-indexnow.mjs
   ```
   Or submit specific updated URLs:
   ```bash
   INDEXNOW_ADMIN_TOKEN=your_admin_bearer_token node scripts/submit-indexnow.mjs /blog /services/bridal-mehndi-design-varanasi
   ```
   *Note: IndexNow notifies participating search engines (Bing, Yandex, Seznam, Naver); it does not guarantee indexing.*

## 3. Google Analytics 4 (SPA-Safe, Non-PII)
1. Create a GA4 Web Data Stream for `https://mehndiartistinvaranasi.co.in`.
2. Copy your Measurement ID (`G-XXXXXXXXXX`) and set:
   ```env
   NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
3. Redeploy. `GA4Script` automatically configures `anonymize_ip: true` and `send_page_view: false` paired with `GA4RouteTracker` to prevent duplicate `page_view` events during App Router client navigation.
4. Open **GA4 → Admin → DebugView** to verify `page_view`, `whatsapp_click`, `phone_click`, `bridal_booking_click`, `booking_form_start`, and `booking_form_success` events. All PII fields (names, phones, emails, addresses, notes) are stripped automatically by `sanitizeAnalyticsParams()`.

## 4. Machine-Readable Discovery Files
- `https://mehndiartistinvaranasi.co.in/robots.txt`
- `https://mehndiartistinvaranasi.co.in/sitemap.xml` (36 canonical routes)
- `https://mehndiartistinvaranasi.co.in/llms.txt`
- `https://mehndiartistinvaranasi.co.in/llms-full.txt`
