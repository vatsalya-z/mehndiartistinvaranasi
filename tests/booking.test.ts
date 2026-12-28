import { beforeEach, describe, expect, it } from "vitest";
import { sanitizeAnalyticsParams } from "@/lib/analytics/ga4";
import {
  checkRateLimit,
  createDuplicateFingerprint,
  createReceiptPayload,
  isDuplicateSubmission,
  isHoneypotTripped,
  recordSubmissionFingerprint,
  resetSecurityCachesForTests,
  signEnquiryReceipt,
  verifyEnquiryReceipt,
} from "@/lib/booking/security";
import {
  isValidEmail,
  isValidFutureOrTodayDate,
  MAX_REFERENCE_FILE_BYTES,
  normalizeIndianMobile,
  validateBridalEnquiry,
  validateBridalStep,
  validateContactEnquiry,
  validateReferenceFileMeta,
  validateWeddingEnquiry,
  verifyImageMagicBytes,
} from "@/lib/booking/validation";

const TEST_TODAY = "2026-12-27";

describe("Phase 06 booking validation", () => {
  it("normalizes valid Indian mobile formats and rejects invalid numbers", () => {
    expect(normalizeIndianMobile("9876543210")).toBe("+919876543210");
    expect(normalizeIndianMobile("+91 98765 43210")).toBe("+919876543210");
    expect(normalizeIndianMobile("098765-43210")).toBe("+919876543210");
    expect(normalizeIndianMobile("919876543210")).toBe("+919876543210");

    expect(normalizeIndianMobile("1234567890")).toBeNull();
    expect(normalizeIndianMobile("5876543210")).toBeNull();
    expect(normalizeIndianMobile("987654321")).toBeNull();
    expect(normalizeIndianMobile("")).toBeNull();
  });

  it("validates email addresses and rejects malformed inputs", () => {
    expect(isValidEmail("ananya@example.com")).toBe(true);
    expect(isValidEmail("bad-email")).toBe(false);
    expect(isValidEmail("a@b")).toBe(false);
  });

  it("rejects past event dates and accepts today or future dates within 2 years", () => {
    expect(isValidFutureOrTodayDate("2026-12-26", TEST_TODAY)).toBe(false);
    expect(isValidFutureOrTodayDate("2026-12-27", TEST_TODAY)).toBe(true);
    expect(isValidFutureOrTodayDate("2027-02-14", TEST_TODAY)).toBe(true);
    expect(isValidFutureOrTodayDate("2027-02-30", TEST_TODAY)).toBe(false);
    expect(isValidFutureOrTodayDate("2032-01-01", TEST_TODAY)).toBe(false);
  });

  it("validates contact enquiry fields and requires consent", () => {
    const invalid = validateContactEnquiry(
      {
        fullName: "A",
        phone: "12345",
        email: "wrong",
        service: "Bridal Mehndi",
        area: "Lanka",
        eventDate: "2026-12-01",
        consent: false,
      },
      TEST_TODAY
    );
    expect(invalid.valid).toBe(false);
    expect(invalid.errors.fullName).toBeDefined();
    expect(invalid.errors.phone).toBeDefined();
    expect(invalid.errors.email).toBeDefined();
    expect(invalid.errors.eventDate).toBeDefined();
    expect(invalid.errors.consent).toBeDefined();

    const valid = validateContactEnquiry(
      {
        fullName: "Test Bride",
        phone: "+91 98765 43210",
        email: "test@example.com",
        service: "Bridal Mehndi",
        area: "Sigra",
        eventDate: "2027-02-15",
        guestCount: "5",
        requirements: "Evening session preferred.",
        consent: true,
      },
      TEST_TODAY
    );
    expect(valid.valid).toBe(true);
    expect(valid.data?.phone).toBe("+919876543210");
    expect(valid.data?.guestCount).toBe(5);
  });

  it("validates 5-step bridal booking flow and conditional guest count", () => {
    const step1Errors = validateBridalStep(1, { fullName: "", phone: "" }, TEST_TODAY);
    expect(step1Errors.fullName).toBeDefined();
    expect(step1Errors.phone).toBeDefined();

    const step3MissingCount = validateBridalStep(
      3,
      {
        bridalStyle: "Traditional Bridal Mehndi",
        handCoverage: "full_hands",
        feetMehndi: "yes",
        additionalFamilyBookings: true,
        guestCount: "",
      },
      TEST_TODAY
    );
    expect(step3MissingCount.guestCount).toBeDefined();

    const valid = validateBridalEnquiry(
      {
        fullName: "Priya Test",
        phone: "9876543210",
        email: "priya@example.com",
        eventDate: "2027-03-10",
        eventLocation: "Lanka",
        city: "Varanasi",
        venue: "Test Banquet",
        eventType: "Wedding / Bridal Ceremony",
        bridalStyle: "Rajasthani Bridal Mehndi",
        preferredDesign: "Lotus and jaali",
        handCoverage: "full_hands",
        feetMehndi: "yes",
        additionalFamilyBookings: true,
        guestCount: "8",
        budgetRange: "Prefer to discuss during consultation",
        requirements: "Prefer natural henna aroma.",
        consent: true,
      },
      TEST_TODAY
    );
    expect(valid.valid).toBe(true);
    expect(valid.data?.enquiryType).toBe("bridal");
    expect(valid.data?.guestCount).toBe(8);
  });

  it("validates wedding group enquiry requiring at least one service", () => {
    const invalid = validateWeddingEnquiry(
      {
        fullName: "Planner Test",
        phone: "9876543210",
        eventType: "Wedding Family Mehndi",
        eventDate: "2027-01-20",
        eventLocation: "Cantt",
        guestCount: "0",
        servicesRequired: [],
        consent: true,
      },
      TEST_TODAY
    );
    expect(invalid.valid).toBe(false);
    expect(invalid.errors.guestCount).toBeDefined();
    expect(invalid.errors.servicesRequired).toBeDefined();

    const valid = validateWeddingEnquiry(
      {
        fullName: "Planner Test",
        phone: "9876543210",
        eventType: "Wedding Family Mehndi",
        eventDate: "2027-01-20",
        eventLocation: "Cantt",
        guestCount: "25",
        servicesRequired: ["Wedding & Family Mehndi", "Arabic Mehndi"],
        consent: true,
      },
      TEST_TODAY
    );
    expect(valid.valid).toBe(true);
    expect(valid.data?.serviceRequired).toContain("Arabic Mehndi");
  });

  it("validates reference image metadata and rejects spoofed magic bytes", () => {
    expect(
      validateReferenceFileMeta({
        name: "design.png",
        type: "image/png",
        size: 1024,
      }).valid
    ).toBe(true);

    expect(
      validateReferenceFileMeta({
        name: "shell.exe",
        type: "application/octet-stream",
        size: 1024,
      }).valid
    ).toBe(false);

    expect(
      validateReferenceFileMeta({
        name: "huge.jpg",
        type: "image/jpeg",
        size: MAX_REFERENCE_FILE_BYTES + 1,
      }).valid
    ).toBe(false);

    const pngHeader = new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);
    expect(verifyImageMagicBytes(pngHeader, "image/png")).toEqual({
      valid: true,
      extension: "png",
    });

    const jpegHeader = new Uint8Array([
      0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01,
    ]);
    expect(verifyImageMagicBytes(jpegHeader, "image/jpeg")).toEqual({
      valid: true,
      extension: "jpg",
    });

    const spoofed = new TextEncoder().encode("not an image file at all!");
    expect(verifyImageMagicBytes(spoofed, "image/jpeg").valid).toBe(false);
  });
});

