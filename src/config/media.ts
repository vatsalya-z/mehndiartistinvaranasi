/**
 * Centralized media registry for MehndiArtistInVaranasi.co.in.
 *
 * Replace `src` values with verified business-owned photography in Phase 3+
 * without changing any component code.
 * See `public/images/illustrative/CREDITS.md` for full licensing details.
 */

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  isIllustrative: boolean;
  creditLabel: string;
  objectPosition?: string;
}

export const mediaAssets = {
  heroBridalVaranasi: {
    src: "/images/hero/hero-bridal-varanasi-royal.jpg",
    alt: "Close-up of Indian bridal hands with intricate classic Rajasthani lotus mandala and jaali mehndi, red and gold bangles, and kundan pearl ring beside a sunlit Varanasi temple archway",
    width: 1344,
    height: 756,
    isIllustrative: false,
    creditLabel: "Approved royal bridal mehndi hero artwork",
    objectPosition: "left center",
  },
  heroBride: {
    src: "/images/illustrative/hero-bride.jpg",
    alt: "Illustrative photograph of an Indian bride in crimson and gold bridal attire displaying intricate mehndi on her hand",
    width: 627,
    height: 1351,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "52% 22%",
  },
  varanasiGhats: {
    src: "/images/illustrative/varanasi-ghats.jpg",
    alt: "Golden hour view of Varanasi ghats, ancient temples, and wooden boats along the Ganges River",
    width: 1280,
    height: 853,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC0)",
    objectPosition: "center 55%",
  },
  varanasiSunrise: {
    src: "/images/illustrative/varanasi-sunrise.jpg",
    alt: "Wooden boats moored along the Ganges riverfront at sunrise in Varanasi",
    width: 1280,
    height: 720,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  bridalMehndi: {
    src: "/images/illustrative/mehndi-bridal.jpg",
    alt: "Illustrative close-up of bridal mehndi hands adorned with red bangles, gold haath phool, and crimson silk lehenga",
    width: 768,
    height: 696,
    isIllustrative: true,
    creditLabel: "Illustrative · Unsplash License",
    objectPosition: "center 40%",
  },
  weddingFamilyMehndi: {
    src: "/images/illustrative/mehndi-wedding-family.jpg",
    alt: "Illustrative photograph of henna-decorated palms framed by green and gold bangles on rich silk",
    width: 998,
    height: 850,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
    objectPosition: "center",
  },
  engagementMehndi: {
    src: "/images/illustrative/mehndi-engagement.jpg",
    alt: "Illustrative photograph of clasped wedding hands showing delicate mehndi patterns and gold ring",
    width: 1024,
    height: 768,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  festivalMehndi: {
    src: "/images/illustrative/mehndi-festival.jpg",
    alt: "Illustrative close-up of deep maroon floral mehndi palms paired with gold bangles",
    width: 1024,
    height: 784,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center 42%",
  },
  arabicMehndi: {
    src: "/images/illustrative/mehndi-arabic.jpg",
    alt: "Illustrative photograph of a flowing floral Arabic mehndi trail being applied with a henna cone",
    width: 1280,
    height: 850,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
    objectPosition: "center 45%",
  },
  rajasthaniMehndi: {
    src: "/images/illustrative/mehndi-rajasthani.jpg",
    alt: "Illustrative photograph of intricate full-arm traditional Rajasthani mehndi with jaali and lotus motifs",
    width: 1152,
    height: 784,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  gujaratiMehndi: {
    src: "/images/illustrative/mehndi-gujarati.jpg",
    alt: "Illustrative macro close-up of bridal mehndi hand with red bangles and gold rings",
    width: 1101,
    height: 854,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  marwadiMehndi: {
    src: "/images/illustrative/mehndi-marwadi.jpg",
    alt: "Illustrative photograph of rich dark full-coverage Marwadi henna palms",
    width: 1221,
    height: 1400,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center 45%",
  },
  sparkleMehndi: {
    src: "/images/illustrative/mehndi-sparkle.jpg",
    alt: "Illustrative photograph of bridal mehndi hands resting beside rose and pearl garland on champagne silk",
    width: 1177,
    height: 1344,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center 50%",
  },
  karwaChauthMehndi: {
    src: "/images/illustrative/mehndi-karwa-chauth.jpg",
    alt: "Illustrative close-up of dark maroon floral palm mehndi for festive occasions",
    width: 921,
    height: 682,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  backHandDetail: {
    src: "/images/illustrative/mehndi-detail-back.jpg",
    alt: "Illustrative close-up of intricate geometric jaali back-hand mehndi artwork",
    width: 1254,
    height: 864,
    isIllustrative: true,
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
} satisfies Record<string, MediaAsset>;

export const galleryShowcaseItems: Array<{
  id: string;
  title: string;
  category: string;
  asset: MediaAsset;
}> = [
  { id: "gal-1", title: "Bridal Crimson Study", category: "Bridal", asset: mediaAssets.bridalMehndi },
  { id: "gal-2", title: "Heritage Palm Pair", category: "Traditional", asset: mediaAssets.weddingFamilyMehndi },
  { id: "gal-3", title: "Full-Arm Jaali Motif", category: "Rajasthani", asset: mediaAssets.rajasthaniMehndi },
  { id: "gal-4", title: "Floral Bel Trail", category: "Arabic", asset: mediaAssets.arabicMehndi },
  { id: "gal-5", title: "Engagement Hands", category: "Engagement", asset: mediaAssets.engagementMehndi },
  { id: "gal-6", title: "Dark Maroon Stain", category: "Festival", asset: mediaAssets.festivalMehndi },
  { id: "gal-7", title: "Pearl & Rose Detail", category: "Occasion", asset: mediaAssets.sparkleMehndi },
  { id: "gal-8", title: "Red Bangle Close-Up", category: "Bridal", asset: mediaAssets.gujaratiMehndi },
  { id: "gal-9", title: "Geometric Back Hand", category: "Arabic", asset: mediaAssets.backHandDetail },
];
