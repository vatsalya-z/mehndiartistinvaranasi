import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutRoyalHero } from "@/components/about/AboutRoyalHero";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { GalleryArchBackdrop } from "@/components/ornaments/GalleryArchBackdrop";
import {
  FiligreeCorner,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { mediaAssets } from "@/config/media";
import { siteConfig } from "@/config/site";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Mehndi Artist in Varanasi | Our Craft & Philosophy",
  description:
    "Discover the heritage artistry, architectural symmetry, consultation process, and bridal mehndi philosophy behind Mehndi Artist in Varanasi, Uttar Pradesh.",
  path: "/about",
  ogImage: mediaAssets.heroBridalVaranasi.src,
});

const CRAFT_PILLARS = [
  {
    num: "01",
    title: "Skin-Conscious Preparation",
    description:
      "Henna preferences, skin sensitivities, and care guidance are discussed transparently well before your ceremony date.",
  },
  {
    num: "02",
    title: "Architectural Symmetry",
    description:
      "Mirror-balanced palms, structured wrist bands, and clear spacing keep every motif crisp in daylight and bridal portraits.",
  },
  {
    num: "03",
    title: "Banarasi Ensemble Harmony",
    description:
      "Saree borders, lehenga zardozi, and heirloom jewellery inspire the rhythm of personalized bridal compositions.",
  },
  {
    num: "04",
    title: "Unhurried Event Pacing",
    description:
      "Seated scheduling adapts gracefully to home courtyards, heritage hotels, and multi-day wedding venues across Varanasi.",
  },
] as const;

