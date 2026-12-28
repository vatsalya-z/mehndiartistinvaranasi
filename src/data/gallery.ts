export type GalleryCategorySlug =
  | "all"
  | "bridal"
  | "wedding"
  | "engagement"
  | "arabic"
  | "rajasthani"
  | "gujarati"
  | "marwadi"
  | "festival"
  | "karwa-chauth"
  | "traditional";

export type GallerySourceType = "studio-portfolio" | "licensed-illustrative";

export interface GalleryCategoryDefinition {
  slug: GalleryCategorySlug;
  label: string;
  servicePath: string | null;
}

export interface GalleryPortfolioItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategorySlug, "all">;
  categoryLabel: string;
  image: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  featured: boolean;
  sourceType: GallerySourceType;
  attribution: string;
  portfolioVerified: boolean;
  objectPosition?: string;
  relatedServicePath: string;
}

export const GALLERY_CATEGORIES: GalleryCategoryDefinition[] = [
  { slug: "all", label: "All Designs", servicePath: "/services" },
  { slug: "bridal", label: "Bridal Mehndi", servicePath: "/services/bridal-mehndi-design-varanasi" },
  { slug: "wedding", label: "Wedding Mehndi", servicePath: "/services/wedding-mehndi-varanasi" },
  { slug: "engagement", label: "Engagement Mehndi", servicePath: "/services/engagement-mehndi-varanasi" },
  { slug: "arabic", label: "Arabic Mehndi", servicePath: "/services/arabic-mehndi-design-varanasi" },
  { slug: "rajasthani", label: "Rajasthani Mehndi", servicePath: "/services/rajasthani-mehndi-design-varanasi" },
  { slug: "gujarati", label: "Gujarati Mehndi", servicePath: "/services/gujarati-mehndi-design-varanasi" },
  { slug: "marwadi", label: "Marwadi Mehndi", servicePath: "/services/marwadi-mehndi-design-varanasi" },
  { slug: "festival", label: "Festival Mehndi", servicePath: "/services/festival-mehndi-varanasi" },
  { slug: "karwa-chauth", label: "Karwa Chauth Mehndi", servicePath: "/services/karwa-chauth-mehndi-varanasi" },
  { slug: "traditional", label: "Traditional Mehndi", servicePath: "/services/rajasthani-mehndi-design-varanasi" },
];

/**
 * Centralized gallery & portfolio registry (CMS/database-ready).
 * All current entries are verified, properly licensed illustrative photographs
 * (`portfolioVerified: false`). Replace with verified studio-owned photography
 * when provided and flip `sourceType: "studio-portfolio"` and `portfolioVerified: true`.
 */
