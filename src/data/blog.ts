import { mediaAssets, type MediaAsset } from "@/config/media";

export type BlogCategory =
  | "Bridal Planning"
  | "Henna Care"
  | "Design Guides"
  | "Wedding Planning"
  | "Festive Traditions";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
}

export interface BlogPost {
  slug: string;
  path: `/blog/${string}`;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  featured?: boolean;
  coverImage: MediaAsset;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedServiceSlugs: string[];
  relatedLocationSlugs: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Bridal Planning",
  "Henna Care",
  "Design Guides",
  "Wedding Planning",
  "Festive Traditions",
];

/**
 * Original editorial guides for "The Kashi Mehndi Journal".
 * Zero fabricated prices, reviews, client names, or guaranteed stain claims.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "bridal-mehndi-preparation-guide-varanasi",
    path: "/blog/bridal-mehndi-preparation-guide-varanasi",
    title: "How to Prepare Your Hands & Feet for Bridal Mehndi in Varanasi",
    seoTitle: "Bridal Mehndi Preparation Guide for Varanasi Brides",
    metaDescription:
      "A calm step-by-step bridal mehndi preparation checklist covering skin prep, waxing timing, lighting, outfits, and Varanasi wedding venue scheduling.",
    excerpt:
      "Simple pre-wedding preparation habits—from waxing and manicure timing to comfortable seating—that help bridal henna linework stay crisp and unhurried.",
    category: "Bridal Planning",
    publishedAt: "2026-12-26",
    readTime: "5 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    featured: true,
    coverImage: mediaAssets.bridalMehndi,
    keyTakeaways: [
      "Complete waxing, manicures, and pedicures at least 24–48 hours before your bridal mehndi sitting.",
      "Keep hands and arms free of heavy lotions, oils, or cream right before henna application begins.",
      "Plan a comfortable, well-lit chair and loose sleeves so detailed artwork dries evenly without smudging.",
    ],
    sections: [
      {
        heading: "1. Time Your Salon Appointments Carefully",
        paragraphs: [
          "During a busy Varanasi wedding week, it is tempting to stack salon appointments right before your mehndi sitting. In practice, scheduling waxing, manicures, and pedicures a day or two earlier lets pores settle and prevents chemical scrubs from stripping fresh henna once applied.",
          "If you plan a bleach or exfoliation treatment, allow an extra day before henna so the skin surface feels calm, smooth, and evenly hydrated.",
        ],
        checklist: [
          "Finish waxing and threading 24–48 hours prior to mehndi.",
          "Complete nail polish application well before sitting down so nails are fully dry.",
          "Avoid harsh AHA/BHA scrubs on forearms and feet the morning of the ceremony.",
        ],
      },
      {
        heading: "2. Wash Clean & Skip Heavy Creams",
        paragraphs: [
          "Natural henna binds directly to the outer layer of clean skin. Heavy moisturizers, coconut oil, and SPF lotions create a thin barrier that can soften crisp outlines and interfere with even color development.",
          "Shortly before your sitting begins, wash hands, wrists, forearms, and feet with gentle soap and lukewarm water, then pat completely dry with a clean towel.",
        ],
      },
      {
        heading: "3. Choose Practical Clothing & Seating",
        paragraphs: [
          "Bridal full-hand designs often extend well past the bangles area, and feet mehndi can reach above the ankles. Wear a comfortable kurta, kaftan, or short-sleeved outfit with sleeves that pin back easily and bottoms that fold up effortlessly.",
          "Arrange a supportive chair or sofa cushion with steady daylight or bright warm-white overhead lighting—especially important inside older heritage homes or softly lit hotel suites across Assi, Lanka, and Cantt.",
        ],
        checklist: [
          "Eat a light meal and keep a straw water bottle nearby before starting.",
          "Use the restroom and charge your phone before both palms are covered.",
          "Assign a family member or bridesmaid to help with calls, shawls, and pillows.",
        ],
      },
      {
        heading: "4. Schedule Ahead of Photography & Sangeet",
        paragraphs: [
          "Whether your celebration is at a riverside guesthouse or a Sigra banquet hall, build comfortable drying buffer before makeup, hair styling, and outfit draping. Calm pacing keeps both the bride and the photography timeline relaxed.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "engagement-mehndi-varanasi",
    ],
    relatedLocationSlugs: ["varanasi", "lanka"],
  },
  {
    slug: "natural-mehndi-aftercare-rich-stain-tips",
    path: "/blog/natural-mehndi-aftercare-rich-stain-tips",
    title: "Natural Mehndi Aftercare: Gentle Habits for a Deeper, Longer-Lasting Stain",
    seoTitle: "Natural Mehndi Aftercare Tips for Richer Bridal Color",
    metaDescription:
      "Practical aftercare guidance after henna application—drying windows, gentle flake removal, lemon-sugar dabbing, and avoiding early water contact.",
    excerpt:
      "What you do in the first 24 hours after your cone work matters just as much as the design itself. Follow these calm, traditional aftercare steps.",
    category: "Henna Care",
    publishedAt: "2026-12-23",
    readTime: "4 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    coverImage: mediaAssets.marwadiMehndi,
    keyTakeaways: [
      "Let henna paste rest undisturbed for several hours—never scrub it off under running water.",
      "Warmth and gentle lemon-sugar dabbing help keep delicate motifs attached while drying.",
      "Avoid soap, sanitizers, and soaking hands in water for the first 12–24 hours after scraping off paste.",
    ],
    sections: [
      {
        heading: "1. Protect Wet Paste During the First Hour",
        paragraphs: [
          "Once fine lotus mandalas and jaali lines are complete, keep movements slow and relaxed. Even a brief brush against dupattas, hair, or bangles can blur intricate bridal borders.",
          "If your celebration takes place in open evening breeze—such as a Sarnath garden lawn or Assi rooftop—sit slightly away from direct fans or wind so the paste dries smoothly rather than cracking too fast.",
        ],
      },
      {
        heading: "2. Seal Gently & Keep Hands Warm",
        paragraphs: [
          "When the paste turns matte and dry to the touch, a light dab of traditional lemon-sugar mix with a cotton ball helps the dried layer adhere longer. Keep pressure feather-light so you do not lift the design.",
          "Natural henna matures best with gentle warmth—resting comfortably indoors or wrapping softly once completely dry supports even oxidation without harsh external heat.",
        ],
      },
      {
        heading: "3. Scrape Off Dry—Never Wash Off",
        paragraphs: [
          "Instead of washing fresh paste away with water, gently brush or flake it off using dry fingers, a clean cloth, or the dull edge of a plastic spoon. Water dilutes the early orange stain and slows darkening.",
          "A light coat of natural balm or mustard/coconut oil immediately afterward helps shield the skin from accidental splashes.",
        ],
        checklist: [
          "Wait 12–24 hours before using handwash, dish soap, or alcohol sanitizer.",
          "Expect the stain to start bright orange and deepen gradually over 24–48 hours.",
          "Individual stain depth naturally varies by skin chemistry, body warmth, and placement.",
        ],
      },
      {
        heading: "4. Caring for Your Stain Through Wedding Days",
        paragraphs: [
          "Before showers or skincare routines, swipe a light barrier of natural balm over palms and wrists. Pat dry gently instead of rubbing with rough towels so your bridal mehndi stays crisp through pheras and reception portraits.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "marwadi-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
      "karwa-chauth-mehndi-varanasi",
    ],
    relatedLocationSlugs: ["varanasi", "bhelupur"],
  },
  {
    slug: "rajasthani-vs-arabic-vs-marwadi-bridal-mehndi",
    path: "/blog/rajasthani-vs-arabic-vs-marwadi-bridal-mehndi",
    title: "Rajasthani vs. Arabic vs. Marwadi Mehndi: Choosing the Right Style for Your Outfit",
    seoTitle: "Rajasthani vs Arabic vs Marwadi Mehndi Style Guide",
    metaDescription:
      "Compare Rajasthani, Arabic, and Marwadi mehndi density, motifs, drying comfort, and Banarasi lehenga pairing before booking your Varanasi wedding artist.",
    excerpt:
      "Unsure whether to pick dense heritage storytelling, breezy diagonal florals, or royal symmetry? Compare the three most requested bridal styles side by side.",
    category: "Design Guides",
    publishedAt: "2026-12-20",
    readTime: "5 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    coverImage: mediaAssets.rajasthaniMehndi,
    keyTakeaways: [
      "Rajasthani mehndi balances structured jaali work, peacocks, lotus motifs, and rich mirrored storytelling.",
      "Arabic mehndi celebrates sweeping floral trails and clean negative space—ideal for lighter, faster sessions.",
      "Marwadi mehndi offers lush, full-coverage regal density crafted for traditional crimson bridal lehengas.",
    ],
    sections: [
      {
        heading: "1. Rajasthani Mehndi: Architectural Detail & Symmetry",
        paragraphs: [
          "Rajasthani-inspired mehndi is prized for crisp gridwork (jaali), paisley medallions, lotus petals, and ceremonial motifs arranged symmetrically from fingertips to forearm. It pairs beautifully with classic red, maroon, and gold Banarasi sarees or lehengas.",
          "Because patterns mirror across both hands, it photographs especially well in classic palm-facing bridal portraits beside temple arches or carved courtyard doors.",
        ],
      },
      {
        heading: "2. Arabic Mehndi: Airy Florals & Modern Flow",
        paragraphs: [
          "Arabic-inspired designs sweep diagonally across the palm or back of the hand using bold floral blooms, leafy bel trails, and thoughtful blank skin between clusters. That contrast allows the stain to stand out effortlessly even from a distance.",
          "Brides hosting intimate engagements, cocktail evenings, or daytime functions—and sisters or bridesmaids—often choose Arabic styling for its elegance and shorter sitting duration.",
        ],
      },
      {
        heading: "3. Marwadi Mehndi: Royal Full-Hand Richness",
        paragraphs: [
          "Marwadi bridal mehndi fills nearly the entire canvas from nails up toward the elbow with layered motifs, delicate borders, and traditional heritage detailing. Minimal blank space creates a deep, velvety look once the stain matures.",
        ],
        checklist: [
          "Heavy embroidered Banarasi lehenga → Marwadi or Rajasthani full coverage.",
          "Pastel gown, sharara, or contemporary saree → Arabic floral or Indo-Arabic fusion.",
          "Want the best of both? Pair dense bridal palms with breezy Arabic back-hand trails.",
        ],
      },
      {
        heading: "4. Matching Jewellery & Sleeve Lengths",
        paragraphs: [
          "Share photos of your lehenga border, blouse sleeve length, and bangle stack during enquiry so wrist bands and upper-arm motifs finish cleanly right where your jewellery sits rather than hiding beneath cuffs.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "rajasthani-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
      "marwadi-mehndi-design-varanasi",
    ],
    relatedLocationSlugs: ["assi", "sarnath"],
  },
  {
    slug: "planning-family-and-guest-mehndi-varanasi-weddings",
    path: "/blog/planning-family-and-guest-mehndi-varanasi-weddings",
    title: "Planning a Relaxed Family & Guest Mehndi Afternoon at Home or Venue",
    seoTitle: "How to Plan Family & Guest Mehndi for Varanasi Weddings",
    metaDescription:
      "Practical planning guide for organizing wedding guest and family mehndi sessions in Varanasi homes, lawns, and banquet halls without long queues.",
    excerpt:
      "Keep elders comfortable, guests smiling, and the bride unhurried by structuring seating, coverage tiers, and timing before your Varanasi celebration begins.",
    category: "Wedding Planning",
    publishedAt: "2026-12-17",
    readTime: "4 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    coverImage: mediaAssets.weddingFamilyMehndi,
    keyTakeaways: [
      "Separate the bride's dedicated quiet corner from the lively guest mehndi lounge.",
      "Pre-group guest preferences (wrist bel, half-palm mandala, or full hand) to estimate pacing smoothly.",
      "Confirm lighting, two-chair setups, and landmark arrival notes ahead of peak event hours.",
    ],
    sections: [
      {
        heading: "1. Give the Bride & Guests Distinct Spaces",
        paragraphs: [
          "Family mehndi afternoons are full of music, laughter, and reunions. While that energy feels magical for guests, detailed bridal linework benefits from slightly calmer seating with steady arm support and minimal jostling.",
          "If celebrating in a family home in Bhelupur or Mahmoorganj, placing the bridal chair near a bright corner while cousins gather around the central courtyard keeps everyone connected without interrupting precision.",
        ],
      },
      {
        heading: "2. Estimate Guest Count Honestly Before Booking",
        paragraphs: [
          "Sharing an approximate count of adults, teenagers, and children—plus whether most prefer single-side trails or fuller palms—helps plan realistic session timing through our Wedding & Group Enquiry form.",
        ],
        checklist: [
          "Elders & mothers often love symmetrical palm mandalas or traditional half-hands.",
          "Friends & bridesmaids frequently pick quick back-hand Arabic trails or finger rings.",
          "Children enjoy tiny floral medallions that dry fast before running around.",
        ],
      },
      {
        heading: "3. Venue Setup Essentials",
        paragraphs: [
          "Whether at a Sigra hotel ballroom, a Sarnath garden lawn, or a family terrace near Ramnagar, preparing two sturdy chairs, a small side table, tissues, and a shaded canopy keeps every guest comfortable.",
        ],
      },
      {
        heading: "4. Keeping Photography & Refreshments Hassle-Free",
        paragraphs: [
          "Serve bite-sized snacks with toothpicks and drinks with straws so relatives can enjoy the celebration without smudging wet designs while waiting for photos.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "wedding-mehndi-varanasi",
      "festival-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
    ],
    relatedLocationSlugs: ["sigra", "cantt"],
  },
  {
    slug: "karwa-chauth-and-festive-mehndi-ideas-varanasi",
    path: "/blog/karwa-chauth-and-festive-mehndi-ideas-varanasi",
    title: "Karwa Chauth & Festive Mehndi Ideas: Auspicious Motifs for Varanasi Celebrations",
    seoTitle: "Karwa Chauth & Festive Mehndi Design Ideas in Varanasi",
    metaDescription:
      "Explore timeless Karwa Chauth, Teej, and Diwali mehndi motifs—from lotus mandalas and crescent moons to delicate floral wrist bands—plus booking tips.",
    excerpt:
      "From lotus mandalas and subtle crescent-moon motifs to quick bangle-friendly trails, discover festive mehndi ideas suited for Varanasi vrat and family rituals.",
    category: "Festive Traditions",
    publishedAt: "2026-12-14",
    readTime: "4 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    coverImage: mediaAssets.karwaChauthMehndi,
    keyTakeaways: [
      "Auspicious motifs like lotus blooms, crescent moons, kalash accents, and fine mandalas remain perennial favorites.",
      "Choose coverage that leaves drying time ahead of evening puja, thali prep, and moonrise rituals.",
      "Peak festival week slots fill earlier across Durgakund, Lanka, and central Varanasi—enquire ahead.",
    ],
    sections: [
      {
        heading: "1. Classic Karwa Chauth Motifs With Modern Balance",
        paragraphs: [
          "Traditional Karwa Chauth palms often center on a crisp lotus mandala, delicate jaali wrist cuffs, or subtle crescent-moon and sieve accents framed by paisley borders. Keeping spacing balanced ensures every symbol reads clearly once the stain matures.",
          "For quick festive touch-ups before Teej, Diwali, or Raksha Bandhan, flowing floral bel trails extending across one finger pair gracefully with glass bangles and silk sarees.",
        ],
      },
      {
        heading: "2. Matching Coverage to Your Puja Schedule",
        paragraphs: [
          "If you are preparing thalis, diyas, and family meals the next morning, scheduling your mehndi sitting a full day ahead gives the paste calm hours to set and oxidize properly.",
        ],
        checklist: [
          "Minimal back-hand trail → great for busy festive schedules.",
          "Classic palm mandala + fingertip caps → timeless ceremonial balance.",
          "Half-forearm traditional fill → ideal for a bride's first Karwa Chauth.",
        ],
      },
      {
        heading: "3. Coordinated Family Festive Sittings",
        paragraphs: [
          "Neighborhood families around Durgakund, Lanka, and Mahmoorganj often gather together at one home for festive evenings. Sharing total headcount ahead of time keeps arrival and timing smooth during peak temple-road traffic.",
        ],
      },
      {
        heading: "4. Keeping the Festive Glow Crisp",
        paragraphs: [
          "Remember gentle aftercare—scrape paste off dry and avoid long dishwashing sessions so deep maroon palms stay luminous right through moonrise photos.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "karwa-chauth-mehndi-varanasi",
      "festival-mehndi-varanasi",
      "gujarati-mehndi-design-varanasi",
    ],
    relatedLocationSlugs: ["durgakund", "mahmoorganj"],
  },
  {
    slug: "engagement-and-minimal-bridal-mehndi-trends",
    path: "/blog/engagement-and-minimal-bridal-mehndi-trends",
    title: "Engagement & Minimal Bridal Mehndi: Modern Elegance Without Visual Clutter",
    seoTitle: "Engagement & Minimal Bridal Mehndi Ideas in Varanasi",
    metaDescription:
      "Discover airy engagement mehndi, ring-ceremony back-hand designs, delicate lotus cuffs, and subtle negative-space bridal styles for contemporary celebrations.",
    excerpt:
      "Why thoughtful blank space, fine linework, and ring-framing florals are becoming top choices for engagement ceremonies and minimalist brides.",
    category: "Design Guides",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    author: "Editorial Team · Mehndi Artist in Varanasi",
    coverImage: mediaAssets.engagementMehndi,
    keyTakeaways: [
      "Minimal engagement designs frame the ring finger cleanly so jewellery remains the focal point.",
      "Fine lotus wrist cuffs and symmetrical back-hand chains pair smoothly with Indo-Western gowns and pastels.",
      "Airy compositions complete faster and keep pre-ceremony timelines relaxed.",
    ],
    sections: [
      {
        heading: "1. Ring-Framing Focal Points",
        paragraphs: [
          "Close-up ring exchange photography places the spotlight directly on the fingers and back of the hand. Delicate vine chains, open diamond jaali bands, or petite lotus medallions accentuate the ring without competing against intricate stones.",
        ],
      },
      {
        heading: "2. Delicate Wrist Cuffs & Negative Space",
        paragraphs: [
          "Modern brides wearing pastel organza, champagne silk, or minimalist Banarasi drapes often gravitate toward crisp jewellery-style henna cuffs paired with clean open skin across the forearm. The contrast feels editorial, refined, and timeless.",
        ],
        checklist: [
          "Petite palm mandala with clean scalloped fingers.",
          "Twin Arabic floral trails meeting cleanly at the wrist.",
          "Subtle initials or wedding-date accents tucked into geometric borders.",
        ],
      },
      {
        heading: "3. Subtle Evening Sparkle Enquiries",
        paragraphs: [
          "For cocktail or reception evenings, some brides ask about restrained shimmer accents around henna contours. Always confirm available decorative materials and comfort preferences during your enquiry so nothing feels rushed on event day.",
        ],
      },
      {
        heading: "4. Keeping It Consistent Across Events",
        paragraphs: [
          "Saving lighter minimal artistry for the engagement leaves a gorgeous visual contrast when transitioning into full traditional bridal mehndi for the wedding pheras.",
        ],
      },
    ],
    relatedServiceSlugs: [
      "engagement-mehndi-varanasi",
      "sparkle-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
    ],
    relatedLocationSlugs: ["sigra", "ramnagar"],
  },
];

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  const others = blogPosts.filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, limit);

  const sameCat = others.filter((p) => p.category === current.category);
  const diffCat = others.filter((p) => p.category !== current.category);
  return [...sameCat, ...diffCat].slice(0, limit);
}

export function formatBlogDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
