import { ArrowRight, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { WeddingEnquiryForm } from "@/components/booking/WeddingEnquiryForm";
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
  title: "Wedding & Group Mehndi Enquiry in Varanasi",
  description:
    "Enquire for wedding family mehndi, wedding planner bookings, engagement functions, pre-wedding celebrations, and festival group sessions in Varanasi.",
  path: "/wedding-enquiry",
  ogImage: mediaAssets.weddingFamilyMehndi.src,
});

export default function WeddingEnquiryPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Wedding & Group Enquiry", path: "/wedding-enquiry" },
  ]);

  return (
    <>
      <section
        aria-labelledby="wedding-enquiry-hero-heading"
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
        <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 text-gold-500/20 lg:block" />

        <Container className="relative z-10 text-center">
          <BreadcrumbNavigation
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Wedding & Group Enquiry" },
            ]}
            className="mb-5 flex justify-center"
          />
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <h1
            id="wedding-enquiry-hero-heading"
            className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.06] text-maroon-800"
          >
            Wedding &amp; Group Mehndi Enquiry
          </h1>
          <LotusDivider className="mx-auto my-3.5 h-5 w-48 text-gold-500" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
            Coordinating mehndi for wedding families, guests, planners, or
            festive gatherings across Varanasi? Share your event date and
            estimated group size below.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-50 py-10 sm:py-14 lg:py-18">
        <Container size="narrow">
          <WeddingEnquiryForm />

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gold-500/35 bg-ivory-100/65 p-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <Sparkles
                className="hidden h-5 w-5 shrink-0 text-gold-700 sm:block"
                aria-hidden="true"
              />
              <p className="text-sm text-ink-800">
                Looking for our guided 5-step bridal mehndi enquiry instead?
              </p>
            </div>
            <Link
              href="/book-bridal-mehndi"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-gold-500/65 bg-ivory-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-maroon-900 hover:bg-gold-100"
            >
              <span>Bridal Booking Form</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