export const galleryItems: GalleryPortfolioItem[] = [
  {
    id: "MV-GAL-01",
    title: "Crimson Bridal Hand & Haath Phool",
    category: "bridal",
    categoryLabel: "Bridal Mehndi",
    image: "/images/gallery/bridal/bridal-crimson-lehenga-mehndi-hands.webp",
    alt: "Close-up of Indian bridal mehndi hands resting against crimson silk lehenga fabric with gold haath phool",
    caption: "Intricate full-hand bridal henna paired seamlessly with traditional red silk and gold jewellery.",
    width: 768,
    height: 696,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Unsplash License (photo-1683912832326-fdc7912cf195)",
    portfolioVerified: false,
    objectPosition: "center 40%",
    relatedServicePath: "/services/bridal-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-02",
    title: "Heritage Dual Palm Silk Framing",
    category: "wedding",
    categoryLabel: "Wedding Mehndi",
    image: "/images/gallery/wedding/wedding-dual-palm-silk-mehndi.webp",
    alt: "Both palms adorned with symmetrical wedding mehndi framed by green and gold bangles on silk saree",
    caption: "Balanced dual-palm symmetry designed for wedding rituals and celebratory family portraits.",
    width: 998,
    height: 850,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Bridal Mehndi.JPG, CC BY-SA 3.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/wedding-mehndi-varanasi",
  },
  {
    id: "MV-GAL-03",
    title: "Full-Arm Traditional Jaali & Bird Motifs",
    category: "rajasthani",
    categoryLabel: "Rajasthani Mehndi",
    image: "/images/gallery/rajasthani/rajasthani-full-arm-jaali-mehndi.webp",
    alt: "Detailed full-arm traditional Rajasthani mehndi with lattice jaali bands, lotus flowers, and bird motifs",
    caption: "Layered architectural latticework and repeating heritage borders spanning wrist to forearm.",
    width: 1152,
    height: 784,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Art of Mehendi.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/rajasthani-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-04",
    title: "Flowing Arabic Floral Bel Application",
    category: "arabic",
    categoryLabel: "Arabic Mehndi",
    image: "/images/gallery/arabic/arabic-floral-bel-cone-application.webp",
    alt: "Henna artist applying a flowing floral Arabic bel trail across the back of a hand",
    caption: "Open negative space and bold botanical curves drawn cleanly along the natural hand contour.",
    width: 1280,
    height: 850,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Applying Mehndi.JPG, CC BY-SA 3.0)",
    portfolioVerified: false,
    objectPosition: "center 45%",
    relatedServicePath: "/services/arabic-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-05",
    title: "Bridal Portrait & Raised Henna Hand",
    category: "bridal",
    categoryLabel: "Bridal Mehndi",
    image: "/images/gallery/bridal/indian-bride-raised-mehndi-portrait.webp",
    alt: "Indian bride wearing gold nath, maang tikka, and red dupatta displaying her henna-painted hand",
    caption: "Editorial portrait framing illustrating how bridal hand mehndi harmonizes with heirloom gold jewellery.",
    width: 627,
    height: 1350,
    featured: false,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:BCP1.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "50% 25%",
    relatedServicePath: "/services/bridal-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-06",
    title: "Engagement Ring & Clasped Hands Study",
    category: "engagement",
    categoryLabel: "Engagement Mehndi",
    image: "/images/gallery/engagement/engagement-ring-clasped-mehndi-hands.webp",
    alt: "Clasped wedding hands displaying delicate finger mehndi patterns beside a gold ring and marigold florals",
    caption: "Restrained finger accents thoughtfully spaced so the engagement ring remains the visual centerpiece.",
    width: 1024,
    height: 768,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:DE1A8147-01.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/engagement-mehndi-varanasi",
  },
  {
    id: "MV-GAL-07",
    title: "Dense Full-Coverage Marwadi Palms",
    category: "marwadi",
    categoryLabel: "Marwadi Mehndi",
    image: "/images/gallery/marwadi/marwadi-dense-full-coverage-palms.webp",
    alt: "Rich dark full-coverage Marwadi henna palms with intricate repeating borders and stained fingertips",
    caption: "Unbroken heirloom density alternating bold filled sections with delicate repeating bandwork.",
    width: 1221,
    height: 1400,
    featured: false,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Heena Mehandi.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center 45%",
    relatedServicePath: "/services/marwadi-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-08",
    title: "Deep Maroon Festive Floral Palms",
    category: "festival",
    categoryLabel: "Festival Mehndi",
    image: "/images/gallery/festival/festival-deep-maroon-floral-palms.webp",
    alt: "Deep maroon stained floral mehndi palms accented with gold bangles on cream silk",
    caption: "Blooming palm florals framed with simple gold bangles for Teej, Diwali, and family gatherings.",
    width: 1024,
    height: 784,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Henna tattoo (Mehndi) at a wedding in India 01.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center 42%",
    relatedServicePath: "/services/festival-mehndi-varanasi",
  },
  {
    id: "MV-GAL-09",
    title: "Macro Paisley & Red Bangle Detail",
    category: "gujarati",
    categoryLabel: "Gujarati Mehndi",
    image: "/images/gallery/gujarati/gujarati-close-up-bridal-bangle-mehndi.webp",
    alt: "Macro close-up of a bridal mehndi hand with swirling curves, red bangles, and gold rings",
    caption: "Close-range view highlighting fine curved paisley contours and crisp knuckle borders.",
    width: 1101,
    height: 854,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Henna on the hand of a bride, India (2016).jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/gujarati-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-10",
    title: "Rose, Pearl & Champagne Silk Study",
    category: "traditional",
    categoryLabel: "Traditional Mehndi",
    image: "/images/gallery/traditional/occasion-rose-pearl-silk-mehndi.webp",
    alt: "Bridal mehndi hands holding a white and pink rose garland with pearls on champagne silk fabric",
    caption: "Delicate traditional hand detailing styled beside soft florals for reception and daytime ceremonies.",
    width: 1177,
    height: 1344,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Henna tattoo (Mehndi) at a wedding in India 03.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center 50%",
    relatedServicePath: "/services/sparkle-mehndi-design-varanasi",
  },
  {
    id: "MV-GAL-11",
    title: "Festive Floral Palm Close-Up",
    category: "karwa-chauth",
    categoryLabel: "Karwa Chauth Mehndi",
    image: "/images/gallery/karwa-chauth/karwa-chauth-floral-palm-detail.webp",
    alt: "Close-up of rich maroon floral mehndi palm suited for Karwa Chauth evening rituals",
    caption: "Auspicious blooming lotus detail framed cleanly for puja thali and moonrise photography.",
    width: 921,
    height: 682,
    featured: false,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Henna tattoo (Mehndi) at a wedding in India 02.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/karwa-chauth-mehndi-varanasi",
  },
  {
    id: "MV-GAL-12",
    title: "Geometric Back-Hand Jaali Study",
    category: "traditional",
    categoryLabel: "Traditional Mehndi",
    image: "/images/gallery/traditional/traditional-geometric-back-hand-jaali.webp",
    alt: "Intricate geometric lattice jaali mehndi drawn across the back of a hand and wrist",
    caption: "Structured dot-grid latticework and fanned cuffs ideal for bridesmaids and heritage guests.",
    width: 1254,
    height: 864,
    featured: true,
    sourceType: "licensed-illustrative",
    attribution: "Illustrative photo · Wikimedia Commons (File:Henna design of Thamizh Megalai.jpg, CC BY-SA 4.0)",
    portfolioVerified: false,
    objectPosition: "center",
    relatedServicePath: "/services/rajasthani-mehndi-design-varanasi",
  },
];

