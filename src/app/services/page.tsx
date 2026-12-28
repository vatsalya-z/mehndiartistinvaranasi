import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicesExplorer3D } from "@/components/services/ServicesExplorer3D";
import { ServicesHero3D } from "@/components/services/ServicesHero3D";
import {
  classifyServiceGroup,
  type ServiceCatalogItem,
} from "@/components/services/servicesCatalogTypes";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { servicePages } from "@/data/services";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildCanonicalUrl, createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "All Mehndi Services in Varanasi | Bridal & Festive Styles",
  description:
    "Explore all 10 mehndi artistry services in Varanasi including bridal, wedding family, engagement, festival, Arabic, Rajasthani, Gujarati, Marwadi, sparkle, and Karwa Chauth designs.",
  path: "/services",
});

const HERO_STAGE_SLUGS = [
  "bridal-mehndi-design-varanasi",
  "arabic-mehndi-design-varanasi",
  "rajasthani-mehndi-design-varanasi",
  "engagement-mehndi-varanasi",
] as const;

const OCCASION_MATCHES = [
  {
    roman: "I",
    title: "For the Bride",
    description:
      "Heirloom full-hand, forearm, and optional foot compositions tailored around bridal jewellery, embroidery, and wedding-day rituals.",
    tags: ["Bridal Mehndi", "Rajasthani", "Marwadi"],
    ctaLabel: "Start Bridal Booking",
    href: "/book-bridal-mehndi",
  },
  {
    roman: "II",
    title: "For Families & Guests",
    description:
      "Time-conscious, graceful patterns for mothers, sisters, bridesmaids, wedding planners, and multi-day celebrations across Varanasi.",
    tags: ["Wedding & Family", "Engagement", "Gujarati"],
    ctaLabel: "Wedding & Group Enquiry",
    href: "/wedding-enquiry",
  },
  {
    roman: "III",
    title: "For Festivals & Evenings",
    description:
      "Expressive floral bels, auspicious palm mandalas, and subtle shimmer accents suited for Karwa Chauth, Teej, Diwali, and sangeet nights.",
    tags: ["Arabic", "Karwa Chauth", "Festival", "Sparkle"],
    ctaLabel: "Plan Your Occasion",
    href: "/contact",
  },
] as const;

