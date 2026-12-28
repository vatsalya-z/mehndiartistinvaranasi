import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const SHOT_DIR =
  "/Users/vatsalyabhardwaj/.gemini/antigravity/brain/2a490dd2-8b55-4ac5-8fb9-ea36ab53aefa/phase3-screenshots";
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const ROUTES = [
  "/",
  "/services",
  "/bridal-mehndi-design-varanasi",
  "/wedding-mehndi-varanasi",
  "/engagement-mehndi-varanasi",
  "/festival-mehndi-varanasi",
  "/arabic-mehndi-design-varanasi",
  "/rajasthani-mehndi-design-varanasi",
  "/gujarati-mehndi-design-varanasi",
  "/marwadi-mehndi-design-varanasi",
  "/sparkle-mehndi-design-varanasi",
  "/karwa-chauth-mehndi-varanasi",
];

const OVERFLOW_VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];
const OVERFLOW_SAMPLE_ROUTES = [
  "/services",
  "/bridal-mehndi-design-varanasi",
  "/arabic-mehndi-design-varanasi",
  "/rajasthani-mehndi-design-varanasi",
  "/karwa-chauth-mehndi-varanasi",
];

fs.mkdirSync(SHOT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

const consoleErrors = [];
const pageErrors = [];
const routeChecks = [];
const overflowFailures = [];

try {
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
  });
  const page = await desktopCtx.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[desktop] ${msg.text()}`);
  });
  page.on("pageerror", (err) => pageErrors.push(`[desktop] ${err.message}`));

  for (const route of ROUTES) {
    const res = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 30000 });
    const status = res?.status() ?? 0;

    const totalH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < totalH; y += 550) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(80);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    const seo = await page.evaluate(() => {
      const title = document.title;
      const desc = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
      const h1s = Array.from(document.querySelectorAll("h1")).map((el) => el.textContent?.trim());
      const jsonLdTypes = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((el) => {
        try { return JSON.parse(el.textContent || "{}")["@type"]; } catch { return "INVALID"; }
      });
      const imgs = Array.from(document.querySelectorAll("img"));
      const brokenImgs = imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
      return { title, descLen: desc.length, canonical, h1Count: h1s.length, h1: h1s[0] || "", jsonLdTypes, imgCount: imgs.length, brokenImgs };
    });

    routeChecks.push({ route, status, ...seo });

    if (route !== "/") {
      const fileSlug = route.replace(/\//g, "").trim();
      await page.screenshot({
        path: path.join(SHOT_DIR, `desktop-${fileSlug}.png`),
        fullPage: false,
      });
      if (["/services", "/bridal-mehndi-design-varanasi", "/arabic-mehndi-design-varanasi", "/rajasthani-mehndi-design-varanasi", "/karwa-chauth-mehndi-varanasi"].includes(route)) {
        await page.screenshot({
          path: path.join(SHOT_DIR, `desktop-full-${fileSlug}.png`),
          fullPage: true,
        });
      }
    }
  }

  // Interactive test on Bridal Mehndi page (FAQ accordion, lightbox, WhatsApp modal)
  await page.goto(`${BASE}/bridal-mehndi-design-varanasi`, { waitUntil: "networkidle" });
  const faqBtn = page.getByRole("button", { name: /Can I share my lehenga/i });
  await faqBtn.click();
  const faqExpanded = await faqBtn.getAttribute("aria-expanded");

  await page.getByRole("button", { name: /Inspect Crimson Bridal Hand Framing/i }).click();
  await page.waitForTimeout(180);
  const lightboxOpen = await page.getByRole("dialog").isVisible();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(120);

  await page.locator("main").getByRole("button", { name: /Book on WhatsApp/i }).first().click();
  await page.waitForTimeout(180);
  const whatsappModalOpen = await page.getByRole("dialog").isVisible();
  const hasPreparedMsg = await page.getByText(/Prepared Enquiry Message/i).isVisible();
  await page.keyboard.press("Escape");

  // Multi-viewport overflow matrix
  for (const route of OVERFLOW_SAMPLE_ROUTES) {
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    for (const w of OVERFLOW_VIEWPORTS) {
      await page.setViewportSize({ width: w, height: 844 });
      await page.waitForTimeout(60);
      const ov = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      if (ov.scrollWidth > ov.innerWidth + 1) {
        overflowFailures.push({ route, width: w, ...ov });
      }
    }
  }
  await desktopCtx.close();

  // Mobile screenshots (390x844 @1.5x)
  const mobCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1.5,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mobPage = await mobCtx.newPage();
  mobPage.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[mobile] ${msg.text()}`);
  });
  mobPage.on("pageerror", (err) => pageErrors.push(`[mobile] ${err.message}`));

  for (const route of ROUTES.slice(1)) {
    await mobPage.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 30000 });
    await mobPage.waitForTimeout(200);
    const fileSlug = route.replace(/\//g, "").trim();
    await mobPage.screenshot({
      path: path.join(SHOT_DIR, `mobile-${fileSlug}.png`),
      fullPage: false,
    });
  }
  await mobCtx.close();

  console.log(
    JSON.stringify(
      {
        totalRoutesTested: routeChecks.length,
        non200: routeChecks.filter((r) => r.status !== 200),
        uniqueTitles: new Set(routeChecks.map((r) => r.title)).size,
        uniqueH1s: new Set(routeChecks.map((r) => r.h1)).size,
        brokenImages: routeChecks.filter((r) => r.brokenImgs.length > 0),
        faqPagesWithSchema: routeChecks.filter((r) => r.jsonLdTypes.includes("FAQPage")).length,
        interactions: { faqExpanded, lightboxOpen, whatsappModalOpen, hasPreparedMsg },
        overflowFailures,
        consoleErrors,
        pageErrors,
        routeSummary: routeChecks.map((r) => ({
          route: r.route,
          status: r.status,
          h1Count: r.h1Count,
          canonical: r.canonical,
          jsonLdTypes: r.jsonLdTypes,
          imgCount: r.imgCount,
        })),
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
