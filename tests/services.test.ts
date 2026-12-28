import { describe, expect, it } from "vitest";
import { getRelatedServices, servicePages } from "@/data/services";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo/jsonld";

const EXPECTED_PATHS = [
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
];

describe("Phase 3 service landing pages integrity", () => {
  it("contains all 10 exact requested lowercase URLs", () => {
    expect(servicePages.map((s) => s.path)).toEqual(EXPECTED_PATHS);
  });

  it("uses unique metaTitle, metaDescription, h1, and hero image for every service", () => {
    expect(new Set(servicePages.map((s) => s.metaTitle)).size).toBe(10);
    expect(new Set(servicePages.map((s) => s.metaDescription)).size).toBe(10);
    expect(new Set(servicePages.map((s) => s.h1)).size).toBe(10);
    expect(new Set(servicePages.map((s) => s.heroImage.src)).size).toBe(10);
  });

  it("ensures every FAQ question across all 10 service pages is unique", () => {
    const allQuestions = servicePages.flatMap((s) => s.faqs.map((f) => f.question));
    expect(allQuestions.length).toBeGreaterThanOrEqual(40);
    expect(new Set(allQuestions).size).toBe(allQuestions.length);
  });

  it("maps 3-4 valid contextual related services on every page", () => {
    for (const service of servicePages) {
      const related = getRelatedServices(service);
      expect(related.length).toBeGreaterThanOrEqual(3);
      expect(related.length).toBeLessThanOrEqual(4);
      expect(related.some((r) => r.slug === service.slug)).toBe(false);
    }
  });

  it("generates clean Service and BreadcrumbList JSON-LD with zero fake ratings or prices", () => {
    for (const service of servicePages) {
      const schema = buildServiceJsonLd({
        name: `${service.name} in Varanasi`,
        description: service.metaDescription,
        path: service.path,
      });
      expect(schema["@type"]).toBe("Service");
      expect(schema.offers).toBeUndefined();
      expect(schema.aggregateRating).toBeUndefined();
      expect(schema.review).toBeUndefined();

      const breadcrumbs = buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path: service.path },
      ]);
      expect(breadcrumbs["@type"]).toBe("BreadcrumbList");
    }
  });
});
