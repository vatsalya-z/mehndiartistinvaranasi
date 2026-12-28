import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { LocationFaqAccordion } from "@/components/locations/LocationFaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import {
  DiyaLampOrnament,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { mediaAssets } from "@/config/media";
import {
  getNearbyLocations,
  locationsData,
  type LocationPageData,
} from "@/data/locations";
import { getServiceBySlug, type ServicePageData } from "@/data/services";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import {
  buildBreadcrumbJsonLd,
  buildLocationServiceJsonLd,
} from "@/lib/seo/jsonld";

interface LocationDetailPageProps {
  location: LocationPageData;
}

export function LocationDetailPage({ location }: LocationDetailPageProps) {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Areas We Serve", path: "/areas-we-serve" },
    { name: location.name, path: location.path },
  ]);

  const locationServiceSchema = buildLocationServiceJsonLd({
    locationName: location.name,
    description: location.metaDescription,
    path: location.path,
  });

  const recommendedServices: ServicePageData[] = location.recommendedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServicePageData => Boolean(item));

  const nearbyLocations = getNearbyLocations(location.slug);
  const otherLocations = locationsData.filter(
    (loc) =>
      loc.slug !== location.slug &&
      !nearbyLocations.some((n) => n.slug === loc.slug)
  );

  const waMessage = buildContactWhatsAppMessage({ area: location.name });

  return (
    <>
      {/* 1. Deep Burgundy Split Editorial Hero */}
      <section
        aria-labelledby={`location-heading-${location.slug}`}
        className="bg-maroon-radial relative isolate overflow-hidden border-b-2 border-[#C99A45]/55 py-10 text-ivory-50 sm:py-14 lg:py-16"
      >
        <Container className="relative z-10">
          <BreadcrumbNavigation
            tone="maroon"
            items={[
              { label: "Home", href: "/" },
              { label: "Areas We Serve", href: "/areas-we-serve" },
              { label: location.name },
            ]}
            className="mb-6 sm:mb-8"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2">
                <MiniLotusCrest className="h-4 w-7 text-[#E5C78E]" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E5C78E] sm:text-[11px]">
                  {location.heroEyebrow}
                </span>
              </div>

              <h1
                id={`location-heading-${location.slug}`}
                className="mt-3 font-serif text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.06] text-ivory-50"
              >
                {location.h1Prefix}{" "}
                <span className="italic font-semibold text-[#E5C78E]">
                  {location.h1Highlight}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-100/88 sm:text-base">
                {location.heroSubtitle}
              </p>

              <p className="mt-3 text-xs text-[#E5C78E]/90">
                Exact artist availability and travel coordination are confirmed
                individually upon booking enquiry.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <WhatsAppBookingButton
                  serviceLabel={`${location.shortName} Venue Enquiry`}
                  message={waMessage}
                  buttonText="Check Availability"
                  sourceLocation={`location_hero_${location.slug}`}
                  variant="ivory-gold"
                />

                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5C78E]/70 bg-white/10 px-5 py-2.5 text-[13.5px] font-semibold text-ivory-50 backdrop-blur-xs transition-colors hover:bg-white/18"
                >
                  <Calendar className="h-4 w-4 text-[#E5C78E]" aria-hidden="true" />
                  <span>Book Bridal Mehndi</span>
                </Link>

                <Link
                  href={`/contact?area=${encodeURIComponent(location.name)}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C78E] underline-offset-4 hover:underline"
                >
                  <span>Venue Enquiry Form</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="gold-bevel-frame rounded-3xl p-[2.5px] shadow-[0_24px_48px_-16px_rgba(20,2,8,0.65)]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[21.5px] bg-[#2C050E]">
                  <Image
                    src={location.heroImage.src}
                    alt={location.heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    style={{
                      objectPosition:
                        location.heroImage.objectPosition ?? "center",
                    }}
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Subtle overlapping Varanasi Ghats heritage card */}
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#E5C78E]/55 bg-[#FFF9EF] p-2 shadow-[0_14px_28px_-12px_rgba(20,2,8,0.55)] sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 sm:max-w-[260px]">
                <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-ivory-200">
                  <Image
                    src={mediaAssets.varanasiGhats.src}
                    alt={mediaAssets.varanasiGhats.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 pr-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E7129]">
                    {location.district}, UP
                  </p>
                  <p className="truncate font-serif text-[15px] font-bold text-[#4A0D18]">
                    {location.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Neighborhood Overview & Area Planning Snapshot */}
      <section className="bg-ivory-50 py-14 sm:py-18 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2">
                <MiniLotusCrest className="h-4 w-7 text-gold-600" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  About {location.shortName} Service Visits
                </span>
              </div>
              <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight text-maroon-800">
                Mehndi Enquiries in {location.name}
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-700 sm:text-[15.5px]">
                {location.overviewParagraphs.map((para) => (
                  <p key={para.slice(0, 28)}>{para}</p>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  Key Landmarks Covered
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {location.landmarks.map((landmark) => (
                    <span
                      key={landmark}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC291] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-maroon-900 shadow-xs"
                    >
                      <MapPin
                        className="h-3.5 w-3.5 text-[#B2812E]"
                        aria-hidden="true"
                      />
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Area Planning Snapshot Card */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border-[1.5px] border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F7EBDD] p-6 shadow-[var(--shadow-ivory-card)] sm:p-7">
                <h3 className="font-serif text-2xl font-bold text-maroon-800">
                  Area Planning Snapshot
                </h3>
                <LotusDivider className="my-3.5 h-4 w-40 text-gold-500" />

                <dl className="space-y-4 text-sm">
                  <div className="border-b border-gold-500/20 pb-3">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                      Locality
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink-900">
                      {location.name} ({location.tier === "primary" ? "Primary City Hub" : "Local Service Area"})
                    </dd>
                  </div>

                  <div className="border-b border-gold-500/20 pb-3">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                      District &amp; State
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink-900">
                      {location.district}, {location.state}
                    </dd>
                  </div>

                  <div className="border-b border-gold-500/20 pb-3">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                      Typical Venue Settings
                    </dt>
                    <dd className="mt-1.5 space-y-1.5">
                      {location.celebrationSettings.map((setting) => (
                        <div
                          key={setting}
                          className="flex items-start gap-2 text-[13.5px] text-ink-800"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B2812E]"
                            aria-hidden="true"
                          />
                          <span>{setting}</span>
                        </div>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                      Booking Confirmation
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-relaxed text-ink-700">
                      On prior enquiry only. Artist availability and arrival
                      coordination are confirmed after reviewing your event date
                      and venue details.
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* 3. On-Location Visit & Venue Logistics (3-Column Cream Cards) */}
      <section className="border-y border-gold-500/25 bg-[#F8EEDF] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <h2 className="mt-2 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-maroon-800">
              On-Location Tips for {location.shortName} Venues
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              Simple preparation steps that keep bridal and family sessions calm
              and right on schedule.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {location.logisticsTips.map((tip, idx) => (
              <Reveal key={tip.title} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-[#DFC291] bg-[#FFFDF9] p-6 shadow-[0_10px_24px_-16px_rgba(63,11,23,0.18)]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFB565] bg-[#650D22] font-serif text-sm font-bold text-[#F5D692]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-maroon-800">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {tip.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Popular Mehndi Services in {shortName} */}
      <section className="bg-ivory-50 py-14 sm:py-18">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-600" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  Recommended Styles
                </span>
              </div>
              <h2 className="mt-2 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-maroon-800">
                Popular Mehndi Services in {location.shortName}
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-maroon-800 hover:text-gold-700"
            >
              <span>View All 10 Mehndi Styles</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {recommendedServices.map((service) => (
              <Link
                key={service.slug}
                href={service.path}
                className="group overflow-hidden rounded-2xl border border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F7EBDD] shadow-[0_10px_24px_-16px_rgba(63,11,23,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A45]"
              >
                <div className="relative aspect-[4/3.1] overflow-hidden bg-ivory-200">
                  <Image
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={{
                      objectPosition:
                        service.heroImage.objectPosition ?? "center",
                    }}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="font-serif text-[16px] font-bold leading-snug text-maroon-800 sm:text-lg">
                    {service.shortName}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 group-hover:text-maroon-800">
                    Explore style
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Explore Nearby & All Varanasi Locations */}
      <section className="border-t border-gold-500/25 bg-[#F8EEDF] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <h2 className="mt-2 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-maroon-800">
              Nearby Varanasi Localities
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              Explore neighboring areas we serve across Varanasi and browse all
              10 dedicated location pages.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nearbyLocations.map((nearby) => (
              <Link
                key={nearby.slug}
                href={nearby.path}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#DFC291] bg-[#FFFDF9] p-5 shadow-[0_8px_20px_-14px_rgba(63,11,23,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#C99A45]"
              >
                <div>
                  <div className="flex items-center gap-2 text-maroon-800">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#B2812E]"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-xl font-bold leading-snug">
                      {nearby.name}
                    </h3>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-700">
                    {nearby.landmarks.slice(0, 2).join(" · ")}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-gold-700 group-hover:text-maroon-800">
                  View Area Page
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {otherLocations.length > 0 ? (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                More Areas:
              </span>
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  href={other.path}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-[#DFC291] bg-[#FFFDF9] px-3.5 py-1 text-xs font-medium text-maroon-900 transition-colors hover:border-[#C99A45] hover:bg-[#650D22] hover:text-ivory-50"
                >
                  {other.shortName}
                </Link>
              ))}
              <Link
                href="/areas-we-serve"
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#C99A45]/75 bg-[#F5E9D7] px-3.5 py-1 text-xs font-semibold text-maroon-900 hover:bg-[#650D22] hover:text-ivory-50"
              >
                All 10 Areas
              </Link>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 6. Locality FAQs */}
      <section className="bg-ivory-50 py-14 sm:py-18">
        <Container size="narrow">
          <div className="text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <h2 className="mt-2 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-maroon-800">
              {location.shortName} Booking FAQs
            </h2>
            <LotusDivider className="mx-auto my-4 h-4 w-44 text-gold-500" />
          </div>

          <LocationFaqAccordion items={location.faqs} idPrefix={location.slug} />
        </Container>
      </section>

      {/* 7. Deep Burgundy Booking CTA Plaque */}
      <section className="bg-ivory-50 pb-16 pt-2 sm:pb-20">
        <Container>
          <div className="bg-maroon-radial relative overflow-hidden rounded-3xl border-2 border-[#C99A45]/70 px-6 py-10 text-center text-ivory-50 shadow-[var(--shadow-maroon-panel)] sm:px-10 sm:py-12">
            <DiyaLampOrnament className="absolute bottom-2 right-6 hidden h-20 w-24 opacity-90 sm:block" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <MiniLotusCrest className="mx-auto h-5 w-9 text-[#E5C78E]" />
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight text-ivory-50">
                Let&apos;s Plan Your Mehndi in{" "}
                <span className="italic text-[#E5C78E]">
                  {location.shortName}
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory-100/88 sm:text-[15.5px]">
                Share your wedding date, venue address in {location.name}, and
                preferred design style to enquire about booking availability.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5C78E]/75 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 transition-colors hover:bg-gold-100"
                >
                  <Calendar className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>Book Bridal Mehndi</span>
                </Link>

                <Link
                  href="/wedding-enquiry"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5C78E]/65 bg-white/10 px-6 py-2.5 text-sm font-semibold text-ivory-50 transition-colors hover:bg-white/18"
                >
                  <Users className="h-4 w-4 text-[#E5C78E]" aria-hidden="true" />
                  <span>Wedding &amp; Group Enquiry</span>
                </Link>

                <WhatsAppBookingButton
                  serviceLabel={`${location.shortName} Booking Enquiry`}
                  message={waMessage}
                  buttonText="Chat on WhatsApp"
                  sourceLocation={`location_cta_${location.slug}`}
                  variant="maroon-gold"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={locationServiceSchema} />
    </>
  );
}
