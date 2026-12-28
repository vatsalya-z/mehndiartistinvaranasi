/**
 * Post-deploy helper to notify Bing IndexNow of all published canonical URLs
 * (or specific paths passed as CLI args).
 *
 * Required env vars:
 *   SITE_URL (defaults to https://mehndiartistinvaranasi.co.in)
 *   INDEXNOW_ADMIN_TOKEN
 *
 * Usage:
 *   INDEXNOW_ADMIN_TOKEN=... node scripts/submit-indexnow.mjs
 *   INDEXNOW_ADMIN_TOKEN=... node scripts/submit-indexnow.mjs /blog /services
 */
const siteUrl = (process.env.SITE_URL || "https://mehndiartistinvaranasi.co.in").replace(/\/+$/, "");
const token = process.env.INDEXNOW_ADMIN_TOKEN?.trim();

if (!token) {
  console.error("Missing INDEXNOW_ADMIN_TOKEN environment variable.");
  process.exit(1);
}

const args = process.argv.slice(2);
const payload =
  args.length > 0
    ? { urls: args.map((p) => (p.startsWith("http") ? p : `${siteUrl}${p.startsWith("/") ? p : `/${p}`}`)) }
    : { submitAllPublished: true };

const res = await fetch(`${siteUrl}/api/indexnow`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(payload),
});

const data = await res.json();
console.log(JSON.stringify({ httpStatus: res.status, ...data }, null, 2));
if (!res.ok) process.exit(1);
