/**
 * Core site identity & regional targeting configuration.
 *
 * IMPORTANT: Do NOT invent phone numbers, email addresses, street addresses,
 * opening hours, years of experience, client counts, reviews, or social links.
 * Keep unverified fields explicitly `null` and `verified: false` until the
 * business owner provides confirmed data in Phase 2.
 */

export interface VerifiedField<T> {
  value: T | null;
  verified: boolean;
}

export interface BusinessContactConfig {
  phone: VerifiedField<string>;
  whatsapp: VerifiedField<string>;
  email: VerifiedField<string>;
  streetAddress: VerifiedField<string>;
  postalCode: VerifiedField<string>;
  openingHours: VerifiedField<string[]>;
  socialProfiles: VerifiedField<string[]>;
  geo: VerifiedField<{ latitude: number; longitude: number }>;
  aggregateRating: VerifiedField<{ ratingValue: number; reviewCount: number }>;
}

export const siteConfig = {
  brandName: "Mehndi Artist in Varanasi",
  domain: "mehndiartistinvaranasi.co.in",
  url: "https://mehndiartistinvaranasi.co.in",
  locale: "en_IN",
  language: "en-IN",
  currency: "INR",
  region: {
    city: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    countryCode: "IN",
  },
  phase: 1 as const,
  defaultTitle: "Mehndi Artist in Varanasi | Bridal & Luxury Henna Artistry",
  titleTemplate: "%s | Mehndi Artist in Varanasi",
  defaultDescription:
    "Luxury bridal, wedding, engagement, Arabic, Rajasthani, Marwadi, Gujarati, sparkle, and Karwa Chauth mehndi artistry serving Varanasi, Uttar Pradesh.",
  themeColor: "#3B0A16",
  backgroundColor: "#F7F1E3",
} as const;

export const businessContact: BusinessContactConfig = {
  phone: { value: null, verified: false },
  whatsapp: { value: null, verified: false },
  email: { value: null, verified: false },
  streetAddress: { value: null, verified: false },
  postalCode: { value: null, verified: false },
  openingHours: { value: null, verified: false },
  socialProfiles: { value: null, verified: false },
  geo: { value: null, verified: false },
  aggregateRating: { value: null, verified: false },
};
