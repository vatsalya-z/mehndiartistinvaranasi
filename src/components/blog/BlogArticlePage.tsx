import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  DiyaLampOrnament,
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { siteConfig } from "@/config/site";
import {
  formatBlogDate,
  getRelatedBlogPosts,
  type BlogPost,
} from "@/data/blog";
import { getLocationBySlug, type LocationPageData } from "@/data/locations";
import { getServiceBySlug, type ServicePageData } from "@/data/services";
import { buildContactWhatsAppMessage } from "@/lib/booking/whatsapp";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildCanonicalUrl } from "@/lib/seo/metadata";

interface BlogArticlePageProps {
  post: BlogPost;
}

export function BlogArticlePage({ post }: BlogArticlePageProps) {
  const relatedServices: ServicePageData[] = post.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServicePageData => Boolean(item));

  const relatedLocations: LocationPageData[] = post.relatedLocationSlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((item): item is LocationPageData => Boolean(item));

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: post.path },
  ]);

  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: buildCanonicalUrl(post.coverImage.src),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": buildCanonicalUrl(post.path),
    },
  };

  return (
    <>
      {/* 1. Deep Burgundy Editorial Article Header */}
      <section
        aria-labelledby="article-heading"
        className="bg-maroon-radial relative isolate overflow-hidden border-b-2 border-[#C99A45]/55 py-10 text-ivory-50 sm:py-14"
      >
        <Container size="narrow" className="relative z-10">
          <BreadcrumbNavigation
            tone="maroon"
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.category },
            ]}
            className="mb-6"
          />

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-ivory-100/85">
            <span className="rounded-full border border-[#E5C78E]/60 bg-white/10 px-3 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E5C78E]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#E5C78E]" aria-hidden="true" />
              {post.readTime}
            </span>
            <span>&middot;</span>
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt)}
            </time>
          </div>

          <h1
            id="article-heading"
            className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.3rem)] font-bold leading-[1.09] text-ivory-50"
          >
            {post.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-100/88 sm:text-base">
            {post.excerpt}
          </p>

          <p className="mt-4 text-xs font-medium tracking-wide text-[#E5C78E]/90">
            By {post.author}
          </p>
        </Container>
      </section>

      {/* 2. Cover Image, Key Takeaways & Article Body */}
      <article className="bg-ivory-50 py-10 sm:py-14">
        <Container size="narrow">
          <div className="gold-bevel-frame rounded-3xl p-[2.5px] shadow-[var(--shadow-maroon-panel)]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[21.5px] bg-ivory-200">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                style={{
                  objectPosition: post.coverImage.objectPosition ?? "center",
                }}
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-2.5 text-center text-[11px] text-ink-500">
            {post.coverImage.creditLabel}
          </p>

          {/* Key Takeaways Summary Box */}
          <div className="mt-8 rounded-2xl border-[1.5px] border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F7EBDD] p-6 shadow-[var(--shadow-ivory-card)] sm:p-7">
            <div className="inline-flex items-center gap-2">
              <MiniLotusCrest className="h-4 w-7 text-gold-600" />
              <h2 className="font-serif text-xl font-bold text-maroon-800 sm:text-2xl">
                At a Glance &mdash; Key Takeaways
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-800">
              {post.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B2812E]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Prose Sections */}
          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-[clamp(1.5rem,2.8vw,2rem)] font-bold leading-snug text-maroon-800">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-[1.75] text-ink-800 sm:text-base">
                  {section.paragraphs.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
                {section.checklist && section.checklist.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 rounded-2xl border border-[#DFC291]/80 bg-[#FFFDF9] p-5 text-sm leading-relaxed text-ink-800">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B2812E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {/* Related Services & Varanasi Areas */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-gold-500/30 pt-8 sm:grid-cols-2">
            {relatedServices.length > 0 ? (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  Related Mehndi Services
                </p>
                <div className="mt-3 space-y-2.5">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.path}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#DFC291] bg-[#FFFDF9] px-4 py-3 text-sm font-semibold text-maroon-800 transition-colors hover:border-[#C99A45] hover:bg-[#F7EBDD]"
                    >
                      <span>{service.shortName}</span>
                      <ArrowRight className="h-4 w-4 text-[#B2812E]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {relatedLocations.length > 0 ? (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                  Relevant Varanasi Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={loc.path}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DFC291] bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold text-maroon-900 transition-colors hover:border-[#650D22] hover:bg-[#650D22] hover:text-ivory-50"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#B2812E]" aria-hidden="true" />
                      <span>{loc.shortName}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-4">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-maroon-800 hover:text-[#9E7129]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to All Guides</span>
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          {/* Inline Burgundy Booking CTA */}
          <div className="bg-maroon-radial relative mt-12 overflow-hidden rounded-3xl border-2 border-[#C99A45]/70 px-6 py-9 text-center text-ivory-50 shadow-[var(--shadow-maroon-panel)] sm:px-9">
            <DiyaLampOrnament className="absolute bottom-2 right-4 hidden h-16 w-20 opacity-85 sm:block" />
            <div className="relative z-10">
              <h2 className="font-serif text-[clamp(1.55rem,3vw,2.15rem)] font-bold text-ivory-50">
                Ready to Discuss Your{" "}
                <span className="italic text-[#E5C78E]">Mehndi Date?</span>
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ivory-100/88">
                Share your wedding date, locality in Varanasi, and design ideas
                to check booking availability.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/book-bridal-mehndi"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5C78E]/75 bg-ivory-50 px-5 py-2 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
                >
                  <Calendar className="h-4 w-4 text-maroon-800" aria-hidden="true" />
                  <span>Book Bridal Mehndi</span>
                </Link>
                <WhatsAppBookingButton
                  serviceLabel="Blog Article Enquiry"
                  message={buildContactWhatsAppMessage()}
                  buttonText="Chat on WhatsApp"
                  sourceLocation={`blog_article_${post.slug}`}
                />
              </div>
            </div>
          </div>
        </Container>
      </article>

      {/* 3. More from The Mehndi Journal */}
      <section className="border-t border-gold-500/25 bg-[#F8EEDF] py-14 sm:py-16">
        <Container>
          <div className="text-center">
            <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
            <h2 className="mt-2 font-serif text-[clamp(1.65rem,3vw,2.3rem)] font-bold text-maroon-800">
              More from The Mehndi Journal
            </h2>
            <LotusDivider className="mx-auto my-3.5 h-4 w-44 text-gold-500" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.path}
                className="group overflow-hidden rounded-2xl border border-[#DFC291] bg-[#FFFDF9] shadow-[0_10px_24px_-16px_rgba(63,11,23,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#C99A45]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory-200">
                  <Image
                    src={rel.coverImage.src}
                    alt={rel.coverImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-700">
                    {rel.category} &middot; {rel.readTime}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-maroon-800 group-hover:text-[#9E7129]">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
    </>
  );
}
