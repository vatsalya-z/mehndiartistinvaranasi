import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  CornerRibbonOrnament,
  DiyaLampOrnament,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { locationsData } from "@/data/locations";
import { mediaAssets } from "@/config/media";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Areas We Serve in Varanasi | Home & Venue Mehndi",
  description:
    "View Varanasi localities covered for wedding, bridal, and festive mehndi enquiries—including Lanka, Assi, Bhelupur, Sigra, Mahmoorganj, Cantt, Durgakund, Sarnath, and Ramnagar.",
  path: "/areas-we-serve",
  ogImage: "/images/illustrative/varanasi-ghats.jpg",
});

const VISIT_CHECKLIST = [
  "Share exact venue name, landmark, or home locality when enquiring.",
  "Confirm approximate guest count for family or bridesmaid sessions.",
  "Arrange comfortable, well-lit seating so fine linework stays crisp.",
  "Mention early-morning timings, ghat lane access, or parking needs.",
];

export default function AreasWeServePage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Areas We Serve", path: "/areas-we-serve" },
  ]);

  return (
    <>
      <section
        aria-labelledby="areas-hero-heading"
        className="hero-ivory-glow relative isolate overflow-hidden border-b border-gold-500/30 py-12 sm:py-16 lg:py-20"
      >
        <CornerRibbonOrnament
          corner="top-left"
          className="absolute -left-2 -top-2 h-14 w-22 opacity-90 sm:h-22 sm:w-34"
        />
        <CornerRibbonOrnament
          corner="top-right"
          className="absolute -right-2 -top-2 h-14 w-22 opacity-90 sm:h-22 sm:w-34"
        />

        <Container className="relative z-10">
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "Areas We Serve" }]}
            className="mb-8"
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2">
                <MiniLotusCrest className="h-4 w-7 text-gold-600" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Varanasi &amp; Nearby Localities
                </span>
              </div>

              <h1
                id="areas-hero-heading"
                className="mt-4 font-serif text-[clamp(2.15rem,4.6vw,3.75rem)] font-bold leading-[1.06] text-maroon-800"
              >
                Serving Varanasi &amp; Nearby Areas
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base lg:text-[17px]">
                Planning a home wedding, courtyard mehndi afternoon, or banquet
                celebration in Varanasi? Explore the neighborhoods we consider
                for on-location enquiries. Exact artist availability and travel
                coordination are confirmed individually during booking.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <WhatsAppBookingButton
                  serviceLabel="Venue Availability Check"
                  message="Namaste, I would like to check mehndi artist availability for my venue locality in Varanasi."
                  buttonText="Check Locality Availability"
                />
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
                >
                  <span>Enquiry Form</span>
                  <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="gold-bevel-frame rounded-3xl p-[2.5px] shadow-[var(--shadow-maroon-panel)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[21.5px] bg-ivory-200">
                  <Image
                    src={mediaAssets.varanasiGhats.src}
                    alt={mediaAssets.varanasiGhats.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-[center_58%]"
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] text-ink-500">
                {mediaAssets.varanasiGhats.creditLabel}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Locality Directory */}
      <section className="bg-ivory-50 py-14 sm:py-18 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-maroon-800">
              Varanasi Neighborhood Directory
            </h2>
            <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />
            <p className="text-sm leading-relaxed text-ink-700">
              Availability is confirmed once your ceremony date, venue address,
              and service requirements are shared.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locationsData.map((location, idx) => (
              <Reveal key={location.slug} delay={(idx % 3) * 0.06}>
                <article
                  id={location.slug}
                  className="group scroll-mt-24 flex h-full flex-col justify-between rounded-2xl border border-gold-500/45 bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] p-6 shadow-[var(--shadow-ivory-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/80"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={location.path}
                        className="flex items-center gap-2 text-maroon-800 transition-colors hover:text-gold-700"
                      >
                        <MapPin className="h-5 w-5 shrink-0 text-gold-700" aria-hidden="true" />
                        <h3 className="font-serif text-2xl font-bold leading-tight">
                          {location.name}
                        </h3>
                      </Link>
                      <span className="shrink-0 rounded-full border border-gold-500/45 bg-ivory-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                        {location.tier === "primary" ? "Hub" : "Locality"}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-700">
                      {location.heroSubtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {location.landmarks.slice(0, 3).map((landmark) => (
                        <span
                          key={landmark}
                          className="rounded-full border border-maroon-800/15 bg-ivory-50 px-2.5 py-1 text-[11px] font-medium text-ink-900"
                        >
                          {landmark}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-gold-500/20 pt-3.5 text-xs">
                    <Link
                      href={location.path}
                      className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.12em] text-maroon-800 transition-colors hover:text-gold-700"
                    >
                      Explore Area
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?area=${encodeURIComponent(location.name)}`}
                      className="font-medium text-ink-600 underline-offset-4 transition-colors hover:text-maroon-800 hover:underline"
                    >
                      Enquire
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Home-visit prep checklist */}
      <section className="bg-maroon-radial relative overflow-hidden py-14 text-ivory-50 sm:py-18">
        <DiyaLampOrnament className="absolute bottom-2 right-6 hidden h-20 w-24 opacity-90 sm:block" />
        <Container size="narrow" className="relative z-10">
          <h2 className="text-center font-serif text-[clamp(1.75rem,3.2vw,2.45rem)] font-bold text-ivory-50">
            Planning an On-Location Venue Visit
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {VISIT_CHECKLIST.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-gold-300/30 bg-maroon-950/45 p-4 text-sm leading-relaxed text-ivory-100/90"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-300"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-300/60 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
            >
              View All Services
            </Link>
            <Link
              href="/blog/planning-family-and-guest-mehndi-varanasi-weddings"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-300/50 bg-white/10 px-6 py-2.5 text-sm font-semibold text-gold-300 hover:bg-white/15"
            >
              Venue Planning Guide
            </Link>
            <Link
              href="/faqs"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-300/50 bg-white/10 px-6 py-2.5 text-sm font-semibold text-gold-300 hover:bg-white/15"
            >
              Read Booking FAQs
            </Link>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
