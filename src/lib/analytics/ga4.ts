export type GA4EventName =
  | "contact_page_view"
  | "booking_form_start"
  | "booking_form_step_complete"
  | "booking_form_submit"
  | "booking_form_success"
  | "whatsapp_click"
  | "phone_click"
  | "bridal_booking_click"
  | "wedding_enquiry_submit";

/**
 * Strictly allow-listed non-PII analytics parameter keys.
 * Customer names, phone numbers, emails, venues, addresses, and free-text
 * notes/requirements are NEVER sent to Google Analytics.
 */
const ALLOWED_PARAM_KEYS = new Set([
  "form_type",
  "step_number",
  "step_name",
  "service_category",
  "source_location",
  "enquiry_type",
  "has_reference_image",
  "page_path",
]);

export type SafeAnalyticsValue = string | number | boolean;
export type AnalyticsParams = Record<string, unknown>;

export function sanitizeAnalyticsParams(
  params?: AnalyticsParams
): Record<string, SafeAnalyticsValue> {
  if (!params) return {};
  const clean: Record<string, SafeAnalyticsValue> = {};

  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_PARAM_KEYS.has(key)) continue;
    if (typeof value === "string") {
      clean[key] = value.slice(0, 80);
    } else if (typeof value === "number" && Number.isFinite(value)) {
      clean[key] = value;
    } else if (typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      target: string | Date,
      params?: Record<string, SafeAnalyticsValue>
    ) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: GA4EventName,
  params?: AnalyticsParams
): void {
  if (typeof window === "undefined") return;
  const safeParams = sanitizeAnalyticsParams(params);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }

  // Lightweight client event hook for automated verification without sending PII
  window.dispatchEvent(
    new CustomEvent("mv:analytics", {
      detail: { eventName, params: safeParams },
    })
  );
}
