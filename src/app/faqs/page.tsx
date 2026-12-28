import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqDirectory } from "@/components/faqs/FaqDirectory";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Mehndi Booking & Care FAQs | Varanasi Bridal Guide",
  description:
    "Clear answers about booking mehndi in Varanasi, comparing bridal, Arabic, Rajasthani, and Marwadi styles, preparation tips, and home-visit coordination.",
  path: "/faqs",
});

export default function FaqsPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
  ]);

  return (
    <>
      <section
        aria-labelledby="faqs-hero-heading"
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

        <Container className="relative z-10 text-center">
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
            className="mb-5 flex justify-center"
          />
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <h1
            id="faqs-hero-heading"
            className="mt-2.5 font-serif text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.06] text-maroon-800"
          >
            Frequently Asked Questions
          </h1>
          <LotusDivider className="mx-auto my-3.5 h-5 w-48 text-gold-500" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
            Direct, practical answers for planning bridal, family, engagement,
            and festive mehndi sessions across Varanasi.
          </p>
        </Container>
      </section>

      <section className="bg-ivory-50 py-12 sm:py-16 lg:py-20">
        <Container size="narrow">
          <FaqDirectory />

          <div className="mt-12 rounded-2xl border border-gold-500/45 bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] px-6 py-9 text-center shadow-[var(--shadow-ivory-card)] sm:px-10">
            <h2 className="font-serif text-2xl font-bold text-maroon-800 sm:text-3xl">
              Still Have a Question?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-700">
              Send your date, Varanasi locality, or design question directly for
              tailored guidance.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppBookingButton
                serviceLabel="General FAQ Enquiry"
                message="Namaste, I have a question about mehndi booking and design styles in Varanasi."
                buttonText="Ask on WhatsApp"
              />
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-500/65 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
              >
                <span>Open Contact Page</span>
                <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