describe("Phase 06 security & analytics utilities", () => {
  beforeEach(() => {
    resetSecurityCachesForTests();
  });

  it("detects tripped honeypot fields", () => {
    expect(isHoneypotTripped("")).toBe(false);
    expect(isHoneypotTripped("   ")).toBe(false);
    expect(isHoneypotTripped("https://spam.example")).toBe(true);
  });

  it("enforces sliding-window rate limiting", () => {
    const key = "127.0.0.1";
    for (let i = 0; i < 3; i += 1) {
      expect(checkRateLimit(key, { limit: 3, windowMs: 60_000, now: 1000 }).allowed).toBe(true);
    }
    const blocked = checkRateLimit(key, { limit: 3, windowMs: 60_000, now: 2000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("blocks duplicate submission fingerprints within window", () => {
    const fp = createDuplicateFingerprint({
      phone: "+919876543210",
      enquiryType: "bridal",
      eventDate: "2027-02-14",
      serviceRequired: "Traditional Bridal Mehndi",
    });
    expect(isDuplicateSubmission(fp, { now: 1000 })).toBe(false);
    recordSubmissionFingerprint(fp, { now: 1000 });
    expect(isDuplicateSubmission(fp, { now: 5000 })).toBe(true);
    expect(isDuplicateSubmission(fp, { windowMs: 1000, now: 5000 })).toBe(false);
  });

  it("signs, verifies, and rejects tampered or expired receipt cookies", () => {
    const payload = createReceiptPayload({
      ref: "MV-2026-ABCDEF",
      type: "bridal",
      service: "Traditional Bridal Mehndi",
      date: "2027-02-14",
      hasImage: true,
      ttlMs: 60_000,
      now: 1000,
    });
    const token = signEnquiryReceipt(payload);

    expect(verifyEnquiryReceipt(token, 2000)?.ref).toBe("MV-2026-ABCDEF");
    expect(verifyEnquiryReceipt(`${token}x`, 2000)).toBeNull();
    expect(verifyEnquiryReceipt(token, 100_000)).toBeNull();
    expect(verifyEnquiryReceipt(undefined, 2000)).toBeNull();
  });

  it("strips all PII keys from GA4 analytics payloads", () => {
    const sanitized = sanitizeAnalyticsParams({
      form_type: "bridal",
      step_number: 2,
      has_reference_image: true,
      fullName: "Secret Name",
      customer_name: "Secret",
      phone: "+919876543210",
      mobile: "9876543210",
      email: "private@example.com",
      venue: "Private Home",
      requirements: "Personal note",
      message: "Hello",
    });

    expect(sanitized).toEqual({
      form_type: "bridal",
      step_number: 2,
      has_reference_image: true,
    });
  });
});
