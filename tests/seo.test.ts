import { describe, expect, it } from "vitest";
import {
  locationBlueprints,
  validateLocationUniqueness,
  type LocationBlueprint,
} from "@/config/locations";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { businessContact, siteConfig } from "@/config/site";
import { sanitizeAnalyticsParams } from "@/lib/analytics/ga4";
import { filterIndexableUrls, submitIndexNowUrls } from "@/lib/seo/indexnow";
import {
  buildBlogListJsonLd,
  buildLocalBusinessJsonLd,
  buildLocationServiceJsonLd,
  buildServiceJsonLd,
  buildWebSiteJsonLd,
  SCHEMA_IDS,
  serializeJsonLd,
} from "@/lib/seo/jsonld";
import { buildLlmsFullTxt, buildLlmsTxt } from "@/lib/seo/llms";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo/metadata";
import { footerQuickLinks, footerServiceAreas, primaryNav } from "@/config/navigation";
import { blogPosts, getAllBlogSlugs } from "@/data/blog";
import { getAllLocationSlugs, getLocationBySlug, locationsData } from "@/data/locations";
import { getServiceBySlug } from "@/data/services";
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
  it("emits all 36 independent canonical routes (including 10 locations & 7 blog routes) and excludes /thank-you", () => {
    const published = getPublishedRoutes();
    const paths = published.map((r) => r.path);
    expect(published.length).toBe(36);
    expect(paths).toContain("/");
    expect(paths).toContain("/about");
    expect(paths).toContain("/services");
    expect(paths).toContain("/services/bridal-mehndi-design-varanasi");
    expect(paths).toContain("/gallery");
    expect(paths).toContain("/areas-we-serve");
    for (const slug of getAllLocationSlugs()) {
      expect(paths).toContain(`/areas-we-serve/${slug}`);
    }
    expect(paths).toContain("/blog");
    for (const slug of getAllBlogSlugs()) {
      expect(paths).toContain(`/blog/${slug}`);
    }
    expect(paths).toContain("/contact");
    expect(paths).toContain("/book-bridal-mehndi");
    expect(paths).toContain("/wedding-enquiry");
    expect(paths).toContain("/faqs");
    expect(paths).not.toContain("/thank-you");
  });

  it("includes /blog in primaryNav and footerQuickLinks", () => {
    expect(primaryNav.some((item) => item.href === "/blog")).toBe(true);
    expect(footerQuickLinks.some((item) => item.href === "/blog")).toBe(true);
  });

  it("ensures all 6 blog posts have unique metadata and valid service/location links", () => {
    const slugs = new Set(blogPosts.map((p) => p.slug));
    const titles = new Set(blogPosts.map((p) => p.seoTitle));
    const descs = new Set(blogPosts.map((p) => p.metaDescription));

    expect(blogPosts.length).toBe(6);
    expect(slugs.size).toBe(6);
    expect(titles.size).toBe(6);
    expect(descs.size).toBe(6);

    for (const post of blogPosts) {
      expect(post.sections.length).toBeGreaterThanOrEqual(3);
      for (const sSlug of post.relatedServiceSlugs) {
        expect(getServiceBySlug(sSlug)).toBeDefined();
      }
      for (const lSlug of post.relatedLocationSlugs) {
        expect(getLocationBySlug(lSlug)).toBeDefined();
      }
    }
  });

  it("uses real independent routes (no hash-only links) in global header, Areas dropdown, and footer", () => {
    const areasNav = primaryNav.find((item) => item.href === "/areas-we-serve");
    expect(areasNav?.dropdown?.length).toBe(11);
    for (const item of [
      ...primaryNav,
      ...footerQuickLinks,
      ...footerServiceAreas,
      ...(areasNav?.dropdown ?? []),
    ]) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.href).not.toContain("#");
    }
  });

  it("ensures all 10 location detail pages have unique metadata and valid cross-links", () => {
    const slugs = new Set(locationsData.map((l) => l.slug));
    const titles = new Set(locationsData.map((l) => l.seoTitle));
    const descs = new Set(locationsData.map((l) => l.metaDescription));

    expect(locationsData.length).toBe(10);
    expect(slugs.size).toBe(10);
    expect(titles.size).toBe(10);
    expect(descs.size).toBe(10);

    for (const loc of locationsData) {
      expect(loc.faqs.length).toBeGreaterThanOrEqual(3);
      for (const sSlug of loc.recommendedServiceSlugs) {
        expect(getServiceBySlug(sSlug)).toBeDefined();
      }
      for (const nSlug of loc.nearbyLocationSlugs) {
        expect(slugs.has(nSlug)).toBe(true);
      }
    }
  });
});

