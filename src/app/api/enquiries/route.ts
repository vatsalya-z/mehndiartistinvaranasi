import { NextResponse } from "next/server";
import { sendEnquiryNotificationEmails } from "@/lib/booking/email";
import {
  checkRateLimit,
  createDuplicateFingerprint,
  createReceiptPayload,
  ENQUIRY_RECEIPT_COOKIE,
  generateReferenceCode,
  getClientIp,
  isDuplicateSubmission,
  isHoneypotTripped,
  recordSubmissionFingerprint,
  signEnquiryReceipt,
  verifySameOriginRequest,
  verifyTurnstileToken,
} from "@/lib/booking/security";
import {
  saveEnquiryLead,
  type ReferenceImageUploadData,
} from "@/lib/booking/storage";
import type {
  EnquiryApiErrorResponse,
  EnquiryApiSuccessResponse,
  EnquiryType,
  StoredEnquiryRecord,
} from "@/lib/booking/types";
import {
  validateBridalEnquiry,
  validateContactEnquiry,
  validateReferenceFileMeta,
  validateWeddingEnquiry,
  verifyImageMagicBytes,
  type AllowedReferenceMimeType,
} from "@/lib/booking/validation";

export const runtime = "nodejs";

function jsonError(
  body: EnquiryApiErrorResponse,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function parseBooleanFlag(value: unknown): boolean {
  if (value === true || value === "true" || value === "1" || value === "on") {
    return true;
  }
  return false;
}

export async function POST(request: Request) {
  // 1. CSRF / Same-Origin verification
  if (!verifySameOriginRequest(request)) {
    return jsonError(
      {
        ok: false,
        code: "CSRF_REJECTED",
        message: "Request origin could not be verified.",
      },
      403
    );
  }

  // 2. Per-IP sliding-window rate limiting
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonError(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many enquiries were submitted from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(rate.retryAfterSeconds) }
    );
  }

  // 3. Parse multipart/form-data or application/json
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  let rawFields: Record<string, unknown> = {};
  let uploadedFile: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          if (key === "referenceImage" && value.size > 0) {
            uploadedFile = value;
          }
          continue;
        }
        if (key === "servicesRequired") {
          const existing = Array.isArray(rawFields.servicesRequired)
            ? (rawFields.servicesRequired as string[])
            : [];
          existing.push(value);
          rawFields.servicesRequired = existing;
        } else {
          rawFields[key] = value;
        }
      }
      // Handle JSON-encoded servicesRequired if sent as a single string field
      if (typeof rawFields.servicesRequired === "string") {
        try {
          const parsed = JSON.parse(rawFields.servicesRequired);
          if (Array.isArray(parsed)) rawFields.servicesRequired = parsed;
        } catch {
          rawFields.servicesRequired = [rawFields.servicesRequired];
        }
      }
    } else {
      const body = await request.json();
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return jsonError(
          {
            ok: false,
            code: "VALIDATION_ERROR",
            message: "Invalid enquiry payload.",
          },
          400
        );
      }
      rawFields = body as Record<string, unknown>;
    }
  } catch {
    return jsonError(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Unable to parse the enquiry submission. Please try again.",
      },
      400
    );
  }

  // 4. Honeypot anti-spam check
  if (
    isHoneypotTripped(rawFields.websiteUrl) ||
    isHoneypotTripped(rawFields.website_url)
  ) {
    return jsonError(
      {
        ok: false,
        code: "SPAM_DETECTED",
        message: "Submission could not be accepted.",
      },
      400
    );
  }

  // 5. Optional Cloudflare Turnstile verification (active only when configured)
  const turnstileToken =
    typeof rawFields.turnstileToken === "string"
      ? rawFields.turnstileToken
      : null;
  const turnstileCheck = await verifyTurnstileToken(turnstileToken, clientIp);
  if (!turnstileCheck.ok) {
    return jsonError(
      {
        ok: false,
        code: "CAPTCHA_FAILED",
        message:
          turnstileCheck.error ?? "Security verification failed. Please try again.",
      },
      400
    );
  }

  // 6. Server-side validation based on enquiryType
  const enquiryTypeRaw = rawFields.enquiryType;
  const enquiryType: EnquiryType =
    enquiryTypeRaw === "bridal" || enquiryTypeRaw === "wedding_group"
      ? enquiryTypeRaw
      : "contact";

  const validation =
    enquiryType === "bridal"
      ? validateBridalEnquiry({
          fullName: String(rawFields.fullName ?? ""),
          phone: String(rawFields.phone ?? ""),
          email: rawFields.email ? String(rawFields.email) : "",
          eventDate: String(rawFields.eventDate ?? ""),
          eventLocation: String(rawFields.eventLocation ?? ""),
          city: String(rawFields.city ?? "Varanasi"),
          venue: rawFields.venue ? String(rawFields.venue) : "",
          eventType: String(rawFields.eventType ?? ""),
          bridalStyle: String(rawFields.bridalStyle ?? ""),
          preferredDesign: rawFields.preferredDesign
            ? String(rawFields.preferredDesign)
            : "",
          handCoverage: String(rawFields.handCoverage ?? "") as
            | "full_hands"
            | "half_hands"
            | "custom",
          feetMehndi: String(rawFields.feetMehndi ?? "") as
            | "yes"
            | "no"
            | "undecided",
          additionalFamilyBookings: parseBooleanFlag(
            rawFields.additionalFamilyBookings
          ),
          guestCount: rawFields.guestCount ? String(rawFields.guestCount) : "",
          budgetRange: rawFields.budgetRange
            ? String(rawFields.budgetRange)
            : "",
          requirements: rawFields.requirements
            ? String(rawFields.requirements)
            : "",
          consent: parseBooleanFlag(rawFields.consent),
        })
      : enquiryType === "wedding_group"
        ? validateWeddingEnquiry({
            fullName: String(rawFields.fullName ?? ""),
            phone: String(rawFields.phone ?? ""),
            email: rawFields.email ? String(rawFields.email) : "",
            eventType: String(rawFields.eventType ?? ""),
            eventDate: String(rawFields.eventDate ?? ""),
            eventLocation: String(rawFields.eventLocation ?? ""),
            guestCount: rawFields.guestCount
              ? String(rawFields.guestCount)
              : "",
            servicesRequired: Array.isArray(rawFields.servicesRequired)
              ? rawFields.servicesRequired.map((s) => String(s))
              : [],
            requirements: rawFields.requirements
              ? String(rawFields.requirements)
              : "",
            consent: parseBooleanFlag(rawFields.consent),
          })
        : validateContactEnquiry({
            fullName: String(rawFields.fullName ?? ""),
            phone: String(rawFields.phone ?? ""),
            email: rawFields.email ? String(rawFields.email) : "",
            service: String(rawFields.service ?? ""),
            area: String(rawFields.area ?? ""),
            eventDate: rawFields.eventDate ? String(rawFields.eventDate) : "",
            guestCount: rawFields.guestCount
              ? String(rawFields.guestCount)
              : "",
            requirements: rawFields.requirements
              ? String(rawFields.requirements)
              : "",
            consent: parseBooleanFlag(rawFields.consent),
          });

  if (!validation.valid || !validation.data) {
    return jsonError(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors: validation.errors,
      },
      400
    );
  }

  // 7. Validate optional reference image upload (extension + MIME + size + magic bytes)
  let imageUploadData: ReferenceImageUploadData | undefined;
  if (uploadedFile) {
    const metaCheck = validateReferenceFileMeta({
      name: uploadedFile.name,
      type: uploadedFile.type,
      size: uploadedFile.size,
    });
    if (!metaCheck.valid) {
      return jsonError(
        {
          ok: false,
          code: "INVALID_FILE",
          message: metaCheck.error ?? "Invalid reference image file.",
          fieldErrors: {
            referenceImage: metaCheck.error ?? "Invalid reference image file.",
          },
        },
        400
      );
    }

    const bytes = new Uint8Array(await uploadedFile.arrayBuffer());
    const magicCheck = verifyImageMagicBytes(bytes, uploadedFile.type);
    if (!magicCheck.valid || !magicCheck.extension) {
      return jsonError(
        {
          ok: false,
          code: "INVALID_FILE",
          message:
            "The uploaded file does not appear to be a valid JPG, PNG, or WebP image.",
          fieldErrors: {
            referenceImage:
              "Please select a genuine JPG, PNG, or WebP image file.",
          },
        },
        400
      );
    }

    imageUploadData = {
      bytes,
      mimeType: uploadedFile.type.toLowerCase() as AllowedReferenceMimeType,
      extension: magicCheck.extension,
    };
  }

  // 8. Prevent accidental duplicate submissions within 10 minutes
  const fingerprint = createDuplicateFingerprint({
    phone: validation.data.phone,
    enquiryType: validation.data.enquiryType,
    eventDate: validation.data.eventDate,
    serviceRequired: validation.data.serviceRequired,
  });

  if (isDuplicateSubmission(fingerprint)) {
    return jsonError(
      {
        ok: false,
        code: "DUPLICATE_ENQUIRY",
        message:
          "A matching enquiry was just received. Please wait a few minutes before submitting again, or reach out on WhatsApp if you need to update your details.",
      },
      409
    );
  }

  // 9. Persist lead record & optional private reference image
  const referenceCode = generateReferenceCode();
  const record: StoredEnquiryRecord = {
    ...validation.data,
    referenceCode,
    referenceImagePath: null,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  let saveResult;
  try {
    saveResult = await saveEnquiryLead(record, imageUploadData);
  } catch (error) {
    console.error("[enquiries] Failed to persist enquiry:", error instanceof Error ? error.message : "unknown");
    return jsonError(
      {
        ok: false,
        code: "SERVER_ERROR",
        message:
          "We could not save your enquiry right now. Please try again shortly or use WhatsApp.",
      },
      500
    );
  }

  recordSubmissionFingerprint(fingerprint);
  record.referenceImagePath = saveResult.referenceImagePath;

  // 10. Dispatch optional transactional email notifications (never fails saved lead)
  const emailResult = await sendEnquiryNotificationEmails(record);

  // 11. Issue short-lived HttpOnly HMAC-signed receipt cookie (zero PII in URL)
  const receiptPayload = createReceiptPayload({
    ref: referenceCode,
    type: record.enquiryType,
    service: record.serviceRequired,
    date: record.eventDate,
    hasImage: Boolean(saveResult.referenceImagePath),
  });
  const signedCookie = signEnquiryReceipt(receiptPayload);

  const responseBody: EnquiryApiSuccessResponse = {
    ok: true,
    referenceCode,
    enquiryType: record.enquiryType,
    storageMode: saveResult.storageMode,
    emailStatus: emailResult.status,
  };

  const response = NextResponse.json(responseBody, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });

  response.cookies.set(ENQUIRY_RECEIPT_COOKIE, signedCookie, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !request.url.startsWith("http://localhost") && !request.url.startsWith("http://127.0.0.1"),
    path: "/",
    maxAge: 900,
  });

  return response;
}
