import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const URL = process.env.PREVIEW_URL || "http://127.0.0.1:3000";
const ARTIFACT_DIR =
  "/Users/vatsalyabhardwaj/.gemini/antigravity/brain/2a490dd2-8b55-4ac5-8fb9-ea36ab53aefa";
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const VIEWPORTS = [
  { width: 320, height: 640, mobile: true },
  { width: 360, height: 740, mobile: true },
  { width: 375, height: 812, mobile: true },
  { width: 390, height: 844, mobile: true },
  { width: 414, height: 896, mobile: true },
  { width: 430, height: 932, mobile: true },
  { width: 768, height: 1024, mobile: false },
  { width: 1024, height: 768, mobile: false },
  { width: 1280, height: 800, mobile: false },
  { width: 1440, height: 900, mobile: false },
  { width: 1920, height: 1080, mobile: false },
];

fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

const consoleErrors = [];
const pageErrors = [];
const overflowReport = [];

try {
  // Desktop captures (1440px @2x)
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 1024 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  const desktopPage = await desktopCtx.newPage();
  desktopPage.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[desktop] ${msg.text()}`);
  });
  desktopPage.on("pageerror", (err) => pageErrors.push(`[desktop] ${err.message}`));

  await desktopPage.goto(URL, { waitUntil: "networkidle", timeout: 30000 });
  await desktopPage.waitForTimeout(800);

  // Trigger lazy images by scrolling smoothly through page once
  const totalHeight = await desktopPage.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < totalHeight; y += 500) {
    await desktopPage.evaluate((pos) => window.scrollTo(0, pos), y);
    await desktopPage.waitForTimeout(120);
  }
  await desktopPage.evaluate(() => window.scrollTo(0, 0));
  await desktopPage.waitForTimeout(600);

  const desktopImages = await desktopPage.evaluate(() =>
    Array.from(document.querySelectorAll("img")).map((img) => ({
      src: img.getAttribute("src"),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    }))
  );
  const brokenDesktop = desktopImages.filter((i) => !i.complete || i.naturalWidth === 0);

  await desktopPage.screenshot({
    path: path.join(ARTIFACT_DIR, "phase2-desktop-fold.png"),
    fullPage: false,
  });
  await desktopPage.screenshot({
    path: path.join(ARTIFACT_DIR, "phase2-desktop-full.png"),
    fullPage: true,
  });

  // Check overflow across all required desktop/tablet/mobile viewports
  for (const vp of VIEWPORTS) {
    await desktopPage.setViewportSize({ width: vp.width, height: vp.height });
    await desktopPage.waitForTimeout(150);
    const metrics = await desktopPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    }));
    overflowReport.push({ viewport: `${vp.width}x${vp.height}`, ...metrics });
  }
  await desktopCtx.close();

  // Mobile captures (390x844 @2x touch)
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const mobilePage = await mobileCtx.newPage();
  mobilePage.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[mobile] ${msg.text()}`);
  });
  mobilePage.on("pageerror", (err) => pageErrors.push(`[mobile] ${err.message}`));

  await mobilePage.goto(URL, { waitUntil: "networkidle", timeout: 30000 });
  await mobilePage.waitForTimeout(800);
  const mobHeight = await mobilePage.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < mobHeight; y += 400) {
    await mobilePage.evaluate((pos) => window.scrollTo(0, pos), y);
    await mobilePage.waitForTimeout(120);
  }
  await mobilePage.evaluate(() => window.scrollTo(0, 0));
  await mobilePage.waitForTimeout(500);

  await mobilePage.screenshot({
    path: path.join(ARTIFACT_DIR, "phase2-mobile-fold.png"),
    fullPage: false,
  });
  await mobilePage.screenshot({
    path: path.join(ARTIFACT_DIR, "phase2-mobile-full.png"),
    fullPage: true,
  });

  // Also test interactive gallery lightbox + WhatsApp consultation modal
  await mobilePage.getByRole("button", { name: /Open WhatsApp booking enquiry/i }).click();
  await mobilePage.waitForTimeout(250);
  const modalVisible = await mobilePage.getByRole("dialog").isVisible();
  await mobilePage.keyboard.press("Escape");
  await mobilePage.waitForTimeout(150);

  await mobileCtx.close();

  console.log(
    JSON.stringify(
      {
        desktopImageCount: desktopImages.length,
        brokenDesktop,
        consoleErrors,
        pageErrors,
        modalVisible,
        overflowReport,
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