describe("Technical SEO, AEO, GEO & IndexNow system", () => {
  it("allows static rendering assets in robots.txt and disallows private/noindex routes", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    const wildcard = rules.find((r) => r.userAgent === "*");
    expect(wildcard).toBeDefined();
    expect(wildcard?.allow).toBe("/");
    expect(wildcard?.disallow).toContain("/api/");
    expect(wildcard?.disallow).toContain("/thank-you");
    expect(wildcard?.disallow).not.toContain("/_next/");
    expect(config.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
  });

  it("emits 36 unique canonical URLs with stable lastModified dates in sitemap.xml", () => {
    const entries = sitemap();
    const urls = new Set(entries.map((e) => e.url));
    expect(entries.length).toBe(36);
    expect(urls.size).toBe(36);
    expect(urls.has(`${siteConfig.url}/thank-you`)).toBe(false);
    for (const entry of entries) {
      expect(entry.url.startsWith(siteConfig.url)).toBe(true);
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("connects JSON-LD entities via deterministic @id links", () => {
    const website = buildWebSiteJsonLd();
    const service = buildServiceJsonLd({
      name: "Bridal Mehndi",
      description: "Bridal henna in Varanasi",
      path: "/services/bridal-mehndi-design-varanasi",
    });
    const locService = buildLocationServiceJsonLd({
      locationName: "Lanka",
      description: "Lanka mehndi service",
      path: "/areas-we-serve/lanka",
    });
    const blog = buildBlogListJsonLd(blogPosts);

    expect(website["@id"]).toBe(SCHEMA_IDS.website);
    expect(website.publisher).toEqual({ "@id": SCHEMA_IDS.business });
    expect(service.provider).toEqual({ "@id": SCHEMA_IDS.business });
    expect(locService.provider).toEqual({ "@id": SCHEMA_IDS.business });
    expect(blog.publisher).toEqual({ "@id": SCHEMA_IDS.business });
  });

  it("builds valid /llms.txt and /llms-full.txt referencing all services, locations, and blog posts", () => {
    const shortDoc = buildLlmsTxt();
    const fullDoc = buildLlmsFullTxt();

    expect(shortDoc).toContain(`# ${siteConfig.brandName}`);
    expect(shortDoc).toContain(`${siteConfig.url}/sitemap.xml`);
    expect(fullDoc).toContain("Detailed Service Catalog (10 Services)");
    for (const slug of getAllLocationSlugs()) {
      expect(shortDoc).toContain(`${siteConfig.url}/areas-we-serve/${slug}`);
      expect(fullDoc).toContain(`${siteConfig.url}/areas-we-serve/${slug}`);
    }
    for (const slug of getAllBlogSlugs()) {
      expect(shortDoc).toContain(`${siteConfig.url}/blog/${slug}`);
      expect(fullDoc).toContain(`${siteConfig.url}/blog/${slug}`);
    }
  });

  it("filters IndexNow URLs strictly to same-host indexable canonicals and handles missing key safely", async () => {
    const { accepted, rejected } = filterIndexableUrls([
      "/",
      "/services/bridal-mehndi-design-varanasi/",
      `${siteConfig.url}/services/bridal-mehndi-design-varanasi?utm=test#top`,
      "https://evil.example.com/spam",
      "/thank-you",
      "/api/enquiries",
      "/_next/static/chunk.js",
    ]);

    expect(accepted).toEqual([
      siteConfig.url,
      `${siteConfig.url}/services/bridal-mehndi-design-varanasi`,
    ]);
    expect(rejected.length).toBe(4);

    const res = await submitIndexNowUrls(["/services"], { key: "" });
    expect(res.status).toBe("unconfigured");
    expect(res.submittedCount).toBe(0);
  });

  it("strips PII keys from GA4 analytics parameters", () => {
    const clean = sanitizeAnalyticsParams({
      page_path: "/blog",
      page_title: "Mehndi Blog",
      customer_name: "Priya",
      phone: "9999999999",
      email: "test@example.com",
      notes: "private message",
    });

    expect(clean).toEqual({
      page_path: "/blog",
      page_title: "Mehndi Blog",
    });
  });

  it("prevents duplicate brand-name suffixes in createPageMetadata titles", () => {
    const branded = createPageMetadata({
      title: "About Mehndi Artist in Varanasi | Our Craft",
      path: "/about",
    });
    expect(branded.title).toEqual({
      absolute: "About Mehndi Artist in Varanasi | Our Craft",
    });

    const plain = createPageMetadata({
      title: "Mehndi Design Gallery",
      path: "/gallery",
    });
    expect(plain.title).toBe("Mehndi Design Gallery");
  });

  it("mirrors booking_form_success and contact clicks to standard GA4 events without PII", async () => {
    const { trackEvent } = await import("@/lib/analytics/ga4");
    const dispatched: Array<{ eventName: string; params: Record<string, unknown> }> = [];
    const mockWin = {
      gtag: (cmd: string, name: string, params: Record<string, unknown>) => {
        if (cmd === "event") dispatched.push({ eventName: name, params });
      },
      dataLayer: [] as unknown[],
      dispatchEvent: () => true,
    };
    const prevWindow = (globalThis as { window?: unknown }).window;
    (globalThis as { window?: unknown }).window = mockWin;
    try {
      trackEvent("booking_form_success", {
        form_type: "bridal",
        customer_name: "Secret",
      });
      trackEvent("whatsapp_click", {
        source_location: "header",
        phone: "9999999999",
      });
    } finally {
      (globalThis as { window?: unknown }).window = prevWindow;
    }

    expect(dispatched.map((e) => e.eventName)).toEqual([
      "booking_form_success",
      "generate_lead",
      "whatsapp_click",
      "contact_click",
    ]);
    for (const ev of dispatched) {
      expect(ev.params).not.toHaveProperty("customer_name");
      expect(ev.params).not.toHaveProperty("phone");
    }
    expect(dispatched[3].params).toMatchObject({ enquiry_type: "whatsapp" });
  });
});
