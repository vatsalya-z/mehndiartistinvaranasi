import crypto from "node:crypto";
import type { EnquiryReceiptPayload } from "./types";

export const ENQUIRY_RECEIPT_COOKIE = "mv_enquiry_receipt";
const RECEIPT_TTL_MS = 15 * 60 * 1000;
const DEFAULT_RATE_LIMIT = 8;
const DEFAULT_RATE_WINDOW_MS = 10 * 60 * 1000;
const DEFAULT_DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const rateLimitStore = new Map<string, number[]>();
const duplicateStore = new Map<string, number>();

// Ephemeral fallback strictly for local dev/test when ENQUIRY_TOKEN_SECRET is unset.
// Set ENQUIRY_TOKEN_SECRET in production so signatures survive across instances/restarts.
const globalForSecret = globalThis as typeof globalThis & {
  __mvEnquiryFallbackSecret?: string;
};

function getSigningSecret(): string {
  const envSecret = process.env.ENQUIRY_TOKEN_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!globalForSecret.__mvEnquiryFallbackSecret) {
    globalForSecret.__mvEnquiryFallbackSecret = crypto
      .randomBytes(32)
      .toString("hex");
  }
  return globalForSecret.__mvEnquiryFallbackSecret;
}

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isHoneypotTripped(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "local";
}

export function verifySameOriginRequest(request: Request): boolean {
  const expectedHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    ?.trim()
    .toLowerCase();

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return Boolean(expectedHost) && originHost === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      return Boolean(expectedHost) && refererHost === expectedHost;
    } catch {
      return false;
    }
  }

  // Allow direct same-server / test requests without browser Origin/Referer headers
  // when Sec-Fetch-Site is absent or same-origin.
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "none") {
    return false;
  }
  return true;
}

export function checkRateLimit(
  clientKey: string,
  options?: { limit?: number; windowMs?: number; now?: number }
): { allowed: boolean; retryAfterSeconds: number } {
  const limit = options?.limit ?? DEFAULT_RATE_LIMIT;
  const windowMs = options?.windowMs ?? DEFAULT_RATE_WINDOW_MS;
  const now = options?.now ?? Date.now();
  const cutoff = now - windowMs;

  const existing = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => ts > cutoff
  );

  if (existing.length >= limit) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    rateLimitStore.set(clientKey, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  rateLimitStore.set(clientKey, existing);

  // Light cleanup to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, fresh);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function createDuplicateFingerprint(input: {
  phone: string;
  enquiryType: string;
  eventDate: string | null;
  serviceRequired: string;
}): string {
  const raw = [
    input.phone,
    input.enquiryType,
    input.eventDate ?? "no-date",
    input.serviceRequired.toLowerCase(),
  ].join("|");
  return crypto.createHash("sha256").update(raw).digest("hex");
}

export function isDuplicateSubmission(
  fingerprint: string,
  options?: { windowMs?: number; now?: number }
): boolean {
  const windowMs = options?.windowMs ?? DEFAULT_DUPLICATE_WINDOW_MS;
  const now = options?.now ?? Date.now();
  const prev = duplicateStore.get(fingerprint);
  return typeof prev === "number" && now - prev < windowMs;
}

export function recordSubmissionFingerprint(
  fingerprint: string,
  options?: { windowMs?: number; now?: number }
): void {
  const windowMs = options?.windowMs ?? DEFAULT_DUPLICATE_WINDOW_MS;
  const now = options?.now ?? Date.now();
  duplicateStore.set(fingerprint, now);

  if (duplicateStore.size > 1000) {
    for (const [key, ts] of duplicateStore.entries()) {
      if (now - ts >= windowMs) duplicateStore.delete(key);
    }
  }
}

export function resetSecurityCachesForTests(): void {
  rateLimitStore.clear();
  duplicateStore.clear();
}

export async function verifyTurnstileToken(
  token: string | null | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }

  if (!token || !token.trim()) {
    return {
      ok: false,
      error: "Please complete the security verification check before submitting.",
    };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    if (remoteIp && remoteIp !== "local") {
      body.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    if (!res.ok) {
      return {
        ok: false,
        error: "Unable to verify security check. Please try again.",
      };
    }

    const result = (await res.json()) as { success?: boolean };
    if (!result.success) {
      return {
        ok: false,
        error: "Security verification did not pass. Please try again.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Security verification service could not be reached. Please try again.",
    };
  }
}

export function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `MV-${year}-${suffix}`;
}

export function createReceiptPayload(params: {
  ref: string;
  type: EnquiryReceiptPayload["type"];
  service: string;
  date: string | null;
  hasImage: boolean;
  ttlMs?: number;
  now?: number;
}): EnquiryReceiptPayload {
  const now = params.now ?? Date.now();
  return {
    ref: params.ref,
    type: params.type,
    service: sanitizeSingleLine(params.service, 100),
    date: params.date,
    hasImage: params.hasImage,
    issuedAt: now,
    exp: now + (params.ttlMs ?? RECEIPT_TTL_MS),
  };
}

export function signEnquiryReceipt(payload: EnquiryReceiptPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyEnquiryReceipt(
  token: string | undefined | null,
  now = Date.now()
): EnquiryReceiptPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as Partial<EnquiryReceiptPayload>;

    if (
      typeof parsed.ref !== "string" ||
      !/^MV-\d{4}-[A-F0-9]{6}$/.test(parsed.ref) ||
      (parsed.type !== "contact" &&
        parsed.type !== "bridal" &&
        parsed.type !== "wedding_group") ||
      typeof parsed.service !== "string" ||
      typeof parsed.hasImage !== "boolean" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= now
    ) {
      return null;
    }

    return {
      ref: parsed.ref,
      type: parsed.type,
      service: parsed.service,
      date: typeof parsed.date === "string" ? parsed.date : null,
      hasImage: parsed.hasImage,
      issuedAt: typeof parsed.issuedAt === "number" ? parsed.issuedAt : now,
      exp: parsed.exp,
    };
  } catch {
    return null;
  }
}
