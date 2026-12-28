export type EnquiryType = "contact" | "bridal" | "wedding_group";

export type FieldErrors = Record<string, string>;

export const BRIDAL_EVENT_TYPES = [
  "Wedding / Bridal Ceremony",
  "Engagement / Ring Ceremony",
  "Pre-Wedding / Sangeet",
  "Reception",
  "Other Bridal Occasion",
] as const;

export const BRIDAL_STYLES = [
  "Traditional Bridal Mehndi",
  "Rajasthani Bridal Mehndi",
  "Marwadi Bridal Mehndi",
  "Gujarati Bridal Mehndi",
  "Arabic-Bridal Fusion",
  "Minimal / Contemporary Bridal",
  "Undecided — Recommend During Consultation",
] as const;

export const HAND_COVERAGE_OPTIONS = [
  { value: "full_hands", label: "Full Hands (up to elbow / mid-arm)" },
  { value: "half_hands", label: "Half Hands (up to mid-forearm)" },
  { value: "custom", label: "Custom Coverage" },
] as const;

export type HandCoverageValue = (typeof HAND_COVERAGE_OPTIONS)[number]["value"];

export const FEET_MEHNDI_OPTIONS = [
  { value: "yes", label: "Yes, include feet mehndi" },
  { value: "no", label: "No, hands only" },
  { value: "undecided", label: "Undecided — discuss later" },
] as const;

export type FeetMehndiValue = (typeof FEET_MEHNDI_OPTIONS)[number]["value"];

/**
 * Client-side budget preference options only — does NOT represent fixed
 * studio pricing or a quoted package rate.
 */
export const BUDGET_RANGE_OPTIONS = [
  "Prefer to discuss during consultation",
  "Entry Bridal Range (discuss scope)",
  "Standard Full Bridal Range (discuss scope)",
  "Premium Intricate / Custom Range (discuss scope)",
] as const;

export const WEDDING_GROUP_EVENT_TYPES = [
  "Wedding Family Mehndi",
  "Wedding Planner / Multi-Day Booking",
  "Group Guest Mehndi",
  "Engagement / Ring Ceremony",
  "Pre-Wedding / Haldi / Sangeet",
  "Festival Celebration (Teej / Karwa Chauth / Diwali)",
] as const;

export const WEDDING_SERVICE_OPTIONS = [
  "Bridal Mehndi",
  "Wedding & Family Mehndi",
  "Engagement Mehndi",
  "Festival Mehndi",
  "Arabic Mehndi",
  "Rajasthani Mehndi",
  "Gujarati Mehndi",
  "Marwadi Mehndi",
  "Sparkle Mehndi",
  "Karwa Chauth Mehndi",
] as const;

export interface ContactEnquiryInput {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  area: string;
  eventDate?: string;
  guestCount?: string;
  requirements?: string;
  consent: boolean;
  websiteUrl?: string;
  turnstileToken?: string | null;
}

export interface BridalEnquiryInput {
  fullName: string;
  phone: string;
  email?: string;
  eventDate: string;
  eventLocation: string;
  city: string;
  venue?: string;
  eventType: string;
  bridalStyle: string;
  preferredDesign?: string;
  handCoverage: HandCoverageValue;
  feetMehndi: FeetMehndiValue;
  additionalFamilyBookings: boolean;
  guestCount?: string;
  budgetRange?: string;
  requirements?: string;
  consent: boolean;
  websiteUrl?: string;
  turnstileToken?: string | null;
}

export interface WeddingEnquiryInput {
  fullName: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  servicesRequired: string[];
  requirements?: string;
  consent: boolean;
  websiteUrl?: string;
  turnstileToken?: string | null;
}

export interface ValidatedEnquiryBase {
  customerName: string;
  phone: string;
  email: string | null;
  enquiryType: EnquiryType;
  serviceRequired: string;
  eventDate: string | null;
  eventLocation: string | null;
  city: string;
  venue: string | null;
  guestCount: number | null;
  budgetRange: string | null;
  requirements: string | null;
  bridalDetails: Record<string, string | boolean | number | string[] | null>;
  consentStatus: true;
}

export interface StoredEnquiryRecord extends ValidatedEnquiryBase {
  referenceCode: string;
  referenceImagePath: string | null;
  status: "new";
  createdAt: string;
}

/**
 * Strictly non-PII payload placed in the short-lived HttpOnly signed cookie
 * so `/thank-you` never exposes customer phone, email, or name in URLs.
 */
export interface EnquiryReceiptPayload {
  ref: string;
  type: EnquiryType;
  service: string;
  date: string | null;
  hasImage: boolean;
  issuedAt: number;
  exp: number;
}

export interface EnquiryApiSuccessResponse {
  ok: true;
  referenceCode: string;
  enquiryType: EnquiryType;
  storageMode: "supabase" | "local_private";
  emailStatus: "sent" | "unconfigured" | "failed";
}

export interface EnquiryApiErrorResponse {
  ok: false;
  code:
    | "CSRF_REJECTED"
    | "RATE_LIMITED"
    | "SPAM_DETECTED"
    | "CAPTCHA_FAILED"
    | "VALIDATION_ERROR"
    | "INVALID_FILE"
    | "DUPLICATE_ENQUIRY"
    | "SERVER_ERROR";
  message: string;
  fieldErrors?: FieldErrors;
}

export type EnquiryApiResponse =
  | EnquiryApiSuccessResponse
  | EnquiryApiErrorResponse;
