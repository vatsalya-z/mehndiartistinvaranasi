import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";

export type ServiceHeroStyle =
  | "bridal-royal"
  | "editorial-airy"
  | "heritage-framed"
  | "festive-warm";

export type ServiceVariationLayout =
  | "arched-cards"
  | "editorial-list"
  | "framed-grid";

export type ServiceGalleryLayout =
  | "featured-lead"
  | "editorial-masonry"
  | "classic-triptych";

export interface ServiceVisualTheme {
  heroStyle: ServiceHeroStyle;
  variationLayout: ServiceVariationLayout;
  galleryLayout: ServiceGalleryLayout;
  accentLabel: string;
}

export interface ServiceVariation {
  id: string;
  title: string;
  description: string;
  detailTag: string;
}

export interface ServiceGalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
  isIllustrative: boolean;
  isPlaceholderSlot?: boolean;
  creditLabel: string;
}

export interface ServiceBenefit {
  id: string;
  title: string;
  description: string;
  icon: "sparkles" | "flower" | "compass" | "layers" | "shield" | "users" | "gem" | "clock";
}

export interface ServiceOccasion {
  id: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  path: `/${string}`;
  name: string;
  shortName: string;
  categoryLabel: string;
  theme: ServiceVisualTheme;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroImage: {
    src: string;
    alt: string;
    objectPosition?: string;
    creditLabel: string;
  };
  introduction: {
    heading: string;
    directAnswer: string;
    paragraphs: string[];
    highlights: Array<{ label: string; value: string }>;
  };
  variationsHeading: string;
  variationsIntro: string;
  variations: ServiceVariation[];
  galleryHeading: string;
  galleryIntro: string;
  gallery: ServiceGalleryItem[];
  benefitsHeading: string;
  benefits: ServiceBenefit[];
  occasionsHeading: string;
  occasionsIntro: string;
  occasions: ServiceOccasion[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
  whatsappMessage: string;
  materialNote?: string;
}

export const servicePages: ServicePageData[] = [
  {
    slug: "bridal-mehndi-design-varanasi",
    path: "/services/bridal-mehndi-design-varanasi",
    name: "Bridal Mehndi",
    shortName: "Bridal",
    categoryLabel: "Bridal Artistry",
    theme: {
      heroStyle: "bridal-royal",
      variationLayout: "arched-cards",
      galleryLayout: "featured-lead",
      accentLabel: "Ceremonial Full-Hand Composition",
    },
    metaTitle: "Bridal Mehndi Artist in Varanasi | Full-Hand Designs",
    metaDescription:
      "Explore traditional, full-hand, jaali, and personalized bridal mehndi designs in Varanasi. Plan your wedding henna session and enquire with our studio.",
    h1: "Beautiful Bridal Mehndi Designs in Varanasi",
    heroEyebrow: "Signature Bridal Service · Varanasi",
    heroSubtitle:
      "Detailed full-hand, arm, and foot bridal mehndi compositions planned around your wedding attire, rituals, and personal story.",
    heroImage: {
      src: "/images/services/bridal/bridal-mehndi-hero-varanasi.jpg",
      alt: "Indian bridal hands adorned with intricate traditional lotus and jaali mehndi resting above an engraved brass tray with organic henna powder, golden mehndi cone, fresh crimson rose, glowing antique brass lanterns, and sunset Varanasi ghats in the background",
      objectPosition: "center center",
      creditLabel: "Custom bridal mehndi hero photography",
    },
    introduction: {
      heading: "What Makes Bridal Mehndi Special for Varanasi Weddings?",
      directAnswer:
        "Bridal mehndi is a detailed, ceremonial henna application covering the bride’s palms, backs of hands, forearms, and optionally feet using cohesive traditional or custom motifs.",
      paragraphs: [
        "Across Varanasi weddings—from intimate family courtyards to riverfront celebrations—bridal mehndi marks the joyful opening of wedding festivities. Each pattern balances dense traditional detailing with thoughtful breathing room so every motif reads clearly in both natural light and wedding photography.",
        "Before application begins, we recommend sharing reference images of your lehenga border, blouse embroidery, or preferred motifs so the composition flows harmoniously with your bangles, haath phool, and bridal jewellery.",
      ],
      highlights: [
        { label: "Coverage Options", value: "Wrist, forearm, elbow, and optional feet" },
        { label: "Style Approach", value: "Traditional, intricate jaali, or custom minimal" },
        { label: "Best Suited For", value: "Brides preparing for wedding-day rituals" },
        { label: "Enquiry Timing", value: "Advance date confirmation recommended" },
      ],
    },
    variationsHeading: "Bridal Mehndi Design Variations",
    variationsIntro:
      "Every bridal composition is tailored to your comfort, jewellery placement, and aesthetic preference—from heirloom coverage to refined contemporary framing.",
    variations: [
      {
        id: "bridal-traditional",
        title: "Traditional Bridal Mehndi",
        description:
          "Classic lotus blooms, paisley vines, symmetrical domes, and fine bandwork inspired by North Indian wedding heritage.",
        detailTag: "Full Coverage",
      },
      {
        id: "bridal-full-hand",
        title: "Full-Hand & Forearm Designs",
        description:
          "Balanced inner-palm and back-hand coverage extending toward the mid-arm or elbow with clean cuff borders that complement chooda and gold bangles.",
        detailTag: "Arm Length",
      },
      {
        id: "bridal-intricate",
        title: "Intricate Jaali Patterns",
        description:
          "Fine lattice grids, scalloped arches, and micro-dot borders layered thoughtfully for crisp depth across fingers and wrists.",
        detailTag: "Fine Linework",
      },
      {
        id: "bridal-portrait",
        title: "Portrait-Inspired Mehndi",
        description:
          "Symbolic bride-and-groom silhouettes or ceremonial vignettes discussed carefully in advance for feasibility and placement.",
        detailTag: "On Request",
      },
      {
        id: "bridal-personalized",
        title: "Personalized Wedding Motifs",
        description:
          "Subtle initials, wedding dates, lotus buds, or small motif nods woven seamlessly into palm borders without overpowering the design.",
        detailTag: "Custom",
      },
      {
        id: "bridal-minimal",
        title: "Minimal Bridal Mehndi",
        description:
          "Airy central mandalas, clean negative space, and delicate finger tips for brides who prefer understated elegance.",
        detailTag: "Contemporary",
      },
    ],
    galleryHeading: "Bridal Mehndi Visual Study",
    galleryIntro:
      "Illustrative real-world photographs showcasing bridal hand framing and fine henna detailing. Verified studio portfolio images will replace placeholders before launch.",
    gallery: [
      {
        id: "br-gal-1",
        title: "Crimson Bridal Hand Framing",
        caption: "Full bridal hand coverage paired with gold haath phool and red silk drapery.",
        src: "/images/services/bridal/bridal-mehndi-hands-varanasi.jpg",
        alt: "Illustrative bridal mehndi hands resting on crimson lehenga fabric",
        objectPosition: "center 40%",
        isIllustrative: true,
        creditLabel: "Illustrative · Unsplash License",
      },
      {
        id: "br-gal-2",
        title: "Bridal Portrait & Hand Presentation",
        caption: "Coordinating raised henna palms with bridal dupatta border and kundan jewellery.",
        src: "/images/services/shared/bridal-portrait-accent.jpg",
        alt: "Illustrative Indian bride portrait showing decorated mehndi hand and gold jewellery",
        objectPosition: "50% 28%",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "br-gal-3",
        title: "Studio Bridal Portfolio Slot",
        caption: "Reserved frame awaiting verified client bridal mehndi photography.",
        src: "/images/placeholders/bridal-frame.svg",
        alt: "Original geometric henna arch placeholder frame reserved for verified bridal photography",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Bridal Mehndi for Your Wedding Day?",
    benefits: [
      {
        id: "br-ben-1",
        title: "Tailored to Bridal Jewellery",
        description:
          "Palm borders and wrist cuffs are laid out so rings, haath phool chains, and bangles highlight rather than hide key motifs.",
        icon: "gem",
      },
      {
        id: "br-ben-2",
        title: "Balanced Photo-Ready Detail",
        description:
          "Spacing and line thickness are coordinated so both close-up hand shots and wide mandap portraits stay legible.",
        icon: "sparkles",
      },
      {
        id: "br-ben-3",
        title: "Cohesive Both-Hand Symmetry",
        description:
          "Mirror-balanced arches and repeating cuff bands create a polished look when palms are joined together during rituals.",
        icon: "layers",
      },
      {
        id: "br-ben-4",
        title: "Comfort-Focused Session Planning",
        description:
          "Coverage length and seating layout are discussed ahead of time so your pre-wedding ceremony stays relaxed.",
        icon: "clock",
      },
    ],
    occasionsHeading: "Bridal Moments & Wedding Settings",
    occasionsIntro:
      "Designed for brides celebrating across home courtyards, banquet lawns, and heritage wedding venues in Varanasi.",
    occasions: [
      {
        id: "br-occ-1",
        title: "Main Bridal Mehndi Ceremony",
        description: "Dedicated sitting scheduled ahead of haldi, sangeet, and wedding vows.",
      },
      {
        id: "br-occ-2",
        title: "Reception & Post-Wedding Pairing",
        description: "Motifs balanced to transition smoothly from traditional red lehengas to pastel reception gowns.",
      },
      {
        id: "br-occ-3",
        title: "At-Home Bridal Suite Visits",
        description: "Venue arrival and seating needs are confirmed individually for Varanasi residences and hotels.",
      },
    ],
    faqs: [
      {
        id: "br-faq-1",
        question: "How early should I enquire for bridal mehndi in Varanasi?",
        answer:
          "Peak wedding dates fill quickly, so reaching out as soon as your wedding schedule is finalized helps confirm availability and plan design references smoothly.",
      },
      {
        id: "br-faq-2",
        question: "Can I share my lehenga or jewellery photos before the session?",
        answer:
          "Yes. Sharing outfit borders, preferred motif references, and desired arm length helps align the composition with your overall bridal look.",
      },
      {
        id: "br-faq-3",
        question: "Are minimal bridal mehndi options available alongside full-hand styles?",
        answer:
          "Yes. Brides can choose anything from airy mandala-centered designs with open negative space to full forearm traditional coverage.",
      },
      {
        id: "br-faq-4",
        question: "Does the studio confirm venue travel for home weddings in Varanasi?",
        answer:
          "Travel availability, seating requirements, and any outstation coordination are confirmed directly once your venue address and ceremony date are shared.",
      },
    ],
    relatedSlugs: [
      "wedding-mehndi-varanasi",
      "engagement-mehndi-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Bridal Mehndi designs and date availability in Varanasi.",
  },

  {
    slug: "wedding-mehndi-varanasi",
    path: "/services/wedding-mehndi-varanasi",
    name: "Wedding & Family Mehndi",
    shortName: "Wedding & Family",
    categoryLabel: "Celebration & Group",
    theme: {
      heroStyle: "festive-warm",
      variationLayout: "framed-grid",
      galleryLayout: "classic-triptych",
      accentLabel: "Coordinated Family & Guest Henna",
    },
    metaTitle: "Wedding & Family Mehndi in Varanasi | Guest Designs",
    metaDescription:
      "Coordinated wedding and family mehndi services in Varanasi for mothers, sisters, relatives, and guests at home gatherings and banquet celebrations.",
    h1: "Wedding & Family Mehndi Services in Varanasi",
    heroEyebrow: "Family & Guest Celebrations · Varanasi",
    heroSubtitle:
      "Graceful, time-conscious mehndi patterns for mothers, sisters, bridesmaids, and wedding guests—so every family member joins the celebration.",
    heroImage: {
      src: "/images/services/wedding/wedding-family-mehndi-palms.jpg",
      alt: "Illustrative photograph of dual henna-decorated palms framed by green and gold bangles on silk fabric",
      objectPosition: "center",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
    },
    introduction: {
      heading: "How Is Wedding & Family Mehndi Organized for Group Events?",
      directAnswer:
        "Wedding and family mehndi brings coordinated, occasion-ready henna designs to multiple guests during a single gathering, balancing visual beauty with comfortable pacing.",
      paragraphs: [
        "In Indian weddings, the mehndi gathering belongs to the entire family—mothers blessing the ceremony, sisters comparing floral trails, and cousins requesting contemporary back-hand patterns. Planning these designs together keeps the celebration joyful rather than rushed.",
        "Guest patterns range from quick palm mandalas and diagonal floral bels to fuller wrist-length compositions for close family members, allowing each guest to choose a style that suits their role and outfit.",
      ],
      highlights: [
        { label: "Audience", value: "Mothers, sisters, bridesmaids & guests" },
        { label: "Pacing Focus", value: "Layered options from quick trails to full palms" },
        { label: "Venue Fit", value: "Home functions, lawns & banquet halls" },
        { label: "Group Booking", value: "Estimated guest count confirmed on enquiry" },
      ],
    },
    variationsHeading: "Popular Wedding & Guest Design Options",
    variationsIntro:
      "A flexible mix of traditional and modern patterns lets every generation feel celebrated during your mehndi function.",
    variations: [
      {
        id: "wed-close-family",
        title: "Close Family Wrist-Length",
        description:
          "Fuller floral and jaali compositions suited for mothers of the bride and groom, sisters, and bhabhis.",
        detailTag: "Family Focus",
      },
      {
        id: "wed-bridesmaid",
        title: "Bridesmaid Coordinated Trails",
        description:
          "Matching back-hand motifs or floral bracelet cuffs designed to photograph beautifully as a group.",
        detailTag: "Coordinated",
      },
      {
        id: "wed-guest-bel",
        title: "Quick Guest Floral Bels",
        description:
          "Single-diagonal flowing vines extending gracefully to the index finger for effortless celebration wear.",
        detailTag: "Guest Ready",
      },
      {
        id: "wed-palm-tikki",
        title: "Classic Palm Mandala (Tikki)",
        description:
          "Symmetrical circular centerpiece with dotted finger accents favored across generations for timeless simplicity.",
        detailTag: "Classic",
      },
      {
        id: "wed-kids",
        title: "Light Motifs for Young Guests",
        description:
          "Small, playful floral buds and tiny hearts placed neatly on palms for children attending family functions.",
        detailTag: "Compact",
      },
    ],
    galleryHeading: "Family & Guest Mehndi Study",
    galleryIntro:
      "Illustrative photographs highlighting celebratory dual-palm henna and delicate back-hand geometry. Studio photography slots await verified client events.",
    gallery: [
      {
        id: "wed-gal-1",
        title: "Dual Silk-Framed Palms",
        caption: "Festive henna palms framed with traditional bangles and zari borders.",
        src: "/images/services/wedding/wedding-family-mehndi-palms.jpg",
        alt: "Illustrative dual palms decorated with wedding mehndi and bangles",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
      },
      {
        id: "wed-gal-2",
        title: "Back-Hand Geometric Motif",
        caption: "Structured back-hand design well suited for bridesmaids and close relatives.",
        src: "/images/services/shared/back-hand-jaali-detail.jpg",
        alt: "Illustrative geometric back-hand mehndi design",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "wed-gal-3",
        title: "Group Celebration Portfolio Slot",
        caption: "Reserved space for verified Varanasi wedding family mehndi photography.",
        src: "/images/placeholders/festive-frame.svg",
        alt: "Original lotus geometric placeholder frame for wedding guest mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Plan Family & Guest Mehndi Together?",
    benefits: [
      {
        id: "wed-ben-1",
        title: "Consistent Visual Quality",
        description:
          "Keeping close family and guests within one coordinated aesthetic makes group portraits feel cohesive.",
        icon: "users",
      },
      {
        id: "wed-ben-2",
        title: "Smooth Event Flow",
        description:
          "Offering tiered pattern sizes prevents long queues and lets guests return comfortably to sangeet or dinner.",
        icon: "clock",
      },
      {
        id: "wed-ben-3",
        title: "Multi-Generational Appeal",
        description:
          "Traditional mandalas sit naturally alongside airy contemporary floral trails under one booking.",
        icon: "flower",
      },
      {
        id: "wed-ben-4",
        title: "Venue-Ready Setup Planning",
        description:
          "Seating count and lighting preferences are clarified before your function begins.",
        icon: "shield",
      },
    ],
    occasionsHeading: "Ideal Events for Group Mehndi",
    occasionsIntro:
      "Well suited to intimate courtyard gatherings and multi-day wedding itineraries alike.",
    occasions: [
      {
        id: "wed-occ-1",
        title: "Sangeet & Mehndi Afternoon",
        description: "Daytime courtyard or lawn sessions designed around music and guest mingling.",
      },
      {
        id: "wed-occ-2",
        title: "Tilak & Pre-Wedding Hospitality",
        description: "Welcoming visiting relatives with classic floral palms and wrist trails.",
      },
      {
        id: "wed-occ-3",
        title: "Sister & Bridesmaid Meetups",
        description: "Coordinated back-hand styles planned ahead of group bridal photography.",
      },
    ],
    faqs: [
      {
        id: "wed-faq-1",
        question: "What details help plan a wedding guest mehndi booking?",
        answer:
          "Sharing your event date, approximate number of guests, venue area in Varanasi, and whether guests prefer light trails or wrist-length patterns helps structure the booking enquiry.",
      },
      {
        id: "wed-faq-2",
        question: "Can close family members choose fuller patterns than general guests?",
        answer:
          "Yes. Mothers, sisters, and key relatives can request more detailed wrist-length motifs while other guests opt for quicker palm mandalas or floral bels.",
      },
      {
        id: "wed-faq-3",
        question: "Is family mehndi suitable for hotel banquet halls and outdoor lawns?",
        answer:
          "Yes, provided well-lit seated stations are arranged. Exact space and timing needs are discussed when confirming your date.",
      },
      {
        id: "wed-faq-4",
        question: "Can both traditional and Arabic styles be offered at the same event?",
        answer:
          "Absolutely. Blending traditional palm mandalas with modern Arabic trails lets every guest choose a look they love.",
      },
    ],
    relatedSlugs: [
      "bridal-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
      "engagement-mehndi-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Wedding & Family Mehndi for our upcoming function in Varanasi.",
  },

  {
    slug: "engagement-mehndi-varanasi",
    path: "/services/engagement-mehndi-varanasi",
    name: "Engagement Mehndi",
    shortName: "Engagement",
    categoryLabel: "Ring Ceremony Styling",
    theme: {
      heroStyle: "editorial-airy",
      variationLayout: "arched-cards",
      galleryLayout: "editorial-masonry",
      accentLabel: "Ring-Ceremony Elegance",
    },
    metaTitle: "Engagement Mehndi Artist in Varanasi | Sagai Designs",
    metaDescription:
      "Refined engagement and ring ceremony mehndi designs in Varanasi. Explore minimalist cuffs, floral trails, and custom couple motifs for your sagai.",
    h1: "Elegant Engagement Mehndi Designs in Varanasi",
    heroEyebrow: "Sagai & Ring Ceremony · Varanasi",
    heroSubtitle:
      "Refined palm compositions, ring-finger focal accents, and subtle personalized motifs crafted to complement your engagement ring and modern attire.",
    heroImage: {
      src: "/images/services/engagement/engagement-couple-mehndi-hands.jpg",
      alt: "Illustrative photograph of clasped engagement hands showing henna patterns and gold ring",
      objectPosition: "center",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "How Does Engagement Mehndi Differ from Full Bridal Mehndi?",
      directAnswer:
        "Engagement mehndi favors lighter, editorial framing—often ending at the wrist or mid-forearm—so the engagement ring, bracelet, and modern gown or saree remain the centerpiece.",
      paragraphs: [
        "Ring ceremonies and sagai celebrations bring a distinct aesthetic from the main wedding day. Many brides-to-be choose clean negative space around the ring finger, delicate floral wrist cuffs, or dainty initials tucked discreetly into symmetrical palm patterns.",
        "Because ring-exchange photos zoom closely on the hands, every stroke around knuckles, fingernails, and wrists is placed with visual restraint and balanced proportion.",
      ],
      highlights: [
        { label: "Ring Focus", value: "Clean framing around the engagement ring finger" },
        { label: "Typical Length", value: "Palm-only, wrist cuff, or light mid-forearm" },
        { label: "Outfit Pairing", value: "Lehengas, sarees, gowns & Indo-Western sets" },
        { label: "Custom Touches", value: "Subtle initials or ring-motif nods on request" },
      ],
    },
    variationsHeading: "Engagement Mehndi Design Variations",
    variationsIntro:
      "Thoughtful layouts designed specifically around close-up ring-exchange photography and refined evening styling.",
    variations: [
      {
        id: "eng-ring-focus",
        title: "Ring-Finger Focal Motifs",
        description:
          "Delicate framed vines or negative-space arches that draw the eye naturally toward your engagement ring.",
        detailTag: "Ring Friendly",
      },
      {
        id: "eng-couple-subtle",
        title: "Subtle Couple Initials",
        description:
          "Fine monogram initials or simple heart outlines integrated gracefully into wrist bands or inner palms.",
        detailTag: "Personalized",
      },
      {
        id: "eng-wrist-cuff",
        title: "Jewellery-Style Wrist Cuffs",
        description:
          "Ornamental lace bracelets extending into light chains toward the fingers—resembling delicate hand jewellery.",
        detailTag: "Modern",
      },
      {
        id: "eng-pastel-floral",
        title: "Airy Floral Vines",
        description:
          "Soft lotus and rose contours balanced with generous open skin for pastel lehengas and cocktail gowns.",
        detailTag: "Minimalist",
      },
      {
        id: "eng-back-hand",
        title: "Symmetric Back-Hand Pair",
        description:
          "Coordinated left and right back-hand lace compositions designed for posed couple hand portraits.",
        detailTag: "Photo Ready",
      },
    ],
    galleryHeading: "Engagement Mehndi Inspiration",
    galleryIntro:
      "Illustrative photographs depicting ring-ceremony hand framing and delicate floral placement. Verified studio engagement photos will replace placeholders later.",
    gallery: [
      {
        id: "eng-gal-1",
        title: "Ring-Exchange Hand Study",
        caption: "Delicate finger detailing highlighting the ring during hand-clasp photography.",
        src: "/images/services/engagement/engagement-couple-mehndi-hands.jpg",
        alt: "Illustrative close-up of clasped hands with henna and gold ring",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "eng-gal-2",
        title: "Soft Pearl & Rose Pairing",
        caption: "Subtle floral mehndi balanced against champagne silk and floral accents.",
        src: "/images/services/sparkle/sparkle-occasion-mehndi-hands.jpg",
        alt: "Illustrative bridal hands with delicate henna beside white and pink roses",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "eng-gal-3",
        title: "Engagement Portfolio Slot",
        caption: "Reserved frame awaiting verified sagai and engagement client photography.",
        src: "/images/placeholders/mandala-frame.svg",
        alt: "Original geometric mandala placeholder frame for engagement mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Dedicated Engagement Styling?",
    benefits: [
      {
        id: "eng-ben-1",
        title: "Enhances the Ring Moment",
        description:
          "Open spacing around knuckles prevents heavy lines from competing with diamond or gold ring details.",
        icon: "gem",
      },
      {
        id: "eng-ben-2",
        title: "Pairs With Contemporary Outfits",
        description:
          "Lighter compositions harmonize effortlessly with gowns, draped sarees, and pastel Indo-Western silhouettes.",
        icon: "sparkles",
      },
      {
        id: "eng-ben-3",
        title: "Leaves Room for Bridal Mehndi",
        description:
          "A lighter wrist-length pattern creates a clear visual step up when your full bridal ceremony arrives.",
        icon: "layers",
      },
      {
        id: "eng-ben-4",
        title: "Personal Story Touches",
        description:
          "Subtle initials or paired motifs add personal meaning without cluttering the palm.",
        icon: "flower",
      },
    ],
    occasionsHeading: "Celebrations Suited to Engagement Mehndi",
    occasionsIntro:
      "Created for couples and families hosting intimate or formal pre-wedding milestones in Varanasi.",
    occasions: [
      {
        id: "eng-occ-1",
        title: "Sagai & Ring Exchange",
        description: "Balanced front and back-hand framing crafted for close-up ring photographs.",
      },
      {
        id: "eng-occ-2",
        title: "Roka & Blessing Ceremonies",
        description: "Understated palm mandalas and clean cuff trails for daytime family functions.",
      },
      {
        id: "eng-occ-3",
        title: "Cocktail & Engagement Soirées",
        description: "Modern lace-inspired hand cuffs pairing smoothly with evening wear.",
      },
    ],
    faqs: [
      {
        id: "eng-faq-1",
        question: "How much coverage is typical for engagement mehndi?",
        answer:
          "Most engagement bookings focus on the palms, backs of hands, and wrist cuffs—keeping the silhouette refined so jewellery and outfits remain prominent.",
      },
      {
        id: "eng-faq-2",
        question: "Can we include couple initials in an engagement design?",
        answer:
          "Yes, discreet initials or simple heart motifs can be integrated neatly into the wrist band or ring-finger arch on request.",
      },
      {
        id: "eng-faq-3",
        question: "Will engagement mehndi clash with Indo-Western gowns?",
        answer:
          "No. Choosing airy floral trails or haath-phool-inspired lace patterns creates a seamless bridge with contemporary silhouettes.",
      },
      {
        id: "eng-faq-4",
        question: "Should grooms or partners also enquire if they want a minimal motif?",
        answer:
          "Yes. Minimal initials or small symbolic marks can be discussed together during your consultation enquiry.",
      },
    ],
    relatedSlugs: [
      "bridal-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
      "sparkle-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Engagement / Ring Ceremony Mehndi designs in Varanasi.",
  },

  {
    slug: "festival-mehndi-varanasi",
    path: "/services/festival-mehndi-varanasi",
    name: "Festival Mehndi",
    shortName: "Festival",
    categoryLabel: "Seasonal Celebrations",
    theme: {
      heroStyle: "festive-warm",
      variationLayout: "framed-grid",
      galleryLayout: "classic-triptych",
      accentLabel: "Teej, Diwali & Auspicious Gatherings",
    },
    metaTitle: "Festival Mehndi Service in Varanasi | Teej & Diwali",
    metaDescription:
      "Celebrate Teej, Diwali, Raksha Bandhan, and family festivities with graceful festival mehndi designs in Varanasi. Explore styles and enquire today.",
    h1: "Festive Mehndi Designs for Celebrations in Varanasi",
    heroEyebrow: "Seasonal & Festive Artistry · Varanasi",
    heroSubtitle:
      "Auspicious floral palms, delicate wrist bands, and contemporary festive trails tailored for Teej, Diwali, Raksha Bandhan, and family occasions.",
    heroImage: {
      src: "/images/services/festival/festival-floral-mehndi-palms.jpg",
      alt: "Illustrative close-up of dark maroon stained floral mehndi palms paired with gold bangles",
      objectPosition: "center 42%",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "What Makes Festival Mehndi Ideal for Seasonal Occasions?",
      directAnswer:
        "Festival mehndi offers celebratory, versatile henna patterns—from compact floral palms to graceful wrist-length trails—suited to Indian seasonal gatherings without requiring an extended bridal sitting.",
      paragraphs: [
        "From Hariyali and Hartalika Teej to Diwali evenings, Raksha Bandhan, Eid, and Chhath gatherings, applying mehndi brings warmth and tradition into the home. Each design captures festive joy through bold lotus blooms, leaf vines, and delicate dotted borders.",
        "Whether you are dressing in a vibrant Banarasi silk saree or a light embroidered suit, festival patterns adapt smoothly across personal styles and household celebrations.",
      ],
      highlights: [
        { label: "Key Festivals", value: "Teej, Diwali, Rakhi, Eid & family pujas" },
        { label: "Design Scale", value: "Minimalist accents to full-palm florals" },
        { label: "Group Options", value: "Individual or neighborhood family gatherings" },
        { label: "Style Pairing", value: "Banarasi sarees, kurtas & festive lehengas" },
      ],
    },
    variationsHeading: "Festive Mehndi Design Variations",
    variationsIntro:
      "Fresh seasonal compositions spanning classic temple florals to sleek modern trails.",
    variations: [
      {
        id: "fest-lotus-palm",
        title: "Lotus & Festive Palm Florals",
        description:
          "Bold blooming lotus centerpieces surrounded by leafy tendrils and balanced finger-tip patterns.",
        detailTag: "Auspicious",
      },
      {
        id: "fest-tikki",
        title: "Traditional Gol Tikki",
        description:
          "Crisp circular mandalas accented with small dots and clean shaded fingertips for timeless festive elegance.",
        detailTag: "Classic",
      },
      {
        id: "fest-diagonal-bel",
        title: "Diagonal Festive Bel",
        description:
          "Graceful leafy trail sweeping from wrist to index finger for quick, effortless festive wear.",
        detailTag: "Light & Airy",
      },
      {
        id: "fest-bangle-cuff",
        title: "Back-Hand Bangle Lace",
        description:
          "Ornamental lace cuffs designed to complement festive glass bangles and metallic kadas.",
        detailTag: "Back Hand",
      },
      {
        id: "fest-half-sleeve",
        title: "Half-Hand Traditional Set",
        description:
          "Coordinated inner-palm and wrist coverage for Teej vrat, family pujas, and milestone celebrations.",
        detailTag: "Mid Coverage",
      },
    ],
    galleryHeading: "Festive Mehndi Highlights",
    galleryIntro:
      "Illustrative photographs displaying deep-stained floral palms and graceful application techniques for seasonal celebrations.",
    gallery: [
      {
        id: "fest-gal-1",
        title: "Deep Maroon Floral Palms",
        caption: "Festive full-palm blooms paired seamlessly with classic gold bangles.",
        src: "/images/services/festival/festival-floral-mehndi-palms.jpg",
        alt: "Illustrative close-up of dark stained floral mehndi palms",
        objectPosition: "center 42%",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "fest-gal-2",
        title: "Minimal Festive Palm Study",
        caption: "Clean floral outline suited for daytime pujas and family gatherings.",
        src: "/images/services/karwa-chauth/karwa-chauth-festive-mehndi.jpg",
        alt: "Illustrative close-up of floral palm mehndi for festive occasions",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "fest-gal-3",
        title: "Festive Portfolio Slot",
        caption: "Reserved space awaiting verified seasonal mehndi studio photography.",
        src: "/images/placeholders/festive-frame.svg",
        alt: "Original lotus placeholder artwork for festival mehndi gallery slot",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Book Festival Mehndi?",
    benefits: [
      {
        id: "fest-ben-1",
        title: "Flexible Design Density",
        description:
          "Pick subtle minimalist vines or richer floral palms depending on your schedule and outfit.",
        icon: "flower",
      },
      {
        id: "fest-ben-2",
        title: "Honors Seasonal Traditions",
        description:
          "Classic lotus, peacock, and circular mandala motifs keep heritage celebrations visually authentic.",
        icon: "sparkles",
      },
      {
        id: "fest-ben-3",
        title: "Ideal for Family Gatherings",
        description:
          "Easy to coordinate multiple hands across cousins, friends, and elders in one festive evening.",
        icon: "users",
      },
      {
        id: "fest-ben-4",
        title: "Pairs With Ethnic Jewellery",
        description:
          "Wrist cuffs and finger accents highlight bangles and rings without feeling visually crowded.",
        icon: "gem",
      },
    ],
    occasionsHeading: "Seasonal Events Covered",
    occasionsIntro:
      "Celebrate Varanasi’s vibrant festive calendar with thoughtfully planned henna styling.",
    occasions: [
      {
        id: "fest-occ-1",
        title: "Hartalika & Hariyali Teej",
        description: "Traditional auspicious motifs honoring monsoon festivities across Varanasi homes.",
      },
      {
        id: "fest-occ-2",
        title: "Diwali & Bhai Dooj",
        description: "Clean contemporary floral trails complementing luminous evening celebrations.",
      },
      {
        id: "fest-occ-3",
        title: "Raksha Bandhan & Eid",
        description: "Fresh back-hand vines and compact mandalas suitable for festive visits.",
      },
    ],
    faqs: [
      {
        id: "fest-faq-1",
        question: "Which festivals are most commonly booked for festive mehndi?",
        answer:
          "Enquiries typically pick up around Teej, Karwa Chauth, Raksha Bandhan, Diwali, Eid, and family puja celebrations throughout the year.",
      },
      {
        id: "fest-faq-2",
        question: "Can friends or neighbors book a joint festival session?",
        answer:
          "Yes, group festive enquiries can be coordinated by sharing the approximate guest count, preferred design style, and venue area.",
      },
      {
        id: "fest-faq-3",
        question: "Do I have to choose traditional dense designs for festivals?",
        answer:
          "Not at all. Airy Arabic trails, dainty cuffs, and clean floral palm motifs are equally popular for festive dressing.",
      },
      {
        id: "fest-faq-4",
        question: "When should I enquire ahead of peak festive dates?",
        answer:
          "Because peak festivals like Teej and Diwali have concentrated demand, sending an enquiry a little early helps secure your preferred slot.",
      },
    ],
    relatedSlugs: [
      "karwa-chauth-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
      "gujarati-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Festival Mehndi designs and availability in Varanasi.",
  },

  {
    slug: "arabic-mehndi-design-varanasi",
    path: "/services/arabic-mehndi-design-varanasi",
    name: "Arabic Mehndi",
    shortName: "Arabic",
    categoryLabel: "Floral & Negative Space",
    theme: {
      heroStyle: "editorial-airy",
      variationLayout: "editorial-list",
      galleryLayout: "editorial-masonry",
      accentLabel: "Flowing Vines & Open Breathing Space",
    },
    metaTitle: "Arabic Mehndi Designs in Varanasi | Floral Bel Styles",
    metaDescription:
      "Discover flowing floral Arabic mehndi designs in Varanasi featuring graceful vines, bold outlines, and airy negative space for weddings and festivals.",
    h1: "Arabic Mehndi Designs in Varanasi",
    heroEyebrow: "Contemporary Floral Artistry · Varanasi",
    heroSubtitle:
      "Bold floral contours, diagonal leafy bels, and refined open space—designed for clean elegance across weddings, engagements, and festive occasions.",
    heroImage: {
      src: "/images/services/arabic/arabic-floral-bel-mehndi.jpg",
      alt: "Illustrative close-up of flowing floral Arabic mehndi trail being applied with a henna cone",
      objectPosition: "center 45%",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
    },
    introduction: {
      heading: "What Defines Authentic Arabic-Inspired Mehndi?",
      directAnswer:
        "Arabic mehndi is defined by sweeping diagonal compositions, bold floral and leafy outlines, soft internal shading, and intentional negative space rather than dense wall-to-wall fill.",
      paragraphs: [
        "Unlike heavily packed traditional coverage, Arabic-inspired designs let skin tone frame every petal and vine. That contrast creates an unmistakably crisp, modern look that catches the eye effortlessly even from a distance.",
        "In Varanasi, Arabic mehndi is a favorite among bridesmaids, wedding guests, festive shoppers, and modern brides who love bold botanical flow without heavy arm coverage.",
      ],
      highlights: [
        { label: "Signature Look", value: "Diagonal floral trails with bold outlines" },
        { label: "Space Balance", value: "Generous negative space between motifs" },
        { label: "Application Feel", value: "Lighter, quicker silhouettes than full bridal" },
        { label: "Best Pairing", value: "Suits, lehengas, sarees & evening gowns" },
      ],
    },
    variationsHeading: "Arabic Mehndi Design Variations",
    variationsIntro:
      "Clean botanical trails and contemporary Gulf-inspired motifs adaptable to either palms or backs of hands.",
    variations: [
      {
        id: "arab-diagonal-bel",
        title: "Classic Diagonal Floral Bel",
        description:
          "A sweeping floral vine rising organically from the outer wrist across the palm toward the fingertips.",
        detailTag: "Signature Trail",
      },
      {
        id: "arab-shaded-rose",
        title: "Shaded Rose & Leaf Motifs",
        description:
          "Layered petals finished with delicate feathered shading that brings painterly softness to bold outlines.",
        detailTag: "Shaded Detail",
      },
      {
        id: "arab-back-hand",
        title: "Back-Hand Statement Vine",
        description:
          "Graceful asymmetrical curves across the back of the hand finishing cleanly along the middle or index finger.",
        detailTag: "Editorial",
      },
      {
        id: "arab-indo-arabic",
        title: "Indo-Arabic Fusion",
        description:
          "Pairs open Arabic vine flow with small traditional jaali pockets and fine Indian dotwork borders.",
        detailTag: "Fusion",
      },
      {
        id: "arab-cuff",
        title: "Minimalist Wrist Cuff & Rings",
        description:
          "Sculpted botanical wrist band linked cleanly to delicate finger accents for modern eveningwear.",
        detailTag: "Minimalist",
      },
    ],
    galleryHeading: "Arabic Mehndi Visual Study",
    galleryIntro:
      "Illustrative real photography depicting flowing cone application and crisp geometric back-hand accents.",
    gallery: [
      {
        id: "arab-gal-1",
        title: "Flowing Cone Bel Application",
        caption: "Delicate vine structure built with expressive petal outlines and open wrist framing.",
        src: "/images/services/arabic/arabic-floral-bel-mehndi.jpg",
        alt: "Illustrative photo of flowing Arabic mehndi being applied with henna cone",
        objectPosition: "center 45%",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
      },
      {
        id: "arab-gal-2",
        title: "Back-Hand Lattice & Vine Accent",
        caption: "Clean Indo-Arabic contrast merging bold curves with airy grid details.",
        src: "/images/services/shared/back-hand-jaali-detail.jpg",
        alt: "Illustrative close-up of back-hand floral and lattice mehndi",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "arab-gal-3",
        title: "Arabic Portfolio Slot",
        caption: "Reserved frame awaiting verified studio Arabic mehndi photography.",
        src: "/images/placeholders/floral-bel-frame.svg",
        alt: "Original floral bel placeholder artwork for Arabic mehndi portfolio",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Arabic Mehndi Designs?",
    benefits: [
      {
        id: "arab-ben-1",
        title: "High Visual Contrast",
        description:
          "Generous negative space lets bold botanical outlines stand out crisply against the skin.",
        icon: "compass",
      },
      {
        id: "arab-ben-2",
        title: "Versatile Across Outfits",
        description:
          "Looks equally polished alongside Banarasi silks, chiffon sarees, and contemporary evening wear.",
        icon: "flower",
      },
      {
        id: "arab-ben-3",
        title: "Comfortable Wearability",
        description:
          "Open layouts feel lighter for wedding guests, bridesmaids, and festive shoppers on the move.",
        icon: "clock",
      },
      {
        id: "arab-ben-4",
        title: "Easy to Customize",
        description:
          "Trails can stay delicate and slim or expand effortlessly into rich Indo-Arabic coverage.",
        icon: "sparkles",
      },
    ],
    occasionsHeading: "Best Occasions for Arabic Mehndi",
    occasionsIntro:
      "A refined choice whenever you want expressive henna art with effortless modern balance.",
    occasions: [
      {
        id: "arab-occ-1",
        title: "Bridesmaids & Wedding Guests",
        description: "Stylish diagonal trails that complement group outfits cleanly.",
      },
      {
        id: "arab-occ-2",
        title: "Sagai & Reception Evenings",
        description: "Editorial negative space that showcases rings, watches, and bracelets.",
      },
      {
        id: "arab-occ-3",
        title: "Festivals & Family Celebrations",
        description: "Classic choice for Eid, Diwali, Rakhi, and daytime family gatherings.",
      },
    ],
    faqs: [
      {
        id: "arab-faq-1",
        question: "What is the main difference between Arabic and Rajasthani mehndi?",
        answer:
          "Arabic mehndi uses bold floral outlines, diagonal vines, and generous open skin space, whereas Rajasthani mehndi uses dense, symmetrical full-coverage traditional patterns.",
      },
      {
        id: "arab-faq-2",
        question: "Can Arabic mehndi be blended with traditional Indian details?",
        answer:
          "Yes. Indo-Arabic designs weave fine Indian jaali checks and lotus buds into flowing Arabic floral vines.",
      },
      {
        id: "arab-faq-3",
        question: "Does Arabic mehndi work well on the back of the hand?",
        answer:
          "Yes—asymmetrical sweeping trails and floral wrist cuffs look especially striking on the back of the hand.",
      },
      {
        id: "arab-faq-4",
        question: "Is Arabic mehndi suitable for modern brides?",
        answer:
          "Many brides who prefer airy minimalism choose fuller Indo-Arabic or layered floral trails over dense elbow-length coverage.",
      },
    ],
    relatedSlugs: [
      "festival-mehndi-varanasi",
      "bridal-mehndi-design-varanasi",
      "gujarati-mehndi-design-varanasi",
      "engagement-mehndi-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Arabic Mehndi designs and booking in Varanasi.",
  },

  {
    slug: "rajasthani-mehndi-design-varanasi",
    path: "/services/rajasthani-mehndi-design-varanasi",
    name: "Rajasthani Mehndi",
    shortName: "Rajasthani",
    categoryLabel: "Heritage Traditional",
    theme: {
      heroStyle: "heritage-framed",
      variationLayout: "arched-cards",
      galleryLayout: "featured-lead",
      accentLabel: "Royal Arches, Jaali & Heritage Motifs",
    },
    metaTitle: "Rajasthani Mehndi Designs in Varanasi | Traditional Art",
    metaDescription:
      "Explore heritage Rajasthani mehndi designs in Varanasi featuring intricate jaali lattices, lotus motifs, peacocks, and royal symmetrical arm coverage.",
    h1: "Traditional Rajasthani Mehndi Designs in Varanasi",
    heroEyebrow: "Heritage Indian Artistry · Varanasi",
    heroSubtitle:
      "Inspired by palace architecture and folk symmetry—intricate jaali lattices, lotus blooms, peacock curves, and balanced full-arm storytelling.",
    heroImage: {
      src: "/images/services/rajasthani/rajasthani-traditional-jaali-mehndi.jpg",
      alt: "Illustrative photograph of intricate full-arm traditional Rajasthani mehndi with jaali and lotus motifs",
      objectPosition: "center",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "What Gives Rajasthani Mehndi Its Timeless Royal Character?",
      directAnswer:
        "Rajasthani mehndi stands out for its dense, mirror-symmetric composition layered with architectural jharokha arches, fine jaali grids, peacocks, lotuses, and continuous bracelet-style bands.",
      paragraphs: [
        "Deeply rooted in North Indian bridal heritage, Rajasthani-inspired henna transforms both palms and forearms into coordinated visual tapestries. Every band connects intentionally to the next—moving from scalloped fingertips to geometric wrists and ornamental upper borders.",
        "This rich aesthetic pairs naturally with heavy zari embroidery, Banarasi brocades, kundan chokers, and traditional wedding ceremonies across Varanasi.",
      ],
      highlights: [
        { label: "Core Motifs", value: "Jaali checks, lotus, peacock & royal arches" },
        { label: "Composition", value: "Symmetrical full-palm to elbow layouts" },
        { label: "Best Pairing", value: "Banarasi silk & heavy embroidered lehengas" },
        { label: "Customization", value: "Traditional density scaled to preference" },
      ],
    },
    variationsHeading: "Rajasthani Mehndi Design Variations",
    variationsIntro:
      "Classic heritage bands refined with crisp modern spacing so every intricate line stays defined.",
    variations: [
      {
        id: "raj-jaali",
        title: "Architectural Jaali & Arches",
        description:
          "Delicate jharokha domes filled with balanced cross-hatch grids evoking Rajasthani courtyard screens.",
        detailTag: "Heritage",
      },
      {
        id: "raj-peacock",
        title: "Peacock & Lotus Pairing",
        description:
          "Graceful curved peacock silhouettes balanced across twin palms with blooming lotus medallions.",
        detailTag: "Symbolic",
      },
      {
        id: "raj-mirror",
        title: "Mirror-Symmetric Arms",
        description:
          "Matching left and right forearm bands that create striking visual harmony when hands are lifted together.",
        detailTag: "Symmetrical",
      },
      {
        id: "raj-bangle-band",
        title: "Layered Kada & Cuff Borders",
        description:
          "Structured wrist rings echoing heirloom kadas to anchor busy palm motifs with clarity.",
        detailTag: "Structured",
      },
      {
        id: "raj-cultural",
        title: "Traditional Ceremonial Vignettes",
        description:
          "Classic folk motifs such as kalash, floral umbrellas, and scalloped garlands planned thoughtfully on request.",
        detailTag: "Ceremonial",
      },
    ],
    galleryHeading: "Rajasthani Mehndi Study",
    galleryIntro:
      "Illustrative real photography showing detailed full-arm jaali bands and traditional symmetrical handwork.",
    gallery: [
      {
        id: "raj-gal-1",
        title: "Full-Arm Traditional Jaali",
        caption: "Layered latticework, lotus borders, and mirrored avian motifs across both arms.",
        src: "/images/services/rajasthani/rajasthani-traditional-jaali-mehndi.jpg",
        alt: "Illustrative full-arm traditional Rajasthani mehndi with jaali and bird motifs",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "raj-gal-2",
        title: "Fine Bridal Band Detail",
        caption: "Rich bridal coverage paired with traditional red lehenga embroidery.",
        src: "/images/services/bridal/bridal-mehndi-hands-varanasi.jpg",
        alt: "Illustrative close-up of detailed traditional bridal mehndi hands",
        isIllustrative: true,
        creditLabel: "Illustrative · Unsplash License",
      },
      {
        id: "raj-gal-3",
        title: "Rajasthani Portfolio Slot",
        caption: "Reserved frame awaiting verified studio Rajasthani mehndi photography.",
        src: "/images/placeholders/bridal-frame.svg",
        alt: "Original heritage arch placeholder artwork for Rajasthani mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Rajasthani-Inspired Mehndi?",
    benefits: [
      {
        id: "raj-ben-1",
        title: "Rich Ceremonial Presence",
        description:
          "Dense layered bands match the grandeur of heirloom wedding textiles and heavy gold jewellery.",
        icon: "gem",
      },
      {
        id: "raj-ben-2",
        title: "Clean Symmetrical Balance",
        description:
          "Mirrored layouts make joined-hand portraits and pheras photography look composed and timeless.",
        icon: "layers",
      },
      {
        id: "raj-ben-3",
        title: "Deep Cultural Storytelling",
        description:
          "Lotus, peacock, and arch motifs celebrate classic Indian wedding symbolism.",
        icon: "compass",
      },
      {
        id: "raj-ben-4",
        title: "Scalable Arm Length",
        description:
          "Can be styled tightly to the wrist for festive wear or extended along the forearm for brides.",
        icon: "sparkles",
      },
    ],
    occasionsHeading: "Occasions That Suit Rajasthani Mehndi",
    occasionsIntro:
      "Favored by brides and families seeking unmistakable traditional richness.",
    occasions: [
      {
        id: "raj-occ-1",
        title: "Traditional Bridal Ceremonies",
        description: "Full-coverage heritage arms designed for classic wedding attire.",
      },
      {
        id: "raj-occ-2",
        title: "Destination & Palace-Theme Weddings",
        description: "Matches ornate mandaps, marigold decor, and royal wedding palettes.",
      },
      {
        id: "raj-occ-3",
        title: "Milestone Anniversaries & Teej",
        description: "Wrist-length jaali and peacock pairs bring festive heirloom character.",
      },
    ],
    faqs: [
      {
        id: "raj-faq-1",
        question: "How is Rajasthani mehndi different from Marwadi mehndi?",
        answer:
          "Both celebrate rich traditional coverage; Rajasthani designs often emphasize architectural arches, jaali screens, and mirrored folk symmetry, while Marwadi designs highlight dense interlocking floral and heritage storytelling bands.",
      },
      {
        id: "raj-faq-2",
        question: "Can Rajasthani motifs be done without full elbow-length arms?",
        answer:
          "Yes. Traditional jaali grids, lotuses, and peacock accents adapt cleanly to wrist-length or mid-forearm designs.",
      },
      {
        id: "raj-faq-3",
        question: "Do Banarasi sarees pair well with Rajasthani mehndi?",
        answer:
          "Yes—the fine symmetry and classic Indian motifs complement woven Banarasi zari borders beautifully.",
      },
      {
        id: "raj-faq-4",
        question: "Can subtle personalized initials be hidden inside Rajasthani patterns?",
        answer:
          "Yes, small initials or dates can be tucked discreetly within arch borders or wrist bands on request.",
      },
    ],
    relatedSlugs: [
      "marwadi-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
      "gujarati-mehndi-design-varanasi",
      "karwa-chauth-mehndi-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about traditional Rajasthani Mehndi designs in Varanasi.",
  },

  {
    slug: "gujarati-mehndi-design-varanasi",
    path: "/services/gujarati-mehndi-design-varanasi",
    name: "Gujarati Mehndi",
    shortName: "Gujarati",
    categoryLabel: "Paisley & Festive Motifs",
    theme: {
      heroStyle: "heritage-framed",
      variationLayout: "framed-grid",
      galleryLayout: "classic-triptych",
      accentLabel: "Paisley Curves & Balanced Symmetry",
    },
    metaTitle: "Gujarati Mehndi Designs in Varanasi | Paisley & Bridal",
    metaDescription:
      "Explore traditional and contemporary Gujarati mehndi designs in Varanasi featuring graceful paisleys, peacock curves, and balanced festive detailing.",
    h1: "Gujarati Mehndi Designs in Varanasi",
    heroEyebrow: "Classic Paisley & Festive Craft · Varanasi",
    heroSubtitle:
      "Graceful mango-paisley curves, delicate dotted arcs, and joyful symmetrical patterns blending Gujarati warmth with modern bridal refinement.",
    heroImage: {
      src: "/images/services/gujarati/gujarati-bridal-henna-detail.jpg",
      alt: "Illustrative macro close-up of bridal mehndi hand with red bangles and gold rings",
      objectPosition: "center",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "What Makes Gujarati-Inspired Mehndi Distinct?",
      directAnswer:
        "Gujarati mehndi blends playful paisley (ambi) curves, expressive swirls, dotted arches, and delicate spacing—creating rich traditional charm that still feels lively and approachable.",
      paragraphs: [
        "Compared with ultra-dense heirloom coverage, Gujarati-inspired patterns celebrate rhythmic curves and clearly visible motif outlines. Mango paisleys, tiny blossoms, and fine checkered cuffs lend unmistakable warmth to both palms and fingers.",
        "This versatile balance makes it appealing for brides seeking lighter traditional detail as well as family guests celebrating Garba, Navratri, Diwali, and wedding ceremonies in Varanasi.",
      ],
      highlights: [
        { label: "Signature Motifs", value: "Mango paisley (ambi), swirls & dotted arcs" },
        { label: "Density", value: "Balanced mid-to-full traditional rhythm" },
        { label: "Festive Fit", value: "Navratri, sangeet nights & wedding rituals" },
        { label: "Styling", value: "Works on both palms and back-hand layouts" },
      ],
    },
    variationsHeading: "Gujarati Mehndi Design Variations",
    variationsIntro:
      "From playful swirling paisleys to refined dotted bridal cuffs, every pattern maintains crisp legibility.",
    variations: [
      {
        id: "guj-paisley",
        title: "Classic Ambi & Paisley Flow",
        description:
          "Interlocking teardrop paisleys outlined cleanly and accented with fine internal leaf hatching.",
        detailTag: "Signature",
      },
      {
        id: "guj-contemporary",
        title: "Contemporary Gujarati Minimal",
        description:
          "Traditional paisley silhouettes framed with modern negative space for breezy sangeet and daytime functions.",
        detailTag: "Modern",
      },
      {
        id: "guj-dotted-arch",
        title: "Dotted Scallop & Swirl Bands",
        description:
          "Repeating semi-circular arcs dotted cleanly along wrists and knuckles for joyful symmetry.",
        detailTag: "Detailed",
      },
      {
        id: "guj-bridal-blend",
        title: "Gujarati-Bridal Full Palm",
        description:
          "Dense swirling base paired with refined finger bands and circular palm medallions.",
        detailTag: "Bridal",
      },
      {
        id: "guj-backhand",
        title: "Back-Hand Paisley Trails",
        description:
          "Flowing curved paisleys wrapping gracefully from the wrist toward the ring and middle fingers.",
        detailTag: "Back Hand",
      },
    ],
    galleryHeading: "Gujarati Mehndi Study",
    galleryIntro:
      "Illustrative real photographs emphasizing fine paisley curves, swirling borders, and ring-finger framing.",
    gallery: [
      {
        id: "guj-gal-1",
        title: "Close-Up Paisley & Swirl Detail",
        caption: "Delicate curved strokes and dotted finger framing beside red bridal bangles.",
        src: "/images/services/gujarati/gujarati-bridal-henna-detail.jpg",
        alt: "Illustrative close-up of Gujarati-inspired bridal mehndi hand",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "guj-gal-2",
        title: "Symmetrical Palm Rhythm",
        caption: "Dual-palm balance framed with colorful festive bangles and silk fabric.",
        src: "/images/services/wedding/wedding-family-mehndi-palms.jpg",
        alt: "Illustrative henna palms showcasing symmetrical traditional motifs",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
      },
      {
        id: "guj-gal-3",
        title: "Gujarati Portfolio Slot",
        caption: "Reserved frame awaiting verified studio Gujarati mehndi photography.",
        src: "/images/placeholders/mandala-frame.svg",
        alt: "Original mandala placeholder frame for Gujarati mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Gujarati-Inspired Patterns?",
    benefits: [
      {
        id: "guj-ben-1",
        title: "Lively Curved Movement",
        description:
          "Paisley teardrops and flowing spirals create energetic elegance without visual stiffness.",
        icon: "compass",
      },
      {
        id: "guj-ben-2",
        title: "Readable Motif Clarity",
        description:
          "Defined outlines around each ambi and swirl ensure details stay clear from every viewing angle.",
        icon: "sparkles",
      },
      {
        id: "guj-ben-3",
        title: "Festive Versatility",
        description:
          "Transitions effortlessly between Garba evenings, family weddings, and daytime pujas.",
        icon: "flower",
      },
      {
        id: "guj-ben-4",
        title: "Customizable Coverage",
        description:
          "Adaptable from delicate wrist-length accents up to full ceremonial palms.",
        icon: "layers",
      },
    ],
    occasionsHeading: "Ideal Celebrations for Gujarati Mehndi",
    occasionsIntro:
      "A warm, joyful choice for vibrant ethnic gatherings across Varanasi.",
    occasions: [
      {
        id: "guj-occ-1",
        title: "Sangeet & Garba Nights",
        description: "Rhythmic curved motifs matching vibrant bandhani and mirror-work outfits.",
      },
      {
        id: "guj-occ-2",
        title: "Navratri & Festive Gatherings",
        description: "Lively palm paisleys well suited to energetic multi-day celebrations.",
      },
      {
        id: "guj-occ-3",
        title: "Traditional Weddings & Haldi",
        description: "Balanced traditional flair for brides, sisters, and close relatives.",
      },
    ],
    faqs: [
      {
        id: "guj-faq-1",
        question: "What motif best represents Gujarati mehndi?",
        answer:
          "The curved mango paisley (ambi), paired with scalloped dotted arcs, delicate swirls, and balanced negative space, is central to Gujarati-inspired styling.",
      },
      {
        id: "guj-faq-2",
        question: "Can Gujarati mehndi be kept modern and light?",
        answer:
          "Yes—opening up the spacing between paisley clusters creates a crisp, contemporary look ideal for evening functions.",
      },
      {
        id: "guj-faq-3",
        question: "Does Gujarati mehndi complement bandhani or colourful lehengas?",
        answer:
          "Yes, its lively swirling contours pair naturally with vibrant festive palettes and traditional mirror-work embroidery.",
      },
      {
        id: "guj-faq-4",
        question: "Can Gujarati paisleys be combined with Arabic floral trails?",
        answer:
          "Yes, blending bold floral vines with paisley accents creates a graceful custom fusion style.",
      },
    ],
    relatedSlugs: [
      "rajasthani-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
      "bridal-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Gujarati Mehndi designs in Varanasi.",
  },

  {
    slug: "marwadi-mehndi-design-varanasi",
    path: "/services/marwadi-mehndi-design-varanasi",
    name: "Marwadi Mehndi",
    shortName: "Marwadi",
    categoryLabel: "Dense Traditional Bridal",
    theme: {
      heroStyle: "bridal-royal",
      variationLayout: "arched-cards",
      galleryLayout: "featured-lead",
      accentLabel: "Rich Coverage & Heritage Storytelling",
    },
    metaTitle: "Marwadi Mehndi Designs in Varanasi | Bridal Coverage",
    metaDescription:
      "Explore dense traditional Marwadi mehndi designs in Varanasi with fine interlocking detailing, heritage motifs, and full bridal palm coverage.",
    h1: "Traditional Marwadi Mehndi Designs in Varanasi",
    heroEyebrow: "Classic Full-Coverage Artistry · Varanasi",
    heroSubtitle:
      "Richly layered traditional bands, fine fingertip caps, and interlocking heritage motifs crafted for brides who cherish classic fullness.",
    heroImage: {
      src: "/images/services/marwadi/marwadi-full-coverage-mehndi.jpg",
      alt: "Illustrative close-up of rich dark full-coverage Marwadi henna palms",
      objectPosition: "center 45%",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "What Defines Traditional Marwadi Mehndi?",
      directAnswer:
        "Marwadi mehndi is celebrated for rich, continuous coverage filled with fine interlocking lines, traditional floral bands, shaded fingertips, and timeless bridal symmetry.",
      paragraphs: [
        "Whereas minimalist styles highlight wide empty spaces, Marwadi compositions embrace intricate abundance—every section of the palm and forearm carries thoughtfully scaled motifs woven tightly together.",
        "For brides and families in Varanasi drawn to unmistakable heirloom richness, Marwadi styling pairs gracefully with deep maroon lehengas, heavy odhnis, and traditional gold jewellery.",
      ],
      highlights: [
        { label: "Visual Density", value: "Dense, continuous heirloom coverage" },
        { label: "Signature Finish", value: "Detailed bands & rich fingertip staining" },
        { label: "Typical Length", value: "Full palms extending to forearm or elbow" },
        { label: "Best Suited For", value: "Traditional bridal & family heirloom looks" },
      ],
    },
    variationsHeading: "Marwadi Mehndi Design Variations",
    variationsIntro:
      "Heirloom-inspired coverage options crafted with steady line precision so dense patterns remain visually harmonious.",
    variations: [
      {
        id: "mar-full-palm",
        title: "Full-Coverage Bridal Palms",
        description:
          "Edge-to-edge palm patterning accented with classic curved lines, fine scallops, and richly covered fingertips.",
        detailTag: "Full Coverage",
      },
      {
        id: "mar-story-bands",
        title: "Horizontal Heritage Bands",
        description:
          "Stacked decorative borders running cleanly across the forearm—each alternating florals, dots, and geometric checks.",
        detailTag: "Layered",
      },
      {
        id: "mar-dark-contrast",
        title: "Fine Line & Solid Contrast",
        description:
          "Alternates delicate hair-thin grids with deeper filled motifs so intricate patterns pop vividly as stain deepens.",
        detailTag: "High Contrast",
      },
      {
        id: "mar-traditional-feet",
        title: "Coordinated Bridal Feet",
        description:
          "Optional matching ankle borders and floral bands echoing the wrist motifs of your hand composition.",
        detailTag: "Optional",
      },
      {
        id: "mar-elbow",
        title: "Elbow-Length Bridal Pair",
        description:
          "Expansive mirror-symmetric artwork designed for classic traditional ceremonies and grand bridal portraits.",
        detailTag: "Bridal Suite",
      },
    ],
    galleryHeading: "Marwadi Mehndi Study",
    galleryIntro:
      "Illustrative photographs depicting rich full-coverage staining and layered heirloom armwork.",
    gallery: [
      {
        id: "mar-gal-1",
        title: "Rich Full-Coverage Palms",
        caption: "Dense interlocking traditional lines with bold dark fingertip definition.",
        src: "/images/services/marwadi/marwadi-full-coverage-mehndi.jpg",
        alt: "Illustrative close-up of dark full-coverage Marwadi henna palms",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "mar-gal-2",
        title: "Arm-Length Lattice Harmony",
        caption: "Sequential geometric and floral bands showcasing traditional continuity.",
        src: "/images/services/rajasthani/rajasthani-traditional-jaali-mehndi.jpg",
        alt: "Illustrative traditional full-arm mehndi with stacked geometric bands",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "mar-gal-3",
        title: "Marwadi Portfolio Slot",
        caption: "Reserved frame awaiting verified studio Marwadi mehndi photography.",
        src: "/images/placeholders/bridal-frame.svg",
        alt: "Original heritage arch placeholder frame for Marwadi mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Marwadi Mehndi?",
    benefits: [
      {
        id: "mar-ben-1",
        title: "Unmistakable Heirloom Richness",
        description:
          "Full, unbroken detailing celebrates classic North Indian wedding traditions with timeless dignity.",
        icon: "gem",
      },
      {
        id: "mar-ben-2",
        title: "Balanced Micro-Contrast",
        description:
          "Mixing ultra-fine grids with bold floral accents prevents dense coverage from visually blending together.",
        icon: "layers",
      },
      {
        id: "mar-ben-3",
        title: "Complements Heavy Bridal Wear",
        description:
          "Holds its own beside ornate zardozi borders, layered bangles, and deep crimson bridal odhnis.",
        icon: "sparkles",
      },
      {
        id: "mar-ben-4",
        title: "Tailored Band Scaling",
        description:
          "Motif density and sleeve length are calibrated carefully to hand size and comfort.",
        icon: "shield",
      },
    ],
    occasionsHeading: "Occasions Suited to Marwadi Mehndi",
    occasionsIntro:
      "Chosen especially for grand traditional weddings and milestone heritage functions.",
    occasions: [
      {
        id: "mar-occ-1",
        title: "Grand Traditional Weddings",
        description: "Full elbow-length bridal artistry paired with heirloom ceremonial attire.",
      },
      {
        id: "mar-occ-2",
        title: "Classic Family Celebrations",
        description: "Dense wrist-length palms suited for mothers, sisters, and elders who love tradition.",
      },
      {
        id: "mar-occ-3",
        title: "Karwa Chauth & Milestone Anniversaries",
        description: "Rich full-palm patterns bringing bridal nostalgia to festive evenings.",
      },
    ],
    faqs: [
      {
        id: "mar-faq-1",
        question: "Is Marwadi mehndi heavier than standard bridal mehndi?",
        answer:
          "Typically yes—Marwadi styling focuses on dense, continuous coverage with very little empty space and alternating layered traditional bands.",
      },
      {
        id: "mar-faq-2",
        question: "Should I plan extra time for dense Marwadi designs?",
        answer:
          "Because full-coverage detailing requires steady precision, sharing your preferred arm length during enquiry helps plan an unhurried seating schedule.",
      },
      {
        id: "mar-faq-3",
        question: "Can Marwadi coverage end neatly at the wrist instead of the elbow?",
        answer:
          "Yes—you can enjoy the unmistakable dense Marwadi texture scaled neatly to wrist length.",
      },
      {
        id: "mar-faq-4",
        question: "How do I keep dense palm designs looking crisp?",
        answer:
          "Alternating fine jaali textures with clear border dividers keeps each layer distinct and legible in close-up wedding photos.",
      },
    ],
    relatedSlugs: [
      "rajasthani-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
      "karwa-chauth-mehndi-varanasi",
      "gujarati-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about traditional Marwadi Mehndi designs in Varanasi.",
  },

  {
    slug: "sparkle-mehndi-design-varanasi",
    path: "/services/sparkle-mehndi-design-varanasi",
    name: "Sparkle Mehndi",
    shortName: "Sparkle",
    categoryLabel: "Decorative Accents",
    theme: {
      heroStyle: "editorial-airy",
      variationLayout: "editorial-list",
      galleryLayout: "editorial-masonry",
      accentLabel: "Luminous Accents & Event Glamour",
    },
    metaTitle: "Sparkle Mehndi Designs in Varanasi | Reception Styling",
    metaDescription:
      "Explore sparkle mehndi design styles in Varanasi with subtle shimmer and decorative detailing for receptions, sangeets, and evening parties.",
    h1: "Sparkle Mehndi Designs in Varanasi",
    heroEyebrow: "Decorative Evening Styling · Varanasi",
    heroSubtitle:
      "Subtle shimmer highlights and refined decorative accents paired with clean floral outlines for sangeet nights, receptions, and evening celebrations.",
    heroImage: {
      src: "/images/services/sparkle/sparkle-occasion-mehndi-hands.jpg",
      alt: "Illustrative photograph of bridal mehndi hands resting beside white and pink rose garland on champagne silk",
      objectPosition: "center 50%",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    materialNote:
      "Important: Exact decorative shimmer/glitter materials, skin-patch considerations, and availability are confirmed directly with the studio during booking consultation.",
    introduction: {
      heading: "What Is Sparkle Mehndi and When Is It Best Chosen?",
      directAnswer:
        "Sparkle mehndi enhances clean floral or lace-style hand designs with delicate shimmer or jewel-toned accents—designed specifically to catch ambient lighting at evening parties, receptions, and sangeets.",
      paragraphs: [
        "When celebrating under warm chandeliers or fairy-lit wedding lawns, subtle glitter or pearl-inspired highlights add playful dimension alongside traditional henna outlines.",
        "Because decorative materials vary by preference and skin sensitivity, exact product options, drying expectations, and availability are always confirmed transparently during your consultation before the session.",
      ],
      highlights: [
        { label: "Best Lighting", value: "Evening sangeet, cocktail & reception events" },
        { label: "Material Note", value: "Confirmed directly prior to booking" },
        { label: "Design Style", value: "Clean floral cuffs, trails & subtle accents" },
        { label: "Outfit Pairing", value: "Shimmer sarees, gowns & pastel lehengas" },
      ],
    },
    variationsHeading: "Sparkle Mehndi Style Variations",
    variationsIntro:
      "Restrained luminous highlights balanced cleanly so patterns look refined rather than overcrowded.",
    variations: [
      {
        id: "spk-outline",
        title: "Subtle Shimmer Outlines",
        description:
          "Fine floral curves accented delicately at petal tips to softly catch evening reception lighting.",
        detailTag: "Subtle Glow",
      },
      {
        id: "spk-cuff",
        title: "Jewellery-Style Wrist Cuffs",
        description:
          "Ornamental lace bracelets framed with tiny sparkling accents echoing delicate bridal hand jewellery.",
        detailTag: "Evening Wear",
      },
      {
        id: "spk-minimal",
        title: "Minimal Reception Trails",
        description:
          "Airy single-vine back-hand designs with gentle focal shimmer ideal for sequined sarees and gowns.",
        detailTag: "Minimal",
      },
      {
        id: "spk-color-pair",
        title: "Outfit-Coordinated Accents",
        description:
          "Optional gold or silver accent highlights discussed ahead of time to complement zari or stone embroidery.",
        detailTag: "On Confirmation",
      },
      {
        id: "spk-festive",
        title: "Festive Party Highlights",
        description:
          "Playful palm mandalas paired with soft decorative dot accents for Diwali or evening get-togethers.",
        detailTag: "Festive",
      },
    ],
    galleryHeading: "Sparkle & Reception Styling Study",
    galleryIntro:
      "Illustrative photographs highlighting delicate floral framing paired with silk, pearls, and evening elegance. Material samples and verified studio photos are shared upon enquiry.",
    gallery: [
      {
        id: "spk-gal-1",
        title: "Champagne Silk & Rose Framing",
        caption: "Delicate hand styling complemented by pearl-and-rose floral accessories.",
        src: "/images/services/sparkle/sparkle-occasion-mehndi-hands.jpg",
        alt: "Illustrative henna hands styled with rose and pearl garland",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "spk-gal-2",
        title: "Airy Floral Vine Base",
        caption: "Clean floral contours ideal as a refined base for subtle shimmer accents.",
        src: "/images/services/arabic/arabic-floral-bel-mehndi.jpg",
        alt: "Illustrative flowing floral vine mehndi design",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
      },
      {
        id: "spk-gal-3",
        title: "Sparkle Portfolio Slot",
        caption: "Reserved space awaiting verified studio sparkle mehndi photography.",
        src: "/images/placeholders/floral-bel-frame.svg",
        alt: "Original floral bel placeholder frame for sparkle mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Choose Sparkle Mehndi for Evening Events?",
    benefits: [
      {
        id: "spk-ben-1",
        title: "Designed for Evening Light",
        description:
          "Subtle shimmer highlights complement warm banquet lighting, fairy lights, and flash photography.",
        icon: "sparkles",
      },
      {
        id: "spk-ben-2",
        title: "Matches Sequined Attire",
        description:
          "Gold or silver accent tones echo contemporary gown embroidery and reception clutches cleanly.",
        icon: "gem",
      },
      {
        id: "spk-ben-3",
        title: "Transparent Material Review",
        description:
          "Decorative materials and skin-sensitivity questions are discussed openly before confirming your slot.",
        icon: "shield",
      },
      {
        id: "spk-ben-4",
        title: "Restrained Editorial Finish",
        description:
          "Clean outlines and open space ensure sparkle accents stay elegant and tasteful.",
        icon: "flower",
      },
    ],
    occasionsHeading: "Best Events for Sparkle Mehndi",
    occasionsIntro:
      "A glamorous finishing touch tailored to lit evening celebrations.",
    occasions: [
      {
        id: "spk-occ-1",
        title: "Sangeet & Cocktail Nights",
        description: "Modern back-hand cuffs catching stage and fairy-light ambiance.",
      },
      {
        id: "spk-occ-2",
        title: "Wedding Receptions",
        description: "Subtle accents complementing champagne, ivory, or metallic reception ensembles.",
      },
      {
        id: "spk-occ-3",
        title: "Festive Evening Parties",
        description: "Compact luminous floral trails well suited for Diwali celebrations.",
      },
    ],
    faqs: [
      {
        id: "spk-faq-1",
        question: "What materials are used in sparkle mehndi?",
        answer:
          "Specific decorative glitter or shimmer materials and availability are confirmed directly with the studio during booking consultation so you know exactly what will be applied.",
      },
      {
        id: "spk-faq-2",
        question: "Should I mention sensitive skin before choosing sparkle accents?",
        answer:
          "Yes. Always share any skin sensitivities ahead of time so appropriate options or classic henna-only alternatives can be recommended.",
      },
      {
        id: "spk-faq-3",
        question: "Is sparkle mehndi best suited for daytime or evening functions?",
        answer:
          "It shines best under evening lighting such as sangeet nights, cocktail receptions, and Diwali parties, though delicate accents can also suit daytime events.",
      },
      {
        id: "spk-faq-4",
        question: "Can sparkle accents be applied only on selected focal petals?",
        answer:
          "Yes. Highlighting just a few central petals or wrist cuff dots keeps the final finish subtle and refined.",
      },
    ],
    relatedSlugs: [
      "engagement-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
      "bridal-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Sparkle Mehndi options and material availability in Varanasi.",
  },

  {
    slug: "karwa-chauth-mehndi-varanasi",
    path: "/services/karwa-chauth-mehndi-varanasi",
    name: "Karwa Chauth Mehndi",
    shortName: "Karwa Chauth",
    categoryLabel: "Festive Tradition",
    theme: {
      heroStyle: "festive-warm",
      variationLayout: "framed-grid",
      galleryLayout: "featured-lead",
      accentLabel: "Traditional Auspicious Palm Artistry",
    },
    metaTitle: "Karwa Chauth Mehndi in Varanasi | Traditional Designs",
    metaDescription:
      "Celebrate Karwa Chauth in Varanasi with auspicious mandala, floral, and full-palm mehndi designs. Explore festive ideas and confirm your booking early.",
    h1: "Karwa Chauth Mehndi Designs in Varanasi",
    heroEyebrow: "Auspicious Vrat Artistry · Varanasi",
    heroSubtitle:
      "Traditional palm mandalas, delicate crescent and floral motifs, and wrist-length bridal nostalgia crafted for Karwa Chauth celebrations.",
    heroImage: {
      src: "/images/services/karwa-chauth/karwa-chauth-festive-mehndi.jpg",
      alt: "Illustrative close-up of dark maroon floral palm mehndi ideal for Karwa Chauth",
      objectPosition: "center",
      creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    },
    introduction: {
      heading: "What Makes Karwa Chauth Mehndi So Meaningful?",
      directAnswer:
        "Karwa Chauth mehndi celebrates devotion, tradition, and auspicious beauty—bringing together floral palm mandalas, fine bangle-complementing cuffs, and optional personalized accents in honor of the festival.",
      paragraphs: [
        "Across Varanasi, Karwa Chauth carries much of the warmth and excitement of bridal preparation. Red sarees, metallic bangles, and intricate palm henna come together for evening puja rituals and moonrise photography.",
        "Whether you love a nostalgic full-palm traditional layout, a centered lotus mandala, or a discreet initial woven into your wrist border, designs can be shaped cleanly to your preferred coverage and schedule.",
      ],
      highlights: [
        { label: "Popular Motifs", value: "Lotus mandalas, florals & crescent nods" },
        { label: "Coverage Choice", value: "Quick palm tikki to full wrist-length" },
        { label: "Peak Demand", value: "Advance enquiry strongly recommended" },
        { label: "Styling Fit", value: "Red/maroon sarees, chooda & gold bangles" },
      ],
    },
    variationsHeading: "Karwa Chauth Design Variations",
    variationsIntro:
      "Meaningful, festive layouts ranging from nostalgic full palms to crisp contemporary mandalas.",
    variations: [
      {
        id: "kc-mandala",
        title: "Classic Palm Mandala",
        description:
          "Centered lotus mandala radiating outward with fine scalloped rings and balanced finger bands.",
        detailTag: "Auspicious",
      },
      {
        id: "kc-crescent",
        title: "Subtle Moon & Floral Motifs",
        description:
          "Delicate crescent outlines tucked gracefully among blooming vines to honor the evening moonrise ritual.",
        detailTag: "Seasonal",
      },
      {
        id: "kc-bridal-nostalgia",
        title: "Wrist-Length Bridal Revival",
        description:
          "Richer traditional jaali and floral palm work for newlyweds celebrating their first Karwa Chauth.",
        detailTag: "First Vrat",
      },
      {
        id: "kc-initials",
        title: "Discreet Initials & Borders",
        description:
          "Subtle spouse initials woven gracefully into wrist cuffs or inner palm borders on request.",
        detailTag: "Personal",
      },
      {
        id: "kc-minimal-back",
        title: "Elegant Back-Hand Bel",
        description:
          "Refined diagonal vine across the back of the hand pairing cleanly with glass bangles and rings.",
        detailTag: "Light & Airy",
      },
    ],
    galleryHeading: "Karwa Chauth Mehndi Study",
    galleryIntro:
      "Illustrative photographs showcasing rich maroon palm flowers and timeless festive warmth.",
    gallery: [
      {
        id: "kc-gal-1",
        title: "Deep Maroon Festive Palm",
        caption: "Crisp floral palm artistry complementing traditional crimson attire and bangles.",
        src: "/images/services/karwa-chauth/karwa-chauth-festive-mehndi.jpg",
        alt: "Illustrative close-up of dark maroon floral palm mehndi",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "kc-gal-2",
        title: "Full Festive Palm Pair",
        caption: "Balanced dual-palm blooms well suited for puja thali and moonrise photography.",
        src: "/images/services/festival/festival-floral-mehndi-palms.jpg",
        alt: "Illustrative photo of dual dark-stained floral mehndi palms",
        isIllustrative: true,
        creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
      },
      {
        id: "kc-gal-3",
        title: "Karwa Chauth Portfolio Slot",
        caption: "Reserved frame awaiting verified studio Karwa Chauth photography.",
        src: "/images/placeholders/festive-frame.svg",
        alt: "Original lotus geometric placeholder frame for Karwa Chauth mehndi",
        isIllustrative: false,
        isPlaceholderSlot: true,
        creditLabel: "Placeholder Frame",
      },
    ],
    benefitsHeading: "Why Book Dedicated Karwa Chauth Mehndi?",
    benefits: [
      {
        id: "kc-ben-1",
        title: "Honors First & Every Vrat",
        description:
          "Offers both fuller nostalgic coverage for newlyweds and clean airy mandalas for seasoned celebrations.",
        icon: "flower",
      },
      {
        id: "kc-ben-2",
        title: "Puja-Thali & Moonrise Ready",
        description:
          "Inner-palm and back-hand layouts are positioned to look composed while holding the ceremonial sieve and thali.",
        icon: "sparkles",
      },
      {
        id: "kc-ben-3",
        title: "Matches Festive Bangles",
        description:
          "Structured wrist cuffs frame red, maroon, and gold bangles seamlessly without visual clutter.",
        icon: "gem",
      },
      {
        id: "kc-ben-4",
        title: "Flexible Family Appointments",
        description:
          "Easy to enquire together with sisters-in-law, mothers, or neighborhood friends.",
        icon: "users",
      },
    ],
    occasionsHeading: "Celebration Moments",
    occasionsIntro:
      "Tailored to the treasured rhythms of Karwa Chauth across Varanasi households.",
    occasions: [
      {
        id: "kc-occ-1",
        title: "First Karwa Chauth",
        description: "Richer wrist-to-mid-forearm traditional patterns echoing wedding-day warmth.",
      },
      {
        id: "kc-occ-2",
        title: "Neighborhood & Family Groups",
        description: "Coordinated evening bookings for families gathering together for the vrat katha.",
      },
      {
        id: "kc-occ-3",
        title: "Minimalist Working-Day Styling",
        description: "Clean palm mandalas and light back-hand trails requiring minimal sitting time.",
      },
    ],
    faqs: [
      {
        id: "kc-faq-1",
        question: "How early should I enquire before Karwa Chauth?",
        answer:
          "Karwa Chauth is one of the busiest seasonal windows each year. Reaching out well ahead of the festival week helps confirm slot availability.",
      },
      {
        id: "kc-faq-2",
        question: "Can newlyweds request fuller bridal-style Karwa Chauth mehndi?",
        answer:
          "Yes—wrist-to-mid-forearm traditional patterns and subtle jaali coverage can be arranged for a first Karwa Chauth celebration.",
      },
      {
        id: "kc-faq-3",
        question: "Can I add a small moon motif or subtle initial?",
        answer:
          "Yes. Discreet crescent nods and initials can be woven neatly into the palm mandala or wrist cuff on request.",
      },
      {
        id: "kc-faq-4",
        question: "Are quick minimal designs available if I have limited time?",
        answer:
          "Yes. Centered palm tikkis and single diagonal back-hand vines offer a polished festive finish with compact coverage.",
      },
    ],
    relatedSlugs: [
      "festival-mehndi-varanasi",
      "bridal-mehndi-design-varanasi",
      "engagement-mehndi-varanasi",
      "marwadi-mehndi-design-varanasi",
    ],
    whatsappMessage:
      "Namaste, I would like to enquire about Karwa Chauth Mehndi designs and booking in Varanasi.",
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((service) => service.slug === slug);
}

export function getRelatedServices(service: ServicePageData): ServicePageData[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((entry): entry is ServicePageData => Boolean(entry));
}

export function createServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({ path: "/services" });
  }
  return createPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.path,
    ogImage: service.heroImage.src,
  });
}
