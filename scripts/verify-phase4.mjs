import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const SHOT_DIR =
  "/Users/vatsalyabhardwaj/.gemini/antigravity/brain/2a490dd2-8b55-4ac5-8fb9-ea36ab53aefa/phase4-screenshots";
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const CATEGORIES = [
  "All Designs",
  "Bridal Mehndi",
  "Wedding Mehndi",
  "Engagement Mehndi",
  "Arabic Mehndi",
  "Rajasthani Mehndi",
  "Gujarati Mehndi",
  "Marwadi Mehndi",
  "Festival Mehndi",
  "Karwa Chauth Mehndi",
  "Traditional Mehndi",
];

const VIEWPORTS = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440];

fs.mkdirSync(SHOT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

const consoleErrors = [];
const pageErrors = [];
const overflowFailures = [];
const categoryResults = [];

try {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[desktop] ${m.text()}`); });
  page.on("pageerror", (e) => pageErrors.push(`[desktop] ${e.message}`));

  const res = await page.goto(`${BASE}/gallery`, { waitUntil: "networkidle", timeout: 30000 });
  const status = res?.status() ?? 0;

  const totalH = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < totalH; y += 500) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const seo = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
    h1Count: document.querySelectorAll("h1").length,
    h1: document.querySelector("h1")?.textContent?.trim() || "",
    jsonLdTypes: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) => {
      try { return JSON.parse(s.textContent || "{}")["@type"]; } catch { return "INVALID"; }
    }),
    imgCount: document.querySelectorAll("img").length,
    brokenImgs: Array.from(document.querySelectorAll("img"))
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute("src")),
  }));

  await page.screenshot({ path: path.join(SHOT_DIR, "desktop-gallery-fold.png"), fullPage: false });
  await page.screenshot({ path: path.join(SHOT_DIR, "desktop-gallery-full.png"), fullPage: true });

  // Test all 11 category filter buttons
  for (const label of CATEGORIES) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await page.waitForTimeout(80);
    const figCount = await page.locator("figure").count();
    categoryResults.push({ label, figCount });
  }

  // Test empty state ("Verified Studio Only") + reset
  await page.getByRole("button", { name: "Verified Studio Only" }).click();
  await page.waitForTimeout(100);
  const emptyHeadingVisible = await page.getByRole("heading", { name: /No Matching Designs Yet/i }).isVisible();
  await page.getByRole("button", { name: "View All Designs" }).click();
  await page.waitForTimeout(100);
  const resetCount = await page.locator("figure").count();

  // Test Lightbox open, next via ArrowRight, contextual Book Similar Design, Escape close
  await page.locator("figure button").first().click();
  await page.waitForTimeout(220);
  const dialogVisible = await page.getByRole("dialog").isVisible();
  const pos1 = await page.getByText(/Image 1 of 12/i).isVisible();
  await page.screenshot({ path: path.join(SHOT_DIR, "desktop-gallery-lightbox.png"), fullPage: false });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(150);
  const pos2 = await page.getByText(/Image 2 of 12/i).isVisible();
  await page.getByRole("dialog").getByRole("button", { name: /Book Similar Design/i }).click();
  await page.waitForTimeout(150);
  const enquiryMsgVisible = await page.getByText(/Prepared Enquiry Message/i).isVisible();
  await page.keyboard.press("Escape"); // close consultation modal
  await page.waitForTimeout(100);
  await page.keyboard.press("Escape"); // close lightbox
  await page.waitForTimeout(120);
  const closedCleanly = !(await page.getByRole("dialog").isVisible().catch(() => false));

  // Verify homepage & service links to /gallery work
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const homeGalleryLink = await page.getByRole("link", { name: /Explore Full Gallery/i }).getAttribute("href");
  await page.goto(`${BASE}/bridal-mehndi-design-varanasi`, { waitUntil: "networkidle" });
  const serviceGalleryLink = await page.getByRole("link", { name: "Gallery", exact: true }).first().getAttribute("href");

  // Multi-viewport overflow check on /gallery
  await page.goto(`${BASE}/gallery`, { waitUntil: "networkidle" });
  for (const w of VIEWPORTS) {
    await page.setViewportSize({ width: w, height: 844 });
    await page.waitForTimeout(80);
    const m = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    if (m.scrollWidth > m.innerWidth + 1) overflowFailures.push({ width: w, ...m });
  }
  await ctx.close();

  // Mobile capture (390x844 @1.5x)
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
  await mob.goto(`${BASE}/gallery`, { waitUntil: "networkidle", timeout: 30000 });
  const mobH = await mob.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < mobH; y += 420) {
    await mob.evaluate((pos) => window.scrollTo(0, pos), y);
    await mob.waitForTimeout(80);
  }
  await mob.evaluate(() => window.scrollTo(0, 0));
  await mob.waitForTimeout(250);
  await mob.screenshot({ path: path.join(SHOT_DIR, "mobile-gallery-fold.png"), fullPage: false });
  await mob.screenshot({ path: path.join(SHOT_DIR, "mobile-gallery-full.png"), fullPage: true });
  await mobCtx.close();

  console.log(
    JSON.stringify(
      {
        status,
        seo,
        categoryResults,
        emptyState: { emptyHeadingVisible, resetCount },
        lightbox: { dialogVisible, pos1, pos2, enquiryMsgVisible, closedCleanly },
        links: { homeGalleryLink, serviceGalleryLink },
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
