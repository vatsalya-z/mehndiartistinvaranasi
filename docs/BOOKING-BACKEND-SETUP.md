# Phase 06 — Booking Backend, Storage, Email & Analytics Setup Guide

This guide explains how to connect production infrastructure for the Contact, Bridal Booking, and Wedding Enquiry forms on **MehndiArtistInVaranasi.co.in** without exposing any secrets or customer leads to the browser.

## 1. Environment Variables

Copy `.env.example` to `.env.local` (or configure in your hosting platform):

```bash
cp .env.example .env.local
```

Generate a strong HMAC token secret for the short-lived `/thank-you` confirmation cookie:

```bash
openssl rand -hex 32
```

Set it as `ENQUIRY_TOKEN_SECRET`.

---

## 2. Supabase Postgres & Private Reference Image Storage (Recommended)

When `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are unset, the server falls back cleanly to a private, gitignored local directory (`.data/leads/` and `.data/uploads/` outside `public/`). For production, enable Supabase:

1. Create a Supabase project in the region closest to India (e.g. Mumbai `ap-south-1`).
2. Open the **SQL Editor** and run:
   [`supabase/migrations/20261227_create_enquiries_table.sql`](../supabase/migrations/20261227_create_enquiries_table.sql).
3. Verify in **Authentication → Policies** that `public.enquiries` has **RLS enabled & forced** with **zero** public policies (`anon` and `authenticated` cannot select/insert/update/delete).
4. Verify in **Storage** that the bucket `enquiry-references` is set to **Private** (`public: false`), 5 MB size limit, and allowed MIME types `image/jpeg`, `image/png`, `image/webp`.
5. Set server-only environment variables (never prefix with `NEXT_PUBLIC_`):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET=enquiry-references`

---

## 3. Transactional Email Notifications (Resend)

Email notifications are optional and fail closed cleanly (`status: "unconfigured"`) until verified credentials are provided:

1. Create a Resend account and verify the sending domain `mehndiartistinvaranasi.co.in`.
2. Set these server-only environment variables:
   - `RESEND_API_KEY`
   - `BOOKING_FROM_EMAIL` (must use your verified domain)
   - `BOOKING_NOTIFICATION_EMAIL` (verified studio inbox)
   - `BOOKING_SEND_CUSTOMER_CONFIRMATION=false` (switch to `true` only after verifying domain SPF/DKIM)

Note: Email acknowledgements strictly confirm receipt of an enquiry and never claim an event date is reserved.

---

## 4. Optional Bot Protection (Cloudflare Turnstile)

Set both keys only after registering your domain with Cloudflare Turnstile:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

Honeypot protection, same-origin CSRF checks, sliding-window IP rate limiting, magic-byte file verification, and duplicate-submission protection remain active even when Turnstile is unconfigured.

---

## 5. Privacy-Safe Google Analytics 4

Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` (format: `G-XXXXXXXXXX`) to activate `<GA4Script />`.

Tracked events:
- `contact_page_view`
- `booking_form_start`
- `booking_form_step_complete`
- `booking_form_submit`
- `booking_form_success`
- `whatsapp_click`
- `phone_click`
- `bridal_booking_click`
- `wedding_enquiry_submit`

`sanitizeAnalyticsParams` in `src/lib/analytics/ga4.ts` enforces a strict allow-list so customer names, phone numbers, emails, venues, addresses, and free-text requirements are **never** transmitted to GA4.

---

## 6. Verified Studio Contact Checklist

Update `src/config/site.ts` (`businessContact`) ONLY with confirmed studio details:
- `phone` (`verified: true`)
- `whatsapp` (`verified: true`, international digits e.g. `+91XXXXXXXXXX`)
- `email` (`verified: true`)
- `openingHours` (`verified: true`, array of human-readable strings)
- `socialProfiles` (`verified: true`, array of verified URLs)
- `streetAddress`, `postalCode`, `geo` (only when verified)
