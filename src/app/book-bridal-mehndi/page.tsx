import { ArrowRight, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BridalBookingForm } from "@/components/booking/BridalBookingForm";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  LotusDivider,
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { mediaAssets } from "@/config/media";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Book Bridal Mehndi in Varanasi | Enquiry Form",
  description:
    "Submit a detailed bridal mehndi booking enquiry for Varanasi. Choose your style, hand and feet coverage, wedding date, optional family mehndi, and reference image.",
  path: "/book-bridal-mehndi",
  ogImage: mediaAssets.bridalMehndi.src,
});

export default function BookBridalMehndiPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Book Bridal Mehndi", path: "/book-bridal-mehndi" },
  ]);

  return (
    <>
      <section
        aria-labelledby="bridal-booking-hero-heading"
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
        <MandalaMedallion className="pointer-events-none absolute -left-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 text-gold-500/20 lg:block" />

        <Container className="relative z-10 text-center">
          <BreadcrumbNavigation
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Book Bridal Mehndi" },
            ]}
            className="mb-5 flex justify-center"
          />
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <h1
            id="bridal-booking-hero-heading"
            className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.06] text-maroon-800"
          >
            Book Bridal Mehndi in Varanasi
          </h1>
          <LotusDivider className="mx-auto my-3.5 h-5 w-48 text-gold-500" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
            Share your wedding date, preferred bridal style, coverage, and
            inspiration image. Every submission is reviewed personally before
            confirming availability.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-50 py-10 sm:py-14 lg:py-18">
        <Container size="narrow">
          <BridalBookingForm />

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold-500/35 bg-ivory-100/65 p-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <Users
                className="hidden h-5 w-5 shrink-0 text-gold-700 sm:block"
                aria-hidden="true"
              />
              <p className="text-sm text-ink-800">
                Planning exclusively for wedding guests, family, or a festival
                group?
              </p>
            </div>
            <Link
              href="/wedding-enquiry"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-gold-500/65 bg-ivory-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-maroon-900 hover:bg-gold-100"
            >
              <span>Wedding &amp; Group Form</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
