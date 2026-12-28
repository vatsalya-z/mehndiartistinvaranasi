import { describe, expect, it } from "vitest";
import { breakpoints, colors } from "@/design-system/tokens";
import { galleryShowcaseItems, mediaAssets } from "@/config/media";
import { heroFeaturedServices, serviceBlueprints } from "@/config/services";
import { BLUR_DATA_URL, IMAGE_SIZES, isSvgSource } from "@/lib/media/image";

describe("Phase 2 design tokens", () => {
  it("defines exact approved maroon, gold, warm ivory, and ink tokens", () => {
    expect(colors.maroon[800]).toBe("#651421");
    expect(colors.maroon[900]).toBe("#3F0B17");
    expect(colors.gold[500]).toBe("#C49A55");
    expect(colors.gold[300]).toBe("#E5C78E");
    expect(colors.ivory[50]).toBe("#FFF7EB");
    expect(colors.ivory[100]).toBe("#F7EBDD");
    expect(colors.ink[900]).toBe("#33231E");
    expect(colors.ink[500]).toBe("#806C60");
  });

  it("orders responsive breakpoints strictly ascending", () => {
    expect(breakpoints.xs).toBeLessThan(breakpoints.sm);
    expect(breakpoints.sm).toBeLessThan(breakpoints.md);
    expect(breakpoints.md).toBeLessThan(breakpoints.lg);
    expect(breakpoints.lg).toBeLessThan(breakpoints.xl);
    expect(breakpoints.xl).toBeLessThan(breakpoints["2xl"]);
  });
});

describe("Phase 2 services and media integrity", () => {
  it("defines all 10 service categories with 6 featured in the hero overlap strip", () => {
    expect(serviceBlueprints.length).toBe(10);
    expect(heroFeaturedServices.length).toBe(6);
    for (const service of serviceBlueprints) {
      expect(service.media.src).toMatch(/^\/images\/illustrative\/.+\.jpg$/);
      expect(service.media.isIllustrative).toBe(true);
    }
  });

  it("provides centralized illustrative gallery media assets", () => {
    expect(galleryShowcaseItems.length).toBeGreaterThanOrEqual(6);
    expect(mediaAssets.heroBride.isIllustrative).toBe(true);
    expect(mediaAssets.varanasiGhats.isIllustrative).toBe(true);
  });
});

describe("Media helpers", () => {
  it("provides responsive IMAGE_SIZES presets and inline SVG blur placeholder", () => {
    expect(IMAGE_SIZES.hero).toContain("100vw");
    expect(IMAGE_SIZES.galleryCard).toContain("33vw");
    expect(BLUR_DATA_URL.startsWith("data:image/svg+xml;base64,")).toBe(true);
  });

  it("detects SVG sources accurately for unoptimized Next Image handling", () => {
    expect(isSvgSource("/images/placeholders/bridal-frame.svg")).toBe(true);
    expect(isSvgSource("/images/illustrative/hero-bride.jpg")).toBe(false);
  });
});
