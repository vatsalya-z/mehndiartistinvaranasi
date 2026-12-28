import { ArrowRight, Calendar } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BlogJournalClient } from "@/components/blog/BlogJournalClient";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  DiyaLampOrnament,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { mediaAssets } from "@/config/media";
import { blogPosts } from "@/data/blog";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import {
  buildBlogListJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Bridal Mehndi Blog & Varanasi Wedding Guides",
  description:
    "Explore practical bridal mehndi preparation checklists, natural aftercare tips, Rajasthani vs Arabic style guides, and Varanasi wedding planning articles.",
  path: "/blog",
  ogImage: mediaAssets.bridalMehndi.src,
});

export default function BlogIndexPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);
  const blogListSchema = buildBlogListJsonLd(blogPosts);

  return (
    <>
      {/* Editorial Warm Ivory Hero */}
      <section
        aria-labelledby="blog-hero-heading"
        className="hero-ivory-glow relative isolate overflow-hidden border-b border-gold-500/30 py-12 sm:py-16 lg:py-18"
      >
        <CornerRibbonOrnament
          corner="top-left"
          className="absolute -left-2 -top-2 h-14 w-22 opacity-85 sm:h-22 sm:w-32"
        />
        <CornerRibbonOrnament
          corner="top-right"
          className="absolute -right-2 -top-2 h-14 w-22 opacity-85 sm:h-22 sm:w-32"
        />

        <Container className="relative z-10 text-center">
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
            className="mb-6 justify-center"
          />

          <div className="mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <MiniLotusCrest className="h-4 w-7 text-gold-600" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                The Kashi Mehndi Journal
              </span>
            </div>

            <h1
              id="blog-hero-heading"
              className="mt-3 font-serif text-[clamp(2.2rem,4.8vw,3.75rem)] font-bold leading-[1.06] text-maroon-800"
            >
              Bridal Mehndi Guides &amp;{" "}
              <span className="italic font-semibold text-[#9E7129]">
                Traditions
              </span>
            </h1>

            <LotusDivider className="mx-auto my-4 h-4 w-48 text-gold-500" />

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
              Thoughtful preparation checklists, gentle henna aftercare, design
              comparisons, and celebration planning notes written for brides and
              families in Varanasi.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive Journal Search, Filter, Lead Card & 3-Column Grid */}
      <BlogJournalClient posts={blogPosts} />

      {/* Deep Burgundy Bottom CTA Banner */}
      <section className="bg-ivory-50 pb-16 pt-2 sm:pb-20">
        <Container>
          <div className="bg-maroon-radial relative overflow-hidden rounded-3xl border-2 border-[#C99A45]/70 px-6 py-10 text-center text-ivory-50 shadow-[var(--shadow-maroon-panel)] sm:px-10 sm:py-12">
            <DiyaLampOrnament className="absolute bottom-2 right-6 hidden h-20 w-24 opacity-90 sm:block" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <MiniLotusCrest className="mx-auto h-5 w-9 text-[#E5C78E]" />
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-tight text-ivory-50">
                Planning Your Varanasi{" "}
                <span className="italic text-[#E5C78E]">Mehndi Ceremony?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory-100/88 sm:text-[15.5px]">
                Share your wedding date, venue locality, and favourite designs
                from our journal to enquire about booking availability.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5C78E]/75 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
                >
                  <Calendar className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>Book Bridal Mehndi</span>
                </Link>

                <WhatsAppBookingButton
                  serviceLabel="Blog Enquiry"
                  message={buildContactWhatsAppMessage()}
                  buttonText="Chat on WhatsApp"
                  sourceLocation="blog_index_cta"
                />

                <Link
                  href="/gallery"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C78E] underline-offset-4 hover:underline"
                >
                  <span>Browse Gallery</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogListSchema} />
    </>
  );
}
