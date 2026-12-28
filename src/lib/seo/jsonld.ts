import {
  businessContact,
  siteConfig,
  type BusinessContactConfig,
} from "@/config/site";
import { buildCanonicalUrl } from "./metadata";

export const SCHEMA_IDS = {
  website: `${siteConfig.url}/#website`,
  organization: `${siteConfig.url}/#organization`,
  business: `${siteConfig.url}/#business`,
} as const;

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface ServiceJsonLdInput {
  name: string;
  description: string;
  path: string;
  areaServed?: string;
}

export interface LocationServiceJsonLdInput {
  locationName: string;
  description: string;
  path: string;
}

export interface BlogListEntry {
  title: string;
  path: string;
  publishedAt: string;
}

/**
 * Escapes `<` to prevent script-tag breakouts when injecting JSON-LD.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    name: siteConfig.brandName,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { "@id": SCHEMA_IDS.business },
  };
}

export function buildOrganizationJsonLd(
  contact: BusinessContactConfig = businessContact
): Record<string, unknown> {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: siteConfig.brandName,
    url: siteConfig.url,
    logo: buildCanonicalUrl("/images/brand/social-profile-512.png"),
    areaServed: {
      "@type": "City",
      name: siteConfig.region.city,
    },
  };

  if (contact.phone.verified && contact.phone.value) {
    org.telephone = contact.phone.value;
  }
  if (contact.email.verified && contact.email.value) {
    org.email = contact.email.value;
  }
  if (
    contact.socialProfiles.verified &&
    contact.socialProfiles.value &&
    contact.socialProfiles.value.length > 0
  ) {
    org.sameAs = contact.socialProfiles.value;
  }

  return org;
}

/**
 * Generates LocalBusiness JSON-LD containing ONLY verified fields.
 * Strictly omits unverified phone, email, streetAddress, openingHours,
 * social profiles, aggregateRating, and reviews.
 */
export function buildLocalBusinessJsonLd(
  contact: BusinessContactConfig = businessContact
): Record<string, unknown> {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: siteConfig.region.city,
    addressRegion: siteConfig.region.state,
    addressCountry: siteConfig.region.countryCode,
  };

  if (contact.streetAddress.verified && contact.streetAddress.value) {
    address.streetAddress = contact.streetAddress.value;
  }
  if (contact.postalCode.verified && contact.postalCode.value) {
    address.postalCode = contact.postalCode.value;
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": SCHEMA_IDS.business,
    name: siteConfig.brandName,
    url: siteConfig.url,
    logo: buildCanonicalUrl("/images/brand/social-profile-512.png"),
    image: buildCanonicalUrl("/images/hero/hero-bridal-varanasi-royal.jpg"),
    address,
    areaServed: {
      "@type": "City",
      name: siteConfig.region.city,
    },
  };

  if (contact.phone.verified && contact.phone.value) {
    schema.telephone = contact.phone.value;
  }
  if (contact.email.verified && contact.email.value) {
    schema.email = contact.email.value;
  }
  if (
    contact.openingHours.verified &&
    contact.openingHours.value &&
    contact.openingHours.value.length > 0
  ) {
    schema.openingHours = contact.openingHours.value;
  }
  if (
    contact.socialProfiles.verified &&
    contact.socialProfiles.value &&
    contact.socialProfiles.value.length > 0
  ) {
    schema.sameAs = contact.socialProfiles.value;
  }
  if (contact.geo.verified && contact.geo.value) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: contact.geo.value.latitude,
      longitude: contact.geo.value.longitude,
    };
  }
  if (contact.aggregateRating.verified && contact.aggregateRating.value) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: contact.aggregateRating.value.ratingValue,
      reviewCount: contact.aggregateRating.value.reviewCount,
    };
  }

  return schema;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbEntry[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(
  input: ServiceJsonLdInput
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: buildCanonicalUrl(input.path),
    provider: { "@id": SCHEMA_IDS.business },
    areaServed: {
      "@type": "City",
      name: input.areaServed ?? siteConfig.region.city,
    },
  };
}

export function buildLocationServiceJsonLd(
  input: LocationServiceJsonLdInput
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Bridal & Occasion Mehndi Artistry",
    name: `Mehndi Artist in ${input.locationName}, Varanasi`,
    description: input.description,
    url: buildCanonicalUrl(input.path),
    provider: { "@id": SCHEMA_IDS.business },
    areaServed: {
      "@type": "Place",
      name: `${input.locationName}, Varanasi, Uttar Pradesh, India`,
    },
  };
}

export function buildBlogListJsonLd(
  posts: BlogListEntry[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `The Kashi Mehndi Journal — ${siteConfig.brandName}`,
    url: buildCanonicalUrl("/blog"),
    inLanguage: siteConfig.language,
    publisher: { "@id": SCHEMA_IDS.business },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: buildCanonicalUrl(post.path),
      datePublished: post.publishedAt,
      author: { "@id": SCHEMA_IDS.business },
    })),
  };
}
