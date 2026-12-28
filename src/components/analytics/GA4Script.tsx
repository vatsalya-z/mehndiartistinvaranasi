import Script from "next/script";
import { GA4RouteTracker } from "@/components/analytics/GA4RouteTracker";

export const DEFAULT_GTM_ID = "GTM-P9W35L5Z";

function resolveGtmId(): string | null {
  const candidate = process.env.NEXT_PUBLIC_GTM_ID?.trim() || DEFAULT_GTM_ID;
  return /^GTM-[A-Z0-9]+$/i.test(candidate) ? candidate : null;
}

function resolveMeasurementId(): string | null {
  const candidate = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
  return candidate && /^G-[A-Z0-9]+$/i.test(candidate) ? candidate : null;
}

/**
 * Standard Google Tag Manager `<noscript>` fallback rendered immediately inside `<body>`.
 */
export function GTMNoScript() {
  const gtmId = resolveGtmId();
  if (!gtmId) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}

/**
 * Loads Google Tag Manager (`GTM-P9W35L5Z` by default, overridable via
 * `NEXT_PUBLIC_GTM_ID`) and initializes `window.dataLayer` + `gtag` bridge.
 * If a standalone `NEXT_PUBLIC_GA4_MEASUREMENT_ID` (`G-XXXXXXXXXX`) is also
 * configured, loads `gtag/js` with `anonymize_ip: true` and `send_page_view: false`
 * paired with `GA4RouteTracker` to prevent duplicate page_view events on SPA navigation.
 */
export function GA4Script() {
  const gtmId = resolveGtmId();
  const measurementId = resolveMeasurementId();

  if (!gtmId && !measurementId) {
    return null;
  }

  const initLines = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "window.gtag = gtag;",
    "gtag('js', new Date());",
  ];

  if (gtmId) {
    initLines.push(
      "window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });"
    );
  }

  if (measurementId) {
    initLines.push(
      `gtag('config', '${measurementId}', { anonymize_ip: true, send_page_view: false });`
    );
  }

  return (
    <>
      <Script id="mv-gtm-init" strategy="afterInteractive">
        {initLines.join("\n")}
      </Script>
      {gtmId ? (
        <Script
          id="mv-gtm-loader"
          src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
          strategy="afterInteractive"
        />
      ) : null}
      {measurementId ? (
        <Script
          id="mv-ga4-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
          strategy="afterInteractive"
        />
      ) : null}
      <GA4RouteTracker />
    </>
  );
}
