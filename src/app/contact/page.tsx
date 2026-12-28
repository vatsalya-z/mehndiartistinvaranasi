import {
  ArrowRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { TrackedPhoneLink } from "@/components/contact/TrackedPhoneLink";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  LotusDivider,
  MandalaMedallion,
  MiniLotusCrest,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { mediaAssets } from "@/config/media";
import { businessContact, siteConfig } from "@/config/site";
import { servicePages } from "@/data/services";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Book Mehndi Artist in Varanasi",
  description:
    "Planning a wedding, engagement or special celebration in Varanasi? Send a mehndi enquiry, explore bridal & group booking forms, or view verified contact channels.",
  path: "/contact",
  ogImage: mediaAssets.bridalMehndi.src,
});

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.brandName}`,
    url: `${siteConfig.url}/contact`,
    inLanguage: siteConfig.language,
  };

  const hasPhone =
    businessContact.phone.verified && Boolean(businessContact.phone.value);
  const hasWhatsApp =
    businessContact.whatsapp.verified && Boolean(businessContact.whatsapp.value);
  const hasEmail =
    businessContact.email.verified && Boolean(businessContact.email.value);
  const hasHours =
    businessContact.openingHours.verified &&
    Boolean(businessContact.openingHours.value?.length);
  const hasSocial =
    businessContact.socialProfiles.verified &&
    Boolean(businessContact.socialProfiles.value?.length);

  return (
    <>
      <PageViewTracker
        event="contact_page_view"
        params={{ page_path: "/contact" }}
      />

      <section
        aria-labelledby="contact-hero-heading"
        className="hero-ivory-glow relative isolate overflow-hidden border-b border-gold-500/30 py-10 sm:py-14 lg:py-16"
      >
        <CornerRibbonOrnament
          corner="top-left"
          className="absolute -left-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32"
        />
        <CornerRibbonOrnament
          corner="top-right"
          className="absolute -right-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32"
        />
        <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 hidden h-72 w-72 -translate-y-1/2 text-gold-500/20 lg:block" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
              <BreadcrumbNavigation
                items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
                className="mb-5 flex justify-center lg:justify-start"
              />
              <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600 lg:mx-0" />
              <h1
                id="contact-hero-heading"
                className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.06] text-maroon-800"
              >
                Let&apos;s Make Your Special Occasion Beautiful
              </h1>
              <LotusDivider className="mx-auto my-3.5 h-5 w-48 text-gold-500 lg:mx-0" />
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base lg:mx-0">
                Planning a wedding, engagement or special celebration? Get in
                touch to discuss your mehndi requirements.
              </p>

              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <WhatsAppBookingButton
                  serviceLabel="Contact Page Enquiry"
                  sourceLocation="contact_hero"
                  buttonText="Chat on WhatsApp"
                  message={buildContactWhatsAppMessage()}
                />
                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 transition-colors hover:bg-gold-100"
                >
                  <span>Bridal Booking Form</span>
                  <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="gold-bevel-frame mx-auto max-w-sm rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-[22px] bg-ivory-100">
                  <Image
                    src={mediaAssets.bridalMehndi.src}
                    alt={mediaAssets.bridalMehndi.alt}
                    fill
                    sizes="(max-width: 1024px) 0px, 380px"
                    className="object-cover"
                    style={{
                      objectPosition: mediaAssets.bridalMehndi.objectPosition,
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-950/92 via-maroon-950/55 to-transparent px-4 pb-3.5 pt-8">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ivory-50">
                      Illustrative Reference Image
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Dedicated Booking Flow Cards */}
      <section className="border-b border-gold-500/20 bg-ivory-100/55 py-10">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Link
              href="/book-bridal-mehndi"
              className="group flex items-start gap-4 rounded-2xl border border-gold-500/45 bg-ivory-50 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-maroon-700 hover:shadow-[var(--shadow-ivory-card-hover)]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-maroon-800 text-gold-300">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-xl font-bold text-maroon-800 group-hover:text-maroon-950">
                  Bridal Mehndi Booking Form
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-700 sm:text-sm">
                  5-step guided bridal enquiry with style selection, hand &amp;
                  feet coverage, optional family add-on, and private reference
                  image upload.
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-700">
                  Start Bridal Enquiry
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              href="/wedding-enquiry"
              className="group flex items-start gap-4 rounded-2xl border border-gold-500/45 bg-ivory-50 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-maroon-700 hover:shadow-[var(--shadow-ivory-card-hover)]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-maroon-800 text-gold-300">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-xl font-bold text-maroon-800 group-hover:text-maroon-950">
                  Wedding &amp; Group Mehndi Enquiry
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-700 sm:text-sm">
                  Tailored for wedding families, planners, guest sessions,
                  engagement functions, and festive group bookings in Varanasi.
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-700">
                  Request Group Availability
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-ivory-50 py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Verified Contact Details Column */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-gold-500/45 bg-ivory-100/75 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-xl font-bold text-maroon-800">
                      Verified Contact Policy
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                      We never invent phone numbers, email addresses, hours, or
                      social links. Verified contact channels activate
                      automatically once supplied by the business.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      Phone
                    </p>
                    {hasPhone && businessContact.phone.value ? (
                      <TrackedPhoneLink
                        phone={businessContact.phone.value}
                        className="mt-1 block font-serif text-lg font-semibold text-maroon-900 hover:text-gold-700"
                      />
                    ) : (
                      <p className="mt-1 font-serif text-lg font-semibold text-maroon-900">
                        Pending verified number
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs">
                  <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      WhatsApp Booking
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-maroon-900">
                      {hasWhatsApp
                        ? businessContact.whatsapp.value
                        : "Pending verified WhatsApp"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      Email
                    </p>
                    <p className="mt-1 break-words font-serif text-lg font-semibold text-maroon-900">
                      {hasEmail
                        ? businessContact.email.value
                        : "Pending verified email"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      Service Area
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-maroon-900">
                      {siteConfig.region.city}, {siteConfig.region.state}
                    </p>
                  </div>
                </div>

                {hasHours && businessContact.openingHours.value ? (
                  <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs sm:col-span-2 lg:col-span-1">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                        Business Hours
                      </p>
                      <ul className="mt-1 space-y-0.5 text-sm text-ink-900">
                        {businessContact.openingHours.value.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}

                {hasSocial && businessContact.socialProfiles.value ? (
                  <div className="flex items-start gap-3.5 rounded-2xl border border-gold-500/35 bg-ivory-50 p-5 shadow-xs sm:col-span-2 lg:col-span-1">
                    <Globe
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                        Social Profiles
                      </p>
                      <ul className="mt-1.5 flex flex-wrap gap-3 text-xs font-semibold text-maroon-800">
                        {businessContact.socialProfiles.value.map((url) => (
                          <li key={url}>
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline hover:text-gold-700"
                            >
                              {url}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Available Services */}
              <div className="rounded-2xl border border-gold-500/35 bg-ivory-100/50 p-5">
                <h3 className="font-serif text-lg font-bold text-maroon-800">
                  Available Mehndi Services
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {servicePages.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="rounded-full border border-gold-500/40 bg-ivory-50 px-3 py-1 text-xs font-medium text-maroon-900 transition-colors hover:border-maroon-700 hover:bg-gold-100"
                    >
                      {svc.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold uppercase tracking-[0.12em]">
                <Link
                  href="/areas-we-serve"
                  className="inline-flex items-center gap-1.5 text-maroon-800 hover:text-gold-700"
                >
                  Areas We Serve
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-1.5 text-maroon-800 hover:text-gold-700"
                >
                  Read FAQs
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Live Server-Backed Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactSchema} />
    </>
  );
}