export default function ServicesDirectoryPage() {
  const catalogItems: ServiceCatalogItem[] = servicePages.map((service, idx) => ({
    indexLabel: String(idx + 1).padStart(2, "0"),
    slug: service.slug,
    path: service.path,
    name: service.name,
    shortName: service.shortName,
    categoryLabel: service.categoryLabel,
    heroSubtitle: service.heroSubtitle,
    heroImage: {
      src: service.heroImage.src,
      alt: service.heroImage.alt,
      objectPosition: service.heroImage.objectPosition,
    },
    variationTitles: service.variations.slice(0, 3).map((v) => v.title),
    group: classifyServiceGroup(service.slug),
  }));

  const featuredHeroServices = HERO_STAGE_SLUGS.map((slug) =>
    catalogItems.find((item) => item.slug === slug)
  ).filter((item): item is ServiceCatalogItem => Boolean(item));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  const itemListSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mehndi Services in Varanasi",
    itemListElement: catalogItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: buildCanonicalUrl(item.path),
    })),
  };

  return (
    <>
      {/* 1. Interactive 3D Spatial Hero */}
      <ServicesHero3D featuredServices={featuredHeroServices} />

      {/* 2. Interactive 3D Filterable Catalogue (All 10 Services SSR-Rendered) */}
      <ServicesExplorer3D services={catalogItems} />

      {/* 3. Deep Maroon Velvet Occasion & Ceremony Matcher */}
      <section
        aria-labelledby="occasion-matcher-heading"
        className="bg-maroon-radial relative isolate overflow-hidden border-y border-gold-300/45 py-16 text-ivory-50 sm:py-20 lg:py-24"
      >
        <Container className="relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <MiniLotusCrest className="mx-auto h-5 w-9 text-gold-300" />
            <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
              Occasion Guide
            </p>
            <h2
              id="occasion-matcher-heading"
              className="mt-1.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] text-ivory-50"
            >
              Which Style Suits{" "}
              <em className="font-medium italic text-gold-300">Your Ceremony?</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-50/78 sm:text-[15px]">
              Match your celebration format with the right artistry style and enquiry
              workflow.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-12 lg:gap-7">
            {OCCASION_MATCHES.map((item, idx) => (
              <Reveal key={item.roman} delay={idx * 0.07} className="h-full">
                <TiltCard3D maxTilt={4} className="h-full">
                  <article className="flex h-full flex-col rounded-[22px] border border-gold-300/38 bg-gradient-to-br from-ivory-50/[0.08] to-maroon-950/35 p-7 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,242,212,0.16)] sm:p-8">
                    <p
                      aria-hidden="true"
                      className="font-serif text-[38px] font-medium leading-none text-gold-300/80"
                    >
                      {item.roman}
                    </p>
                    <h3 className="mt-3 font-serif text-[28px] font-bold leading-tight text-ivory-50 sm:text-[30px]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-ivory-50/80">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-gold-300/35 bg-gold-300/14 px-2.5 py-0.5 text-[10.5px] font-medium text-gold-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-300 transition-colors hover:text-gold-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3B. Answer-First Mehndi Style Comparison Table (AEO) */}
      <section
        aria-labelledby="style-comparison-heading"
        className="border-t border-gold-500/25 bg-[#FBF2E4] py-14 sm:py-16"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
              Quick Style Guide
            </p>
            <h2
              id="style-comparison-heading"
              className="mt-2 font-serif text-[clamp(1.75rem,3.2vw,2.45rem)] font-bold text-maroon-900"
            >
              Which Mehndi Style Fits Your Celebration Best?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
              Compare coverage, signature motifs, and typical occasions across
              our core mehndi categories in Varanasi before sending an enquiry.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border-[1.5px] border-[#DFC291] bg-[#FFFDF9] shadow-[0_14px_30px_-18px_rgba(63,11,23,0.18)]">
            <table className="w-full min-w-[660px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DFC291] bg-[#F6E8D2] text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-900">
                  <th scope="col" className="px-5 py-3.5">Style</th>
                  <th scope="col" className="px-5 py-3.5">Coverage</th>
                  <th scope="col" className="px-5 py-3.5">Signature Motifs</th>
                  <th scope="col" className="px-5 py-3.5">Best Suited For</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFC291]/55 text-ink-800">
                {[
                  {
                    style: "Bridal Mehndi",
                    href: "/services/bridal-mehndi-design-varanasi",
                    coverage: "Full hand, forearm & optional feet",
                    motifs: "Lotus mandalas, jaali, personalized motifs",
                    occasions: "Wedding day, main bridal sitting",
                  },
                  {
                    style: "Rajasthani Mehndi",
                    href: "/services/rajasthani-mehndi-design-varanasi",
                    coverage: "Detailed elbow-length symmetry",
                    motifs: "Jaali grids, peacocks, heritage borders",
                    occasions: "Traditional red/maroon bridal lehengas",
                  },
                  {
                    style: "Marwadi Mehndi",
                    href: "/services/marwadi-mehndi-design-varanasi",
                    coverage: "Dense full-hand coverage",
                    motifs: "Layered classic patterns, minimal gaps",
                    occasions: "Royal weddings & ceremonial rituals",
                  },
                  {
                    style: "Gujarati Mehndi",
                    href: "/services/gujarati-mehndi-design-varanasi",
                    coverage: "Balanced palm & forearm framing",
                    motifs: "Paisley clusters, floral symmetry",
                    occasions: "Bridal, garba & family celebrations",
                  },
                  {
                    style: "Arabic Mehndi",
                    href: "/services/arabic-mehndi-design-varanasi",
                    coverage: "Airy diagonal trails & open space",
                    motifs: "Bold florals, leafy bel vines",
                    occasions: "Engagements, sangeet, bridesmaids",
                  },
                  {
                    style: "Engagement Mehndi",
                    href: "/services/engagement-mehndi-varanasi",
                    coverage: "Refined wrist cuffs & ring framing",
                    motifs: "Delicate vines, petite mandalas",
                    occasions: "Ring ceremony & pre-wedding shoots",
                  },
                  {
                    style: "Karwa Chauth Mehndi",
                    href: "/services/karwa-chauth-mehndi-varanasi",
                    coverage: "Palm mandala to half-forearm",
                    motifs: "Crescent moon, lotus, bangle cuffs",
                    occasions: "Karwa Chauth, Teej & vrat rituals",
                  },
                  {
                    style: "Wedding & Family",
                    href: "/services/wedding-mehndi-varanasi",
                    coverage: "Custom guest & family tiers",
                    motifs: "Floral trails, quick palm medallions",
                    occasions: "Parents, relatives & wedding guests",
                  },
                ].map((row) => (
                  <tr
                    key={row.style}
                    className="transition-colors hover:bg-[#FBF3E6]"
                  >
                    <th scope="row" className="px-5 py-3.5 font-serif text-[16px] font-bold text-maroon-900">
                      {row.style}
                    </th>
                    <td className="px-5 py-3.5 text-ink-700">{row.coverage}</td>
                    <td className="px-5 py-3.5 text-ink-700">{row.motifs}</td>
                    <td className="px-5 py-3.5 text-ink-700">{row.occasions}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={row.href}
                        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold uppercase tracking-[0.11em] text-maroon-800 hover:text-gold-700"
                      >
                        View
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-[11.5px] text-ink-500">
            Pricing, exact session timing, and availability are confirmed
            individually after reviewing your event date and venue details.
          </p>
        </Container>
      </section>

      {/* 4. Sunlit Architectural Consultation Finale */}
      <section
        aria-labelledby="consultation-finale-heading"
        className="gallery-golden-hour-bg relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
      >
        {/* Symmetrical light fluted-glass architectural edge accents (md+) */}
        <div
          aria-hidden="true"
          className="fluted-glass-panel pointer-events-none absolute -left-6 bottom-10 top-10 hidden w-[96px] rounded-t-[56px] border border-gold-500/42 opacity-65 md:block lg:w-[112px]"
        />
        <div
          aria-hidden="true"
          className="fluted-glass-panel pointer-events-none absolute -right-6 bottom-10 top-10 hidden w-[96px] rounded-t-[56px] border border-gold-500/42 opacity-65 md:block lg:w-[112px]"
        />

        <Container className="relative z-10">
          <Reveal>
            <div className="relative mx-auto max-w-[820px] rounded-[28px] border border-gold-500/52 bg-ivory-50/86 px-6 py-11 text-center shadow-[0_32px_72px_-20px_rgba(63,11,23,0.14),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-md sm:px-12 sm:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-gold-500/26"
              />
              <div className="relative z-10">
                <MiniLotusCrest className="mx-auto h-5 w-9 text-gold-600" />
                <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-700">
                  Personalized Consultation · Varanasi
                </p>
                <h2
                  id="consultation-finale-heading"
                  className="mx-auto mt-3 max-w-xl font-serif text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.08] text-maroon-900"
                >
                  Not Sure Which Pattern Matches Your Lehenga or Ritual?
                </h2>
                <p className="mx-auto mt-3.5 max-w-[560px] text-sm leading-[1.7] text-ink-700 sm:text-[15px]">
                  Share your outfit colours, ceremony date, and inspiration references for
                  personalized guidance before you book your session in Varanasi.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    href="/book-bridal-mehndi"
                    className="gold-bevel-frame inline-flex rounded-full p-[1.5px] shadow-[0_12px_28px_-10px_rgba(63,11,23,0.36)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                  >
                    <span className="maroon-pill-gradient inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-ivory-50">
                      Book Bridal Mehndi
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/wedding-enquiry"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold-500/65 bg-ivory-50/90 px-6 py-2.5 text-[13px] font-semibold text-maroon-900 shadow-[0_8px_20px_-10px_rgba(101,20,33,0.14)] transition-colors hover:bg-gold-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                  >
                    Group Enquiry
                  </Link>
                  <WhatsAppBookingButton
                    serviceLabel="Mehndi Services"
                    message="Namaste, I would like guidance choosing the right mehndi style for my upcoming occasion in Varanasi."
                    buttonText="Chat on WhatsApp"
                    sourceLocation="services_hub_finale"
                    variant="ivory-gold"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={itemListSchema} />
    </>
  );
}
