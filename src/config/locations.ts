import type { RouteStatus } from "./navigation";

export interface LocalContextRequirements {
  distinctLandmarks: string[];
  venueAndLogisticsContext: string | null;
  travelPolicyVerified: boolean;
  uniqueFaqCount: number;
  verifiedCaseStudyCount: number;
}

export interface LocationBlueprint {
  slug: string;
  name: string;
  tier: "primary" | "nearby";
  status: RouteStatus;
  district: string;
  state: string;
  targetIntent: string;
  localContext: LocalContextRequirements;
}

export interface LocationValidationResult {
  valid: boolean;
  reasons: string[];
}

export const MINIMUM_UNIQUE_LOCAL_FAQS = 3;
export const MINIMUM_DISTINCT_LANDMARKS = 2;

/**
 * Guard against thin/duplicate doorway pages. A location route must pass this
 * check before its status can be promoted from `planned` to `published`.
 */
export function validateLocationUniqueness(
  location: LocationBlueprint
): LocationValidationResult {
  const reasons: string[] = [];

  if (location.localContext.distinctLandmarks.length < MINIMUM_DISTINCT_LANDMARKS) {
    reasons.push(
      `Requires at least ${MINIMUM_DISTINCT_LANDMARKS} distinct local landmarks.`
    );
  }

  if (
    !location.localContext.venueAndLogisticsContext ||
    location.localContext.venueAndLogisticsContext.trim().length < 40
  ) {
    reasons.push(
      "Requires authentic, area-specific venue and arrival logistics context (>= 40 chars)."
    );
  }

  if (!location.localContext.travelPolicyVerified) {
    reasons.push("Requires client-verified travel/service availability policy.");
  }

  if (location.localContext.uniqueFaqCount < MINIMUM_UNIQUE_LOCAL_FAQS) {
    reasons.push(
      `Requires at least ${MINIMUM_UNIQUE_LOCAL_FAQS} unique, non-duplicated local FAQs.`
    );
  }

  if (location.localContext.verifiedCaseStudyCount < 1) {
    reasons.push("Requires at least 1 verified local photo/booking reference.");
  }

  return {
    valid: reasons.length === 0,
    reasons,
  };
}

/**
 * Initial 10 Varanasi localities for Phase 2 UI preview.
 * All remain `planned` until availability and anti-doorway content are
 * confirmed by the business owner in Phase 3+.
 */
export const locationBlueprints: LocationBlueprint[] = [
  {
    slug: "varanasi",
    name: "Varanasi",
    tier: "primary",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Primary city hub for bridal, wedding, and festive mehndi enquiries",
    localContext: {
      distinctLandmarks: ["Dashashwamedh Ghat", "Assi Ghat"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "lanka",
    name: "Lanka",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Residential and celebration bookings near the BHU corridor",
    localContext: {
      distinctLandmarks: ["BHU Main Gate", "Lanka Crossing"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "assi",
    name: "Assi",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Riverside guesthouse and boutique wedding mehndi coordination",
    localContext: {
      distinctLandmarks: ["Assi Ghat", "Ravidas Park"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "bhelupur",
    name: "Bhelupur",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Home-visit bridal and family henna requests across Bhelupur",
    localContext: {
      distinctLandmarks: ["Bhelupur Crossing", "Jawahar Nagar Colony"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "sigra",
    name: "Sigra",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Banquet hall and wedding hotel enquiries in central Sigra",
    localContext: {
      distinctLandmarks: ["Sigra Stadium Road", "Rathyatra Corridor"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "mahmoorganj",
    name: "Mahmoorganj",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Family function and bridal suite bookings in Mahmoorganj",
    localContext: {
      distinctLandmarks: ["Mahmoorganj Flyover", "Tulsipur Road"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "cantt",
    name: "Cantt (Cantonment)",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Hotel wedding venue and outstation-guest bridal bookings near Cantt",
    localContext: {
      distinctLandmarks: ["Varanasi Junction", "Cantonment Area"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "durgakund",
    name: "Durgakund",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Traditional wedding and festive henna bookings near Durgakund",
    localContext: {
      distinctLandmarks: ["Durga Mandir Road", "Tulsi Manas Mandir"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "sarnath",
    name: "Sarnath",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "Garden lawn and residential wedding bookings across Sarnath",
    localContext: {
      distinctLandmarks: ["Sarnath Museum Corridor", "Ashapur Crossing"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
  {
    slug: "ramnagar",
    name: "Ramnagar",
    tier: "nearby",
    status: "planned",
    district: "Varanasi",
    state: "Uttar Pradesh",
    targetIntent: "On-location celebration enquiries across the Ramnagar riverfront belt",
    localContext: {
      distinctLandmarks: ["Ramnagar Fort Road", "Shastri Bridge Approach"],
      venueAndLogisticsContext: null,
      travelPolicyVerified: false,
      uniqueFaqCount: 0,
      verifiedCaseStudyCount: 0,
    },
  },
];
