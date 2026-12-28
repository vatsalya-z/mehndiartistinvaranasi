import { mediaAssets, type MediaAsset } from "./media";
import type { RouteStatus } from "./navigation";

export type ServiceCategory =
  | "bridal"
  | "wedding"
  | "engagement"
  | "festive"
  | "style";

export interface ServiceBlueprint {
  slug: string;
  href: `/${string}`;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  status: RouteStatus;
  /** Featured in the iconic 6-card hero-overlapping arched row. */
  heroOverlapFeatured: boolean;
  /** Concise editorial introduction — zero invented pricing or claims. */
  scopeSummary: string;
  plannedSeoFocus: string;
  requiredMediaSlots: string[];
  media: MediaAsset;
}

/**
 * All 10 published Phase 3 mehndi service categories linked directly to their
 * dedicated static landing pages.
 */
export const serviceBlueprints: ServiceBlueprint[] = [
  {
    slug: "bridal-mehndi-design-varanasi",
    href: "/services/bridal-mehndi-design-varanasi",
    title: "Bridal Mehndi",
    shortTitle: "Bridal\nMehndi",
    category: "bridal",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Intricate full-hand and foot bridal artistry planned around your outfit motifs and wedding rituals.",
    plannedSeoFocus: "bridal mehndi artist in Varanasi",
    requiredMediaSlots: ["hero-bridal-detail", "full-arm-front", "full-arm-back"],
    media: mediaAssets.bridalMehndi,
  },
  {
    slug: "wedding-mehndi-varanasi",
    href: "/services/wedding-mehndi-varanasi",
    title: "Wedding & Family Mehndi",
    shortTitle: "Wedding &\nFamily Mehndi",
    category: "wedding",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Coordinated mehndi sessions for mothers, sisters, and wedding guests at homes and banquet venues.",
    plannedSeoFocus: "wedding family mehndi artist Varanasi",
    requiredMediaSlots: ["family-group-frame", "guest-palm-pair"],
    media: mediaAssets.weddingFamilyMehndi,
  },
  {
    slug: "engagement-mehndi-varanasi",
    href: "/services/engagement-mehndi-varanasi",
    title: "Engagement Mehndi",
    shortTitle: "Engagement\nMehndi",
    category: "engagement",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Elegant ring-ceremony and subtle couple motifs tailored to modern engagement ensembles.",
    plannedSeoFocus: "engagement mehndi artist Varanasi",
    requiredMediaSlots: ["couple-motif-closeup", "engagement-palm"],
    media: mediaAssets.engagementMehndi,
  },
  {
    slug: "festival-mehndi-varanasi",
    href: "/services/festival-mehndi-varanasi",
    title: "Festival Mehndi",
    shortTitle: "Festival\nMehndi",
    category: "festive",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Graceful seasonal patterns for Teej, Diwali, Raksha Bandhan, and auspicious family gatherings.",
    plannedSeoFocus: "festive mehndi service Varanasi",
    requiredMediaSlots: ["festive-palm-mandala", "seasonal-accent"],
    media: mediaAssets.festivalMehndi,
  },
  {
    slug: "arabic-mehndi-design-varanasi",
    href: "/services/arabic-mehndi-design-varanasi",
    title: "Arabic Mehndi",
    shortTitle: "Arabic\nMehndi",
    category: "style",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Flowing floral bel trails and negative-space strokes for a refined contemporary silhouette.",
    plannedSeoFocus: "Arabic mehndi designer Varanasi",
    requiredMediaSlots: ["floral-bel-trail", "back-hand-minimalist"],
    media: mediaAssets.arabicMehndi,
  },
  {
    slug: "rajasthani-mehndi-design-varanasi",
    href: "/services/rajasthani-mehndi-design-varanasi",
    title: "Rajasthani Mehndi",
    shortTitle: "Rajasthani &\nTraditional Designs",
    category: "style",
    status: "published",
    heroOverlapFeatured: true,
    scopeSummary:
      "Heritage architectural arches, jaali lattices, and classic royal motifs inspired by Indian craft.",
    plannedSeoFocus: "traditional Rajasthani mehndi Varanasi",
    requiredMediaSlots: ["jaali-pattern-detail", "heritage-arch-motif"],
    media: mediaAssets.rajasthaniMehndi,
  },
  {
    slug: "gujarati-mehndi-design-varanasi",
    href: "/services/gujarati-mehndi-design-varanasi",
    title: "Gujarati Mehndi",
    shortTitle: "Gujarati\nMehndi",
    category: "style",
    status: "published",
    heroOverlapFeatured: false,
    scopeSummary:
      "Layered paisley, mango, and delicate symmetrical patterns bringing festive warmth to palms.",
    plannedSeoFocus: "Gujarati mehndi artist Varanasi",
    requiredMediaSlots: ["gujarati-paisley-detail", "symmetrical-palms"],
    media: mediaAssets.gujaratiMehndi,
  },
  {
    slug: "marwadi-mehndi-design-varanasi",
    href: "/services/marwadi-mehndi-design-varanasi",
    title: "Marwadi Mehndi",
    shortTitle: "Marwadi\nMehndi",
    category: "style",
    status: "published",
    heroOverlapFeatured: false,
    scopeSummary:
      "Dense full-coverage traditional artwork celebrated for rich depth and intricate storytelling bands.",
    plannedSeoFocus: "Marwadi bridal mehndi Varanasi",
    requiredMediaSlots: ["marwadi-dense-coverage", "elbow-length-detail"],
    media: mediaAssets.marwadiMehndi,
  },
  {
    slug: "sparkle-mehndi-design-varanasi",
    href: "/services/sparkle-mehndi-design-varanasi",
    title: "Sparkle Mehndi",
    shortTitle: "Sparkle\nMehndi",
    category: "style",
    status: "published",
    heroOverlapFeatured: false,
    scopeSummary:
      "Subtle shimmer accents and jewel-toned detailing paired with clean floral outlines for receptions.",
    plannedSeoFocus: "sparkle mehndi design Varanasi",
    requiredMediaSlots: ["reception-shimmer-hand", "accent-wrist-detail"],
    media: mediaAssets.sparkleMehndi,
  },
  {
    slug: "karwa-chauth-mehndi-varanasi",
    href: "/services/karwa-chauth-mehndi-varanasi",
    title: "Karwa Chauth Mehndi",
    shortTitle: "Karwa Chauth\nMehndi",
    category: "festive",
    status: "published",
    heroOverlapFeatured: false,
    scopeSummary:
      "Timeless auspicious palm mandalas and fine floral bands designed specially for Karwa Chauth.",
    plannedSeoFocus: "Karwa Chauth mehndi artist Varanasi",
    requiredMediaSlots: ["karwa-chauth-palm", "festive-bangle-pair"],
    media: mediaAssets.karwaChauthMehndi,
  },
];

export const heroFeaturedServices = serviceBlueprints.filter(
  (s) => s.heroOverlapFeatured
);
export const extendedServices = serviceBlueprints.filter(
  (s) => !s.heroOverlapFeatured
);
