import { describe, expect, it } from "vitest";
import {
  buildSimilarDesignMessage,
  filterGalleryItems,
  GALLERY_CATEGORIES,
  galleryItems,
  getFeaturedGalleryItems,
} from "@/data/gallery";
import { servicePages } from "@/data/services";

describe("Phase 4 gallery data & authenticity integrity", () => {
  it("defines all 11 required gallery categories", () => {
    expect(GALLERY_CATEGORIES.map((c) => c.label)).toEqual([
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
    ]);
  });

  it("uses unique IDs and unique WebP image paths with zero duplicates", () => {
    expect(new Set(galleryItems.map((i) => i.id)).size).toBe(galleryItems.length);
    expect(new Set(galleryItems.map((i) => i.image)).size).toBe(galleryItems.length);
    for (const item of galleryItems) {
      expect(item.image).toMatch(/^\/images\/gallery\/.+\.webp$/);
      expect(item.width).toBeGreaterThan(0);
      expect(item.height).toBeGreaterThan(0);
      expect(item.alt.length).toBeGreaterThan(15);
      expect(item.attribution.length).toBeGreaterThan(10);
      expect(item.portfolioVerified).toBe(false);
      expect(item.sourceType).toBe("licensed-illustrative");
      expect(servicePages.some((s) => s.path === item.relatedServicePath)).toBe(true);
    }
  });

  it("returns featured items for homepage integration", () => {
    const featured = getFeaturedGalleryItems();
    expect(featured.length).toBeGreaterThanOrEqual(6);
  });

  it("filters every category accurately and returns empty state for verified-only", () => {
    expect(filterGalleryItems("all").length).toBe(galleryItems.length);
    for (const category of GALLERY_CATEGORIES.filter((c) => c.slug !== "all")) {
      const matched = filterGalleryItems(category.slug);
      expect(matched.length).toBeGreaterThanOrEqual(1);
      expect(matched.every((i) => i.category === category.slug)).toBe(true);
    }
    expect(filterGalleryItems("all", true)).toEqual([]);
  });

  it("builds contextual WhatsApp message referencing item title and ID", () => {
    const msg = buildSimilarDesignMessage(galleryItems[0]!);
    expect(msg).toContain(galleryItems[0]!.title);
    expect(msg).toContain(galleryItems[0]!.id);
    expect(msg).toContain("customized");
  });
});
