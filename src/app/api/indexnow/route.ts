import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  isValidIndexNowKey,
  submitIndexNowUrls,
} from "@/lib/seo/indexnow";
import { buildCanonicalUrl } from "@/lib/seo/metadata";
import { getPublishedRoutes } from "@/lib/seo/routes";

export const dynamic = "force-dynamic";

function isAuthorized(authHeader: string | null, token: string): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const provided = authHeader.slice(7).trim();
  const a = Buffer.from(provided);
  const b = Buffer.from(token);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const apiKey = process.env.INDEXNOW_API_KEY?.trim();
  const adminToken = process.env.INDEXNOW_ADMIN_TOKEN?.trim();

  if (!isValidIndexNowKey(apiKey) || !adminToken) {
    return NextResponse.json(
      {
        ok: false,
        status: "unconfigured",
        message:
          "Configure INDEXNOW_API_KEY and INDEXNOW_ADMIN_TOKEN in server environment variables before invoking IndexNow.",
      },
      { status: 503 }
    );
  }

  if (!isAuthorized(request.headers.get("authorization"), adminToken)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: { urls?: unknown; submitAllPublished?: unknown };
  try {
    body = (await request.json()) as {
      urls?: unknown;
      submitAllPublished?: unknown;
    };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const urls: string[] = body.submitAllPublished
    ? getPublishedRoutes().map((r) => buildCanonicalUrl(r.path))
    : Array.isArray(body.urls)
      ? body.urls.filter((u): u is string => typeof u === "string")
      : [];

  if (urls.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Provide either non-empty `urls: string[]` or `submitAllPublished: true`.",
      },
      { status: 400 }
    );
  }

  const result = await submitIndexNowUrls(urls, { key: apiKey });
  const httpCode =
    result.status === "submitted"
      ? 200
      : result.status === "skipped"
        ? 400
        : 502;

  return NextResponse.json({ ok: result.status === "submitted", ...result }, { status: httpCode });
}
