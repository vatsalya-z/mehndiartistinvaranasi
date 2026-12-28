export type GA4EventName =
  | "page_view"
  | "view_item"
  | "generate_lead"
  | "contact_click"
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
  "page_title",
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

function dispatchSingleEvent(
  eventName: GA4EventName,
  safeParams: Record<string, SafeAnalyticsValue>
): void {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...safeParams });
  }

  // Lightweight client event hook for automated verification without sending PII
  window.dispatchEvent(
    new CustomEvent("mv:analytics", {
      detail: { eventName, params: safeParams },
    })
  );
}

export function trackEvent(
  eventName: GA4EventName,
  params?: AnalyticsParams
): void {
  if (typeof window === "undefined") return;
  const safeParams = sanitizeAnalyticsParams(params);
  dispatchSingleEvent(eventName, safeParams);

  // Mirror conversion interactions to standard GA4 recommended event names
  if (eventName === "booking_form_success") {
    dispatchSingleEvent("generate_lead", safeParams);
  } else if (eventName === "whatsapp_click" || eventName === "phone_click") {
    dispatchSingleEvent("contact_click", {
      ...safeParams,
      enquiry_type: eventName === "whatsapp_click" ? "whatsapp" : "phone",
    });
  }
}
