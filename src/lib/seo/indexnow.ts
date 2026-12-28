import { siteConfig } from "@/config/site";

export interface IndexNowResult {
  status: "submitted" | "unconfigured" | "skipped" | "failed";
  httpStatus?: number;
  submittedCount: number;
  rejectedCount: number;
  message: string;
}

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const DISALLOWED_PREFIXES = ["/api/", "/_next/", "/thank-you"];
const MAX_BATCH_SIZE = 10000;

export function isValidIndexNowKey(key: string | undefined): key is string {
  if (!key) return false;
  return /^[a-zA-Z0-9-]{8,128}$/.test(key.trim());
}

/**
 * Normalizes, deduplicates, and filters URLs so only canonical, same-host,
 * indexable public pages can ever be sent to IndexNow.
 */
export function filterIndexableUrls(urls: string[]): {
  accepted: string[];
  rejected: string[];
} {
  const canonicalOrigin = new URL(siteConfig.url).origin;
  const acceptedSet = new Set<string>();
  const rejected: string[] = [];

  for (const raw of urls) {
    if (typeof raw !== "string" || !raw.trim()) {
      rejected.push(String(raw));
      continue;
    }

    try {
      const candidate = raw.trim().startsWith("/")
        ? new URL(raw.trim(), canonicalOrigin)
        : new URL(raw.trim());

      if (candidate.origin !== canonicalOrigin) {
        rejected.push(raw);
        continue;
      }

      // Strip queries & hashes; normalize trailing slash (except root `/`)
      let pathname = candidate.pathname;
      if (pathname.length > 1) {
        pathname = pathname.replace(/\/+$/, "");
      }

      if (
        DISALLOWED_PREFIXES.some(
          (prefix) =>
            pathname === prefix.replace(/\/$/, "") || pathname.startsWith(prefix)
        )
      ) {
        rejected.push(raw);
        continue;
      }

      const normalized =
        pathname === "/" ? canonicalOrigin : `${canonicalOrigin}${pathname}`;
      acceptedSet.add(normalized);
    } catch {
      rejected.push(raw);
    }
  }

  return {
    accepted: Array.from(acceptedSet).slice(0, MAX_BATCH_SIZE),
    rejected,
  };
}

/**
 * Submits indexable canonical URLs to Bing IndexNow API.
 * Safe no-op (`"unconfigured"`) when `INDEXNOW_API_KEY` is missing.
 */
export async function submitIndexNowUrls(
  urls: string[],
  options?: { key?: string; fetchImpl?: typeof fetch; maxRetries?: number }
): Promise<IndexNowResult> {
  const key = (options?.key ?? process.env.INDEXNOW_API_KEY)?.trim();
  if (!isValidIndexNowKey(key)) {
    return {
      status: "unconfigured",
      submittedCount: 0,
      rejectedCount: urls.length,
      message: "INDEXNOW_API_KEY is not configured or invalid (8-128 alphanumeric/hyphen chars).",
    };
  }

  const { accepted, rejected } = filterIndexableUrls(urls);
  if (accepted.length === 0) {
    return {
      status: "skipped",
      submittedCount: 0,
      rejectedCount: rejected.length,
      message: "No valid indexable canonical URLs provided for IndexNow submission.",
    };
  }

  const host = new URL(siteConfig.url).host;
  const payload = {
    host,
    key,
    keyLocation: `${siteConfig.url}/indexnow-key.txt`,
    urlList: accepted,
  };

  const fetchFn = options?.fetchImpl ?? fetch;
  const maxRetries = options?.maxRetries ?? 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetchFn(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      });

      if (response.status >= 200 && response.status < 300) {
        return {
          status: "submitted",
          httpStatus: response.status,
          submittedCount: accepted.length,
          rejectedCount: rejected.length,
          message: `Submitted ${accepted.length} URL(s) to IndexNow.`,
        };
      }

      if (response.status >= 500 && attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
        continue;
      }

      return {
        status: "failed",
        httpStatus: response.status,
        submittedCount: 0,
        rejectedCount: rejected.length,
        message: `IndexNow API returned HTTP ${response.status}.`,
      };
    } catch (error) {
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
        continue;
      }
      return {
        status: "failed",
        submittedCount: 0,
        rejectedCount: rejected.length,
        message:
          error instanceof Error
            ? `IndexNow submission error: ${error.message}`
            : "Unknown IndexNow network error.",
      };
    }
  }

  return {
    status: "failed",
    submittedCount: 0,
    rejectedCount: rejected.length,
    message: "IndexNow submission exhausted retries.",
  };
}