export function isValidGalleryCategory(value: string | null): value is GalleryCategorySlug {
  if (!value) return false;
  return GALLERY_CATEGORIES.some((cat) => cat.slug === value);
}

export function getFeaturedGalleryItems(): GalleryPortfolioItem[] {
  return galleryItems.filter((item) => item.featured);
}

export function filterGalleryItems(
  category: GalleryCategorySlug,
  verifiedOnly = false
): GalleryPortfolioItem[] {
  return galleryItems.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesVerification = !verifiedOnly || item.portfolioVerified;
    return matchesCategory && matchesVerification;
  });
}

export function buildSimilarDesignMessage(item: GalleryPortfolioItem): string {
  return `Namaste, I am interested in a customized design inspired by "${item.title}" (Ref: ${item.id}, ${item.categoryLabel}) for my occasion in Varanasi. Could you share availability and customization options?`;
}

/**
 * Maps a service slug from Phase 3 pages to the closest gallery filter slug.
 */
export function getGalleryCategoryForService(serviceSlug: string): GalleryCategorySlug {
  if (serviceSlug.startsWith("bridal")) return "bridal";
  if (serviceSlug.startsWith("wedding")) return "wedding";
  if (serviceSlug.startsWith("engagement")) return "engagement";
  if (serviceSlug.startsWith("arabic")) return "arabic";
  if (serviceSlug.startsWith("rajasthani")) return "rajasthani";
  if (serviceSlug.startsWith("gujarati")) return "gujarati";
  if (serviceSlug.startsWith("marwadi")) return "marwadi";
  if (serviceSlug.startsWith("festival")) return "festival";
  if (serviceSlug.startsWith("karwa-chauth")) return "karwa-chauth";
  return "traditional";
}
