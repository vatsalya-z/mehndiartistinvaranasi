import {
  FEET_MEHNDI_OPTIONS,
  HAND_COVERAGE_OPTIONS,
  type BridalEnquiryInput,
  type ContactEnquiryInput,
  type FeetMehndiValue,
  type FieldErrors,
  type HandCoverageValue,
  type ValidatedEnquiryBase,
  type WeddingEnquiryInput,
} from "./types";

export const MAX_REFERENCE_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_REFERENCE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const ALLOWED_REFERENCE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
] as const;

export type AllowedReferenceMimeType =
  (typeof ALLOWED_REFERENCE_MIME_TYPES)[number];

export interface ValidationResult<T> {
  valid: boolean;
  errors: FieldErrors;
  data?: T;
}

function cleanSingle(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function cleanMulti(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Returns today's date in YYYY-MM-DD format according to IST (Asia/Kolkata).
 */
export function getTodayIstDateString(now = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Normalizes and validates an Indian 10-digit mobile number.
 * Accepts formats such as `9876543210`, `+91 98765 43210`, `098765-43210`.
 * Returns `+91XXXXXXXXXX` when valid, otherwise `null`.
 */
export function normalizeIndianMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const compact = raw.replace(/[\s\-().]/g, "");
  let digits = compact;

  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return `+91${digits}`;
}

export function isValidEmail(raw: string): boolean {
  if (raw.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

export function isValidFutureOrTodayDate(
  dateStr: string,
  todayIst = getTodayIstDateString()
): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return false;

  const parsed = new Date(Date.UTC(y, m - 1, d));
  if (
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return false;
  }

  if (dateStr < todayIst) return false;

  const maxYear = Number(todayIst.slice(0, 4)) + 2;
  if (y > maxYear) return false;

  return true;
}

function parseOptionalGuestCount(raw: unknown): {
  value: number | null;
  error?: string;
} {
  if (raw === undefined || raw === null || raw === "") {
    return { value: null };
  }
  const str = String(raw).trim();
  if (!str) return { value: null };
  if (!/^\d+$/.test(str)) {
    return { value: null, error: "Please enter a valid whole number of guests." };
  }
  const num = Number(str);
  if (num < 1 || num > 500) {
    return { value: null, error: "Guest count must be between 1 and 500." };
  }
  return { value: num };
}

function isHandCoverage(value: unknown): value is HandCoverageValue {
  return HAND_COVERAGE_OPTIONS.some((opt) => opt.value === value);
}

function isFeetMehndi(value: unknown): value is FeetMehndiValue {
  return FEET_MEHNDI_OPTIONS.some((opt) => opt.value === value);
}

export function validateReferenceFileMeta(file: {
  name: string;
  type: string;
  size: number;
}): { valid: boolean; error?: string } {
  if (file.size <= 0) {
    return { valid: false, error: "The selected image file appears to be empty." };
  }
  if (file.size > MAX_REFERENCE_FILE_BYTES) {
    return {
      valid: false,
      error: "Reference image must be 5 MB or smaller.",
    };
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_REFERENCE_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasAllowedMime = ALLOWED_REFERENCE_MIME_TYPES.includes(
    file.type.toLowerCase() as AllowedReferenceMimeType
  );

  if (!hasAllowedExt || !hasAllowedMime) {
    return {
      valid: false,
      error: "Please upload a JPG, JPEG, PNG, or WebP image only.",
    };
  }

  return { valid: true };
}

/**
 * Inspects actual leading binary signatures (magic bytes) so renamed
 * executables or text files disguised as `.jpg`/`.png`/`.webp` are rejected.
 */
export function verifyImageMagicBytes(
  bytes: Uint8Array,
  declaredMimeType: string
): { valid: boolean; extension: "jpg" | "png" | "webp" | null } {
  const mime = declaredMimeType.toLowerCase();
  if (bytes.length < 12) {
    return { valid: false, extension: null };
  }

  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;
  const isWebp =
    bytes[0] === 0x52 && // R
    bytes[1] === 0x49 && // I
    bytes[2] === 0x46 && // F
    bytes[3] === 0x46 && // F
    bytes[8] === 0x57 && // W
    bytes[9] === 0x45 && // E
    bytes[10] === 0x42 && // B
    bytes[11] === 0x50; // P

  if (mime === "image/jpeg" && isJpeg) {
    return { valid: true, extension: "jpg" };
  }
  if (mime === "image/png" && isPng) {
    return { valid: true, extension: "png" };
  }
  if (mime === "image/webp" && isWebp) {
    return { valid: true, extension: "webp" };
  }

  return { valid: false, extension: null };
}

export function validateContactEnquiry(
  input: Partial<ContactEnquiryInput>,
  todayIst = getTodayIstDateString()
): ValidationResult<ValidatedEnquiryBase> {
  const errors: FieldErrors = {};

  const fullName = cleanSingle(input.fullName, 100);
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const phone = normalizeIndianMobile(input.phone);
  if (!phone) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  const emailRaw = cleanSingle(input.email, 120);
  if (emailRaw && !isValidEmail(emailRaw)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  const service = cleanSingle(input.service, 120);
  if (service.length < 2) {
    errors.service = "Please select a preferred mehndi service.";
  }

  const area = cleanSingle(input.area, 160);
  if (area.length < 2) {
    errors.area = "Please select or enter your locality in Varanasi.";
  }

  const eventDateRaw = cleanSingle(input.eventDate, 10);
  if (eventDateRaw && !isValidFutureOrTodayDate(eventDateRaw, todayIst)) {
    errors.eventDate =
      "Please select today or a future event date (within the next 2 years).";
  }

  const guestParsed = parseOptionalGuestCount(input.guestCount);
  if (guestParsed.error) {
    errors.guestCount = guestParsed.error;
  }

  const requirements = cleanMulti(input.requirements, 1500);
  if (typeof input.requirements === "string" && input.requirements.length > 1500) {
    errors.requirements = "Notes must be 1,500 characters or fewer.";
  }

  if (input.consent !== true) {
    errors.consent =
      "Please acknowledge that this is an enquiry and not a confirmed booking.";
  }

  if (Object.keys(errors).length > 0 || !phone) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      customerName: fullName,
      phone,
      email: emailRaw || null,
      enquiryType: "contact",
      serviceRequired: service,
      eventDate: eventDateRaw || null,
      eventLocation: area,
      city: "Varanasi",
      venue: null,
      guestCount: guestParsed.value,
      budgetRange: null,
      requirements: requirements || null,
      bridalDetails: {},
      consentStatus: true,
    },
  };
}

export function validateBridalStep(
  step: 1 | 2 | 3 | 4 | 5,
  input: Partial<BridalEnquiryInput>,
  todayIst = getTodayIstDateString()
): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 1 || step === 5) {
    const fullName = cleanSingle(input.fullName, 100);
    if (fullName.length < 2) {
      errors.fullName = "Please enter the bride or contact person's full name.";
    }
    if (!normalizeIndianMobile(input.phone)) {
      errors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    const emailRaw = cleanSingle(input.email, 120);
    if (emailRaw && !isValidEmail(emailRaw)) {
      errors.email = "Please enter a valid email address or leave it blank.";
    }
  }

  if (step === 2 || step === 5) {
    const eventDate = cleanSingle(input.eventDate, 10);
    if (!eventDate) {
      errors.eventDate = "Please select your wedding or event date.";
    } else if (!isValidFutureOrTodayDate(eventDate, todayIst)) {
      errors.eventDate =
        "Event date cannot be in the past. Please choose today or a future date.";
    }

    const eventLocation = cleanSingle(input.eventLocation, 160);
    if (eventLocation.length < 2) {
      errors.eventLocation = "Please enter the event locality or area.";
    }

    const city = cleanSingle(input.city, 80);
    if (city.length < 2) {
      errors.city = "Please enter your city.";
    }

    const eventType = cleanSingle(input.eventType, 100);
    if (eventType.length < 2) {
      errors.eventType = "Please select your event type.";
    }
  }

  if (step === 3 || step === 5) {
    const bridalStyle = cleanSingle(input.bridalStyle, 120);
    if (bridalStyle.length < 2) {
      errors.bridalStyle = "Please select a preferred bridal mehndi style.";
    }
    if (!isHandCoverage(input.handCoverage)) {
      errors.handCoverage = "Please select hand coverage preference.";
    }
    if (!isFeetMehndi(input.feetMehndi)) {
      errors.feetMehndi = "Please indicate whether feet mehndi is required.";
    }
    if (input.additionalFamilyBookings) {
      const guestParsed = parseOptionalGuestCount(input.guestCount);
      if (guestParsed.error) {
        errors.guestCount = guestParsed.error;
      } else if (guestParsed.value === null) {
        errors.guestCount =
          "Please estimate the number of additional family members.";
      }
    }
  }

  if (step === 4 || step === 5) {
    if (typeof input.requirements === "string" && input.requirements.length > 1500) {
      errors.requirements = "Special requirements must be 1,500 characters or fewer.";
    }
    if (
      typeof input.preferredDesign === "string" &&
      input.preferredDesign.length > 160
    ) {
      errors.preferredDesign = "Design preference must be 160 characters or fewer.";
    }
  }

  if (step === 5) {
    if (input.consent !== true) {
      errors.consent =
        "Please confirm you understand this is an enquiry and not a reserved booking.";
    }
  }

  return errors;
}

export function validateBridalEnquiry(
  input: Partial<BridalEnquiryInput>,
  todayIst = getTodayIstDateString()
): ValidationResult<ValidatedEnquiryBase> {
  const errors = validateBridalStep(5, input, todayIst);
  const phone = normalizeIndianMobile(input.phone);

  if (Object.keys(errors).length > 0 || !phone) {
    return { valid: false, errors };
  }

  const fullName = cleanSingle(input.fullName, 100);
  const emailRaw = cleanSingle(input.email, 120);
  const eventDate = cleanSingle(input.eventDate, 10);
  const eventLocation = cleanSingle(input.eventLocation, 160);
  const city = cleanSingle(input.city, 80);
  const venue = cleanSingle(input.venue, 160);
  const eventType = cleanSingle(input.eventType, 100);
  const bridalStyle = cleanSingle(input.bridalStyle, 120);
  const preferredDesign = cleanSingle(input.preferredDesign, 160);
  const budgetRange = cleanSingle(input.budgetRange, 80);
  const requirements = cleanMulti(input.requirements, 1500);
  const guestParsed = input.additionalFamilyBookings
    ? parseOptionalGuestCount(input.guestCount)
    : { value: null };

  return {
    valid: true,
    errors: {},
    data: {
      customerName: fullName,
      phone,
      email: emailRaw || null,
      enquiryType: "bridal",
      serviceRequired: bridalStyle,
      eventDate,
      eventLocation,
      city,
      venue: venue || null,
      guestCount: guestParsed.value,
      budgetRange: budgetRange || null,
      requirements: requirements || null,
      bridalDetails: {
        eventType,
        bridalStyle,
        preferredDesign: preferredDesign || null,
        handCoverage: input.handCoverage ?? "full_hands",
        feetMehndi: input.feetMehndi ?? "undecided",
        additionalFamilyBookings: Boolean(input.additionalFamilyBookings),
      },
      consentStatus: true,
    },
  };
}

export function validateWeddingEnquiry(
  input: Partial<WeddingEnquiryInput>,
  todayIst = getTodayIstDateString()
): ValidationResult<ValidatedEnquiryBase> {
  const errors: FieldErrors = {};

  const fullName = cleanSingle(input.fullName, 100);
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const phone = normalizeIndianMobile(input.phone);
  if (!phone) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  const emailRaw = cleanSingle(input.email, 120);
  if (emailRaw && !isValidEmail(emailRaw)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  const eventType = cleanSingle(input.eventType, 100);
  if (eventType.length < 2) {
    errors.eventType = "Please select an event type.";
  }

  const eventDate = cleanSingle(input.eventDate, 10);
  if (!eventDate) {
    errors.eventDate = "Please select your event date.";
  } else if (!isValidFutureOrTodayDate(eventDate, todayIst)) {
    errors.eventDate =
      "Event date cannot be in the past. Please choose today or a future date.";
  }

  const eventLocation = cleanSingle(input.eventLocation, 160);
  if (eventLocation.length < 2) {
    errors.eventLocation = "Please enter the event locality or venue area.";
  }

  const guestParsed = parseOptionalGuestCount(input.guestCount);
  if (guestParsed.error) {
    errors.guestCount = guestParsed.error;
  } else if (guestParsed.value === null) {
    errors.guestCount = "Please enter the estimated number of guests / hands.";
  }

  const services = Array.isArray(input.servicesRequired)
    ? input.servicesRequired
        .map((s) => cleanSingle(s, 80))
        .filter((s) => s.length > 0)
        .slice(0, 12)
    : [];

  if (services.length === 0) {
    errors.servicesRequired = "Please select at least one mehndi service.";
  }

  const requirements = cleanMulti(input.requirements, 1500);
  if (typeof input.requirements === "string" && input.requirements.length > 1500) {
    errors.requirements = "Additional requirements must be 1,500 characters or fewer.";
  }

  if (input.consent !== true) {
    errors.consent =
      "Please acknowledge that this enquiry does not confirm availability automatically.";
  }

  if (Object.keys(errors).length > 0 || !phone) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      customerName: fullName,
      phone,
      email: emailRaw || null,
      enquiryType: "wedding_group",
      serviceRequired: services.join(", ").slice(0, 240),
      eventDate,
      eventLocation,
      city: "Varanasi",
      venue: null,
      guestCount: guestParsed.value,
      budgetRange: null,
      requirements: requirements || null,
      bridalDetails: {
        eventType,
        servicesRequired: services,
      },
      consentStatus: true,
    },
  };
}
