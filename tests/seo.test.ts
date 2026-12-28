import { describe, expect, it } from "vitest";
import {
  locationBlueprints,
  validateLocationUniqueness,
  type LocationBlueprint,
} from "@/config/locations";
import { businessContact, siteConfig } from "@/config/site";
import { buildLocalBusinessJsonLd, serializeJsonLd } from "@/lib/seo/jsonld";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo/metadata";
import { footerQuickLinks, primaryNav } from "@/config/navigation";
import { getPublishedRoutes } from "@/lib/seo/routes";

describe("Canonical URL normalization", () => {
  it("returns root origin without trailing slash", () => {
    expect(buildCanonicalUrl("/")).toBe(siteConfig.url);
    expect(buildCanonicalUrl("")).toBe(siteConfig.url);
  });

  it("normalizes nested paths and strips trailing slashes, queries, and hashes", () => {
    expect(buildCanonicalUrl("/services/bridal-mehndi/")).toBe(
      `${siteConfig.url}/services/bridal-mehndi`
    );
    expect(buildCanonicalUrl("locations/varanasi/?ref=nav#top")).toBe(
      `${siteConfig.url}/locations/varanasi`
    );
  });
});

describe("Page metadata builder", () => {
  it("sets canonical, en_IN OpenGraph locale, and indexable robots by default", () => {
    const metadata = createPageMetadata({
      title: "Bridal Mehndi",
      description: "Test description",
      path: "/services/bridal-mehndi",
    });

    expect(metadata.alternates?.canonical).toBe(
      `${siteConfig.url}/services/bridal-mehndi`
    );
    expect(metadata.openGraph?.locale).toBe("en_IN");
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
  });

  it("supports noIndex cleanly", () => {
    const metadata = createPageMetadata({ noIndex: true });
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });
});

describe("LocalBusiness JSON-LD verification guard", () => {
  it("strictly omits unverified contact details, ratings, and reviews", () => {
    const schema = buildLocalBusinessJsonLd(businessContact);

    expect(schema["@type"]).toBe("HealthAndBeautyBusiness");
    expect(schema.telephone).toBeUndefined();
    expect(schema.email).toBeUndefined();
    expect(schema.openingHours).toBeUndefined();
    expect(schema.sameAs).toBeUndefined();
    expect(schema.aggregateRating).toBeUndefined();
    expect(schema.review).toBeUndefined();

    const address = schema.address as Record<string, unknown>;
    expect(address.streetAddress).toBeUndefined();
    expect(address.postalCode).toBeUndefined();
    expect(address.addressLocality).toBe("Varanasi");
  });

  it("escapes < characters during JSON-LD serialization", () => {
    const output = serializeJsonLd({ name: "Safe </script> Test" });
    expect(output).not.toContain("</script>");
    expect(output).toContain("\\u003c/script>");
  });
});

describe("Anti-doorway Varanasi locations", () => {
  it("lists all 10 initial Varanasi localities and gates publishing until verified", () => {
    expect(locationBlueprints.length).toBe(10);
    for (const location of locationBlueprints) {
      const result = validateLocationUniqueness(location);
      expect(result.valid).toBe(false);
      expect(result.reasons.length).toBeGreaterThan(0);
    }
  });

  it("accepts a genuinely differentiated location blueprint", () => {
    const validLocation: LocationBlueprint = {
      slug: "varanasi",
      name: "Varanasi",
      tier: "primary",
      status: "planned",
      district: "Varanasi",
      state: "Uttar Pradesh",
      targetIntent: "Primary bridal hub",
      localContext: {
        distinctLandmarks: ["Dashashwamedh Ghat", "Assi Ghat"],
        venueAndLogisticsContext:
          "Early-morning arrival coordination for heritage ghat properties and Sigra banquet venues with narrow lane access.",
        travelPolicyVerified: true,
        uniqueFaqCount: 4,
        verifiedCaseStudyCount: 2,
      },
    };

    expect(validateLocationUniqueness(validLocation)).toEqual({
      valid: true,
      reasons: [],
    });
  });
});

describe("Published routes registry (Multi-Page Architecture)", () => {
  it("emits all 19 independent canonical routes and excludes /thank-you", () => {
    const published = getPublishedRoutes();
    const paths = published.map((r) => r.path);
    expect(published.length).toBe(19);
    expect(paths).toContain("/");
    expect(paths).toContain("/about");
    expect(paths).toContain("/services");
    expect(paths).toContain("/services/bridal-mehndi-design-varanasi");
    expect(paths).toContain("/gallery");
    expect(paths).toContain("/areas-we-serve");
    expect(paths).toContain("/contact");
    expect(paths).toContain("/book-bridal-mehndi");
    expect(paths).toContain("/wedding-enquiry");
    expect(paths).toContain("/faqs");
    expect(paths).not.toContain("/thank-you");
  });

  it("uses real independent routes (no hash-only links) in global header and footer", () => {
    for (const item of [...primaryNav, ...footerQuickLinks]) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.href).not.toContain("#");
    }
  });
});
