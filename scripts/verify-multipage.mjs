import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const SHOT_DIR =
  "/Users/vatsalyabhardwaj/.gemini/antigravity/brain/2a490dd2-8b55-4ac5-8fb9-ea36ab53aefa/multipage-screenshots";
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const ALL_ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/bridal-mehndi-design-varanasi",
  "/services/wedding-mehndi-varanasi",
  "/services/engagement-mehndi-varanasi",
  "/services/festival-mehndi-varanasi",
  "/services/arabic-mehndi-design-varanasi",
  "/services/rajasthani-mehndi-design-varanasi",
  "/services/gujarati-mehndi-design-varanasi",
  "/services/marwadi-mehndi-design-varanasi",
  "/services/sparkle-mehndi-design-varanasi",
  "/services/karwa-chauth-mehndi-varanasi",
  "/gallery",
  "/areas-we-serve",
  "/contact",
  "/faqs",
];

const LEGACY_SLUGS = [
  "bridal-mehndi-design-varanasi",
  "wedding-mehndi-varanasi",
  "engagement-mehndi-varanasi",
  "festival-mehndi-varanasi",
  "arabic-mehndi-design-varanasi",
  "rajasthani-mehndi-design-varanasi",
  "gujarati-mehndi-design-varanasi",
  "marwadi-mehndi-design-varanasi",
  "sparkle-mehndi-design-varanasi",
  "karwa-chauth-mehndi-varanasi",
];

const NEW_PAGES = ["/about", "/areas-we-serve", "/contact", "/faqs"];

fs.mkdirSync(SHOT_DIR, { recursive: true });

// Check 308 permanent redirects via fetch (manual redirect)
const redirectResults = [];
for (const slug of LEGACY_SLUGS) {
  const res = await fetch(`${BASE}/${slug}`, { redirect: "manual" });
  redirectResults.push({
    from: `/${slug}`,
    status: res.status,
    location: res.headers.get("location"),
  });
}

// Check sitemap.xml contains all 17 canonical routes
const sitemapText = await (await fetch(`${BASE}/sitemap.xml`)).text();
const sitemapLocs = Array.from(sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

const consoleErrors = [];
const pageErrors = [];
const routeResults = [];
const navChecks = [];
const overflowFailures = [];

try {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[desktop] ${m.text()}`); });
  page.on("pageerror", (e) => pageErrors.push(`[desktop] ${e.message}`));

  for (const route of ALL_ROUTES) {
    const res = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 30000 });
    const status = res?.status() ?? 0;

    // Confirm browser reload works cleanly
    if (NEW_PAGES.includes(route)) {
      await page.reload({ waitUntil: "networkidle" });
    }

    const meta = await page.evaluate(() => ({
      title: document.title,
      descLen: (document.querySelector('meta[name="description"]')?.getAttribute("content") || "").length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
      h1Count: document.querySelectorAll("h1").length,
      h1: document.querySelector("h1")?.textContent?.trim() || "",
      brokenImgs: Array.from(document.querySelectorAll("img"))
        .filter((img) => img.loading !== "lazy" && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.getAttribute("src")),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    routeResults.push({ route, status, ...meta });
    if (meta.scrollWidth > meta.innerWidth + 1) {
      overflowFailures.push({ route, width: 1440, scrollWidth: meta.scrollWidth, innerWidth: meta.innerWidth });
    }

    if (NEW_PAGES.includes(route)) {
      const slug = route.replace(/\//g, "");
      await page.screenshot({ path: path.join(SHOT_DIR, `desktop-${slug}.png`), fullPage: true });
    }
  }

  // Test clicking real top-level nav links from homepage
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  for (const [label, expectedPath] of [
    ["About", "/about"],
    ["Services", "/services"],
    ["Gallery", "/gallery"],
    ["Areas We Serve", "/areas-we-serve"],
    ["Contact", "/contact"],
  ]) {
    await page.locator("header nav").getByRole("link", { name: label, exact: true }).click();
    await page.waitForURL(`**${expectedPath}`);
    navChecks.push({ label, landedUrl: new URL(page.url()).pathname, ok: new URL(page.url()).pathname === expectedPath });
  }
  await ctx.close();

  // Mobile screenshots & overflow checks
  const mobCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1.5,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mob = await mobCtx.newPage();
  mob.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[mobile] ${m.text()}`); });
  mob.on("pageerror", (e) => pageErrors.push(`[mobile] ${e.message}`));

  for (const route of [...NEW_PAGES, "/services/bridal-mehndi-design-varanasi"]) {
    await mob.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    const ov = await mob.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    if (ov.scrollWidth > ov.innerWidth + 1) {
      overflowFailures.push({ route, width: 390, ...ov });
    }
    if (NEW_PAGES.includes(route)) {
      const slug = route.replace(/\//g, "");
      await mob.screenshot({ path: path.join(SHOT_DIR, `mobile-${slug}.png`), fullPage: true });
    }
  }
  await mobCtx.close();

  console.log(
    JSON.stringify(
      {
        totalRoutes: routeResults.length,
        non200: routeResults.filter((r) => r.status !== 200),
        uniqueTitles: new Set(routeResults.map((r) => r.title)).size,
        uniqueH1s: new Set(routeResults.map((r) => r.h1)).size,
        uniqueCanonicals: new Set(routeResults.map((r) => r.canonical)).size,
        brokenImages: routeResults.filter((r) => r.brokenImgs.length > 0),
        sitemapCount: sitemapLocs.length,
        redirectFailures: redirectResults.filter((r) => r.status !== 308 || !r.location?.startsWith("/services/")),
        navChecks,
        overflowFailures,
        consoleErrors,
        pageErrors,
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