const REPERTOIRE_ITEMS = [
  {
    tag: "Bridal Heritage",
    title: "Bridal & Rajasthani Jaali",
    description:
      "Layered architectural arches, lotus mandalas, and classic latticework spanning palms to forearms.",
    cta: "View Bridal",
    href: "/services/bridal-mehndi-design-varanasi",
  },
  {
    tag: "Heirloom Density",
    title: "Marwadi & Gujarati Symmetry",
    description:
      "Rich full-coverage paisleys, balanced palm geometry, and traditional storytelling borders.",
    cta: "Explore Styles",
    href: "/services/marwadi-mehndi-design-varanasi",
  },
  {
    tag: "Modern Grace",
    title: "Contemporary Arabic Bel",
    description:
      "Airy negative space and flowing botanical vines tailored for engagements, cocktails, and minimal brides.",
    cta: "View Arabic",
    href: "/services/arabic-mehndi-design-varanasi",
  },
  {
    tag: "Celebrations",
    title: "Wedding, Family & Festive",
    description:
      "Coordinated guest sessions for wedding families, Karwa Chauth, Teej, Diwali, and auspicious gatherings.",
    cta: "Group Enquiry",
    href: "/wedding-enquiry",
  },
] as const;

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Consultation & Direction",
    description:
      "Share your wedding date, Varanasi locality, preferred coverage, and any inspiration or outfit references.",
  },
  {
    step: "02",
    title: "Design Mapping",
    description:
      "Align on bridal style, hand & feet balance, family guest counts, and seated timing before confirming availability.",
  },
  {
    step: "03",
    title: "Ceremony Application",
    description:
      "Relaxed, composed application at your home or venue so your bridal preparation feels serene and joyful.",
  },
] as const;

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  const aboutSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.brandName}`,
    url: `${siteConfig.url}/about`,
    inLanguage: siteConfig.language,
    description:
      "Overview of artistry standards, design philosophy, and wedding consultation process for Mehndi Artist in Varanasi.",
  };

  return (
    <>
      {/* SECTION 1 — Royal Kashi Editorial Hero */}
      <AboutRoyalHero />

      {/* SECTION 2 — Editorial Manifesto Pull-Quote */}
      <section
        aria-label="Our atelier philosophy"
        className="border-b border-gold-500/22 bg-gradient-to-b from-[#fffdf9] to-ivory-50 py-14 sm:py-18 lg:py-20"
      >
        <Container size="narrow" className="text-center">
          <Reveal>
            <MiniLotusCrest className="mx-auto h-4 w-7 text-[#C49A55]" />
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
              Our Guiding Belief
            </p>
            <blockquote className="mt-4 font-serif text-[clamp(1.65rem,3.1vw,2.4rem)] font-medium italic leading-[1.32] text-[#5E1520]">
              &ldquo;Every bridal mehndi design should feel unhurried, personal,
              and worthy of the memories woven into your wedding day in
              Varanasi.&rdquo;
            </blockquote>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
              Our Atelier Philosophy &middot; Varanasi, Uttar Pradesh
            </p>
          </Reveal>
        </Container>
      </section>

      {/* SECTION 3 — The Anatomy of Our Craft (Diptych + 4 Numbered Pillars) */}
      <section
        aria-labelledby="craft-standards-heading"
        className="bg-ivory-50 py-14 sm:py-18 lg:py-22"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Layered Double-Arch Photographic Diptych */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative mx-auto h-[370px] max-w-[490px] sm:h-[460px] lg:mx-0">
                  <div className="absolute left-0 top-0 h-[78%] w-[64%] rounded-b-[18px] rounded-t-[180px] border-[1.5px] border-[#D9BF96] bg-[#FFFBF4] p-2 shadow-[0_22px_44px_-18px_rgba(63,11,23,0.26)]">
                    <div className="relative h-full w-full overflow-hidden rounded-b-[12px] rounded-t-[170px] bg-ivory-200">
                      <Image
                        src={mediaAssets.rajasthaniMehndi.src}
                        alt={mediaAssets.rajasthaniMehndi.alt}
                        fill
                        sizes="(max-width: 1024px) 60vw, 310px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-0 right-0 h-[62%] w-[56%] rounded-[18px] border-[1.5px] border-[#D9BF96] bg-[#FFFBF4] p-2 shadow-[0_24px_48px_-16px_rgba(63,11,23,0.34)]">
                    <div className="relative h-full w-full overflow-hidden rounded-[11px] bg-ivory-200">
                      <Image
                        src={mediaAssets.bridalMehndi.src}
                        alt={mediaAssets.bridalMehndi.alt}
                        fill
                        sizes="(max-width: 1024px) 52vw, 270px"
                        className="object-cover"
                        style={{
                          objectPosition: mediaAssets.bridalMehndi.objectPosition,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mx-auto mt-4 max-w-[490px] text-center text-[11px] tracking-[0.03em] text-ink-500 lg:mx-0 lg:text-left">
                  Illustrative licensed mehndi photography shown for design
                  preview.
                </p>
              </Reveal>
            </div>

            {/* 4 Vertical Editorial Craft Standards */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
                  The Anatomy of Our Craft
                </p>
                <h2
                  id="craft-standards-heading"
                  className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.06] text-[#5E1520]"
                >
                  Four Quiet Standards Behind Every Line
                </h2>
              </Reveal>

              <div className="mt-7 divide-y divide-gold-500/35 border-y border-gold-500/35">
                {CRAFT_PILLARS.map((item, idx) => (
                  <Reveal key={item.num} delay={idx * 0.05}>
                    <div className="grid grid-cols-[44px_1fr] gap-4 py-5 sm:grid-cols-[52px_1fr]">
                      <span className="font-serif text-3xl font-semibold leading-none text-[#C49A55] sm:text-[32px]">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="font-serif text-[22px] font-bold leading-snug text-[#3F0B17] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#58443C]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 4 — Deep Maroon Velvet Heritage Band */}
      <section
        aria-labelledby="repertoire-heading"
        className="bg-maroon-radial relative py-14 text-ivory-50 sm:py-18 lg:py-22"
      >
        <div
          aria-hidden="true"
          className="gold-hairline absolute inset-x-0 top-0 h-px"
        />
        <div
          aria-hidden="true"
          className="gold-hairline absolute inset-x-0 bottom-0 h-px"
        />

        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
              Signature Repertoire
            </p>
            <h2
              id="repertoire-heading"
              className="mt-2 font-serif text-[clamp(1.9rem,3.5vw,2.85rem)] font-bold text-ivory-50"
            >
              Traditions &amp; Styles We Honour
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPERTOIRE_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-gold-300/32 bg-maroon-950/45 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/75 hover:bg-maroon-950/65"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                    {item.tag}
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl font-bold leading-[1.15] text-ivory-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ivory-100/80">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-300">
                    {item.cta}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5 — Golden-Hour 3-Step Bridal Journey (Twin Fluted-Glass Arches) */}
      <section
        aria-labelledby="journey-heading"
        className="gallery-golden-hour-bg relative overflow-x-clip py-16 sm:py-20 lg:py-24"
      >
        <GalleryArchBackdrop />

        <Container className="relative z-10 lg:px-14">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
              How Bookings Flow
            </p>
            <h2
              id="journey-heading"
              className="mt-2 font-serif text-[clamp(1.9rem,3.5vw,2.85rem)] font-bold text-[#5E1520]"
            >
              From First Enquiry to Ceremony Day
            </h2>
            <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {JOURNEY_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <TiltCard3D maxTilt={4} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-2xl border border-[#DEC7A4] bg-[#FFFBF5]/94 p-7 shadow-[0_18px_38px_-18px_rgba(92,62,28,0.24)] backdrop-blur-xs">
                    <FiligreeCorner
                      position="top-right"
                      className="absolute right-3.5 top-3.5 h-5 w-5 text-gold-600/65"
                    />
                    <span className="font-serif text-[44px] font-semibold leading-none text-[#C49A55]">
                      {item.step}
                    </span>
                    <h3 className="mt-3.5 font-serif text-2xl font-bold text-[#3F0B17]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#58443C]">
                      {item.description}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 6 — Luxury Architectural Booking CTA Finale */}
      <section
        aria-labelledby="about-cta-heading"
        className="bg-ivory-50 py-14 sm:py-18 lg:py-22"
      >
        <Container size="narrow">
          <Reveal>
            <div className="rounded-[26px] border-[1.5px] border-[#D5B47C] bg-gradient-to-b from-[#FFFCF6] to-[#F6EAD8] px-6 py-12 text-center shadow-[0_26px_52px_-22px_rgba(63,11,23,0.24)] sm:px-12 sm:py-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
                Start a Conversation
              </p>
              <h2
                id="about-cta-heading"
                className="mt-2 font-serif text-[clamp(1.9rem,3.8vw,2.85rem)] font-bold leading-tight text-[#5E1520]"
              >
                Begin Your Bridal Mehndi Story
              </h2>
              <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#58443C] sm:text-base">
                Planning a wedding, engagement, or family celebration in
                Varanasi? Share your date and preferred style to request
                availability.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#6C1826] to-[#4E0E19] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(94,21,32,0.5)] ring-1 ring-[#C9A263]/80 ring-offset-2 ring-offset-[#F9EFE0] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  <span>Start Bridal Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/wedding-enquiry"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border-[1.25px] border-[#C69E60] bg-[#FFFBF4] px-6 py-2.5 text-sm font-semibold text-[#3A241C] transition-colors hover:bg-[#F3E5CE] sm:w-auto"
                >
                  Wedding &amp; Group Form
                </Link>

                <WhatsAppBookingButton
                  serviceLabel="About Page Consultation"
                  sourceLocation="about_page_cta"
                  buttonText="Chat on WhatsApp"
                  variant="ivory-gold"
                  message={buildContactWhatsAppMessage()}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={aboutSchema} />
    </>
  );
}
