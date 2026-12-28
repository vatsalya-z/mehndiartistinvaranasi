"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  Flower2,
  Gem,
  Heart,
  Layers,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { BridalVisualStudyCarousel } from "@/components/services/bridal/BridalVisualStudyCarousel";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import { galleryItems, getGalleryCategoryForService } from "@/data/gallery";
import type { ServiceBenefit, ServicePageData } from "@/data/services";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface BridalLowerEditorialSectionsProps {
  service: ServicePageData;
  related: ServicePageData[];
}

const BENEFIT_ICON_MAP: Record<ServiceBenefit["icon"], LucideIcon> = {
  sparkles: Sparkles,
  flower: Flower2,
  compass: Compass,
  layers: Layers,
  shield: ShieldCheck,
  users: Users,
  gem: Gem,
  clock: Clock,
};

const BRIDAL_WHY_CHOOSE_ITEMS = [
  {
    title: "Tailored to Your Style",
    description:
      "Designs customized to match outfit, theme and personal preference.",
    icon: Gem,
  },
  {
    title: "Relaxed & Planned Process",
    description:
      "A comfortable experience with proper discussion and planning.",
    icon: Clock,
  },
  {
    title: "Quality & Attention to Detail",
    description:
      "Intricate, neat and long-lasting mehndi with a focus on fine artistry.",
    icon: ShieldCheck,
  },
  {
    title: "Caring & Professional Service",
    description:
      "A warm, client-focused approach to make bridal mehndi experience special.",
    icon: Heart,
  },
] as const;

const BRIDAL_MOMENT_CARDS = [
  {
    id: "bm-1",
    title: "Mehndi Ceremony",
    description: "Dedicated bridal sitting ahead of wedding rituals.",
    imageSrc: "/images/gallery/festival/festival-deep-maroon-floral-palms.webp",
    imageAlt: "Deep maroon floral mehndi palms for the bridal mehndi ceremony",
    icon: Flower2,
  },
  {
    id: "bm-2",
    title: "Engagement",
    description: "Elegant patterns paired with ring ceremony attire.",
    imageSrc: "/images/gallery/engagement/engagement-ring-clasped-mehndi-hands.webp",
    imageAlt: "Clasped engagement hands displaying delicate finger mehndi and ring",
    icon: Gem,
  },
  {
    id: "bm-3",
    title: "Pre-Wedding Events",
    description: "Harmonized designs for haldi, sangeet and family events.",
    imageSrc: "/images/gallery/traditional/occasion-rose-pearl-silk-mehndi.webp",
    imageAlt: "Bridal mehndi hands styled beside rose and pearl garland",
    icon: Sparkles,
  },
  {
    id: "bm-4",
    title: "Wedding Day",
    description: "Balanced full-hand framing for vows and portraits.",
    imageSrc: "/images/gallery/bridal/bridal-crimson-lehenga-mehndi-hands.webp",
    imageAlt: "Crimson bridal lehenga and gold haath phool mehndi composition",
    icon: Calendar,
  },
] as const;

const OCCASION_ICONS: LucideIcon[] = [Flower2, Gem, Sparkles, Calendar];

const GROUP_ENQUIRY_SLUGS = new Set([
  "wedding-mehndi-varanasi",
  "festival-mehndi-varanasi",
  "karwa-chauth-mehndi-varanasi",
]);

function buildOccasionCards(service: ServicePageData) {
  if (service.slug === "bridal-mehndi-design-varanasi") {
    return BRIDAL_MOMENT_CARDS.map((card) => ({ ...card }));
  }

  const category = getGalleryCategoryForService(service.slug);
  const pool: Array<{ src: string; alt: string; objectPosition?: string }> = [];
  const seen = new Set<string>();
  const addUnique = (entry: { src: string; alt: string; objectPosition?: string }) => {
    if (!entry.src || seen.has(entry.src)) return;
    seen.add(entry.src);
    pool.push(entry);
  };

  for (const g of service.gallery) {
    if (!g.isPlaceholderSlot) {
      addUnique({ src: g.src, alt: g.alt, objectPosition: g.objectPosition });
    }
  }
  for (const gi of galleryItems.filter((i) => i.category === category)) {
    addUnique({ src: gi.image, alt: gi.alt, objectPosition: gi.objectPosition });
  }
  for (const gi of galleryItems) {
    addUnique({ src: gi.image, alt: gi.alt, objectPosition: gi.objectPosition });
  }

  return service.occasions.map((occ, idx) => {
    const media = pool[idx % pool.length] ?? pool[0];
    return {
      id: occ.id,
      title: occ.title,
      description: occ.description,
      imageSrc: media.src,
      imageAlt: `${occ.title} — ${media.alt}`,
      objectPosition: media.objectPosition,
      icon: OCCASION_ICONS[idx % OCCASION_ICONS.length],
    };
  });
}

function SculptedLotusSideSvg({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 88"
      fill="none"
      className={
        side === "left"
          ? "h-16 w-16 -rotate-12 sm:h-20 sm:w-20"
          : "h-16 w-16 rotate-12 -scale-x-100 sm:h-20 sm:w-20"
      }
    >
      <defs>
        <linearGradient id={`lotus-pink-${side}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E6698A" />
          <stop offset="55%" stopColor="#F5B8C6" />
          <stop offset="100%" stopColor="#FFF0F2" />
        </linearGradient>
      </defs>
      <path d="M44 68 C22 62, 10 42, 16 26 C30 32, 42 48, 44 68 Z" fill={`url(#lotus-pink-${side})`} opacity="0.72" />
      <path d="M44 68 C66 62, 78 42, 72 26 C58 32, 46 48, 44 68 Z" fill={`url(#lotus-pink-${side})`} opacity="0.72" />
      <path d="M44 66 C26 52, 22 28, 32 14 C40 24, 44 44, 44 66 Z" fill={`url(#lotus-pink-${side})`} opacity="0.9" />
      <path d="M44 66 C62 52, 66 28, 56 14 C48 24, 44 44, 44 66 Z" fill={`url(#lotus-pink-${side})`} opacity="0.9" />
      <path d="M44 66 C34 46, 34 24, 44 8 C54 24, 54 46, 44 66 Z" fill="#FFE6EC" stroke="#D9A255" strokeWidth="0.9" />
      <path d="M26 70 Q44 62 62 70" stroke="#E8C073" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="44" cy="54" r="3" fill="#E8C073" />
    </svg>
  );
}

/**
 * Symmetrical 3-lobe scalloped Mughal arch top/bottom edge for the mobile deep burgundy
 * "Why Choose" panel matching the approved reference (`media_1798447170148_790bf199.jpg`).
 */
function MughalScallopDividerSvg({
  fill,
  flip = false,
}: {
  fill: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 430 32"
      preserveAspectRatio="none"
      className={cn("block h-7 w-full lg:hidden", flip && "rotate-180")}
    >
      <path
        d="M0 32 L0 18 Q48 2 96 18 Q160 2 215 10 Q270 2 334 18 Q382 2 430 18 L430 32 Z"
        fill={fill}
      />
      <path
        d="M0 18 Q48 2 96 18 Q160 2 215 10 Q270 2 334 18 Q382 2 430 18"
        fill="none"
        stroke="#DFB565"
        strokeWidth="2.2"
      />
    </svg>
  );
}

/**
 * Unified lower paired editorial sections for ALL 10 mehndi service pages:
 * Band A: Visual Study Carousel + Why Choose (deep burgundy Mughal scalloped panel on mobile)
 * Band B: Occasions/Wedding Settings + Sculpted Deep Burgundy Booking CTA Plaque with lotuses
 * Band C: Related Mehndi Services (4-col visible row on mobile & desktop!) + FAQs Accordion
 */
export function BridalLowerEditorialSections({
  service,
  related,
}: BridalLowerEditorialSectionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const isBridal = service.slug === "bridal-mehndi-design-varanasi";
  const benefitItems = isBridal
    ? BRIDAL_WHY_CHOOSE_ITEMS
    : service.benefits.map((b) => ({
        title: b.title,
        description: b.description,
        icon: BENEFIT_ICON_MAP[b.icon] ?? Sparkles,
      }));

  const occasionCards = buildOccasionCards(service);
  const bookingHref = GROUP_ENQUIRY_SLUGS.has(service.slug)
    ? "/wedding-enquiry"
    : "/book-bridal-mehndi";
  const bookingButtonLabel = `Book Your ${service.name}`;

  return (
    <div className="overflow-x-clip bg-gradient-to-b from-[#FFF9F0] via-[#FAF0E1] to-[#FFF8EC]">
      {/* ===================== BAND A: VISUAL STUDY + WHY CHOOSE ===================== */}
      <section className="relative border-b border-[#C99A45]/22 pb-0 pt-10 sm:pt-12 lg:py-12">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left: Visual Study 3-Up Interactive Carousel */}
            <div className="lg:col-span-6">
              <BridalVisualStudyCarousel service={service} />
            </div>

            {/* Right on Desktop (cream 4-col) / Full-bleed Burgundy Scalloped Panel on Mobile */}
            <div className="relative -mx-4 sm:-mx-6 lg:mx-0 lg:col-span-6 lg:pl-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-0 hidden w-3 flex-col items-center lg:flex"
              >
                <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
                <span className="w-px flex-1 bg-gradient-to-b from-[#C99A45]/65 via-[#C99A45]/35 to-[#C99A45]/65" />
                <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
              </div>

              <MughalScallopDividerSvg fill="#5D0B1F" />

              <div className="bg-gradient-to-b from-[#5D0B1F] via-[#4D0919] to-[#3B0613] px-5 py-6 text-ivory-50 lg:bg-none lg:px-0 lg:py-0 lg:text-inherit">
                <h2 className="text-balance text-center font-serif text-[clamp(1.55rem,2.4vw,2rem)] font-bold leading-tight text-ivory-50 lg:text-[#4A0D18]">
                  {service.benefitsHeading}
                </h2>

                <div className="mt-5 flex flex-col divide-y divide-[#E5C78E]/25 lg:mt-6 lg:grid lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:divide-[#C99A45]/30">
                  {benefitItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex flex-row items-start gap-3.5 py-4 text-left first:pt-2 last:pb-2 lg:flex-col lg:items-center lg:gap-0 lg:px-3 lg:py-0 lg:text-center lg:first:pt-0 lg:last:pb-0"
                      >
                        {/* Borderless crisp gold icon on mobile; ivory-bordered circle on desktop */}
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#E8C073] lg:mt-0 lg:h-10 lg:w-10 lg:rounded-full lg:border lg:border-[#C99A45]/45 lg:bg-[#FFFBF4] lg:text-[#9E7129] lg:shadow-xs">
                          <Icon
                            className="h-6 w-6 lg:h-5 lg:w-5"
                            strokeWidth={1.65}
                            aria-hidden="true"
                          />
                        </span>
                        <div className="min-w-0 lg:mt-3">
                          <h3 className="font-serif text-[16px] font-bold leading-[1.2] text-ivory-50 lg:text-[14.5px] lg:text-[#4A0D18] xl:text-[15.5px]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[12.5px] leading-[1.45] text-ivory-100/85 lg:mt-1.5 lg:text-[11.5px] lg:text-[#5C4438]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <MughalScallopDividerSvg fill="#3B0613" flip />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BAND B: OCCASIONS + DOMINANT BURGUNDY BOOKING CTA ===================== */}
      <section className="relative border-b border-[#C99A45]/22 py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left: Occasions & Settings Cards */}
            <div className="lg:col-span-6">
              <div className="text-center">
                <MiniLotusCrest className="mx-auto mb-1.5 h-4 w-7 text-[#C99A45] lg:hidden" />
                <h2 className="font-serif text-[clamp(1.55rem,2.4vw,2rem)] font-bold leading-tight text-[#4A0D18]">
                  {service.occasionsHeading}
                </h2>
                <p className="mt-1 text-[12.5px] text-[#493326]">
                  {service.occasionsIntro}
                </p>
              </div>

              <div
                className={cn(
                  "mt-5 grid gap-3",
                  occasionCards.length >= 4
                    ? "grid-cols-2 sm:grid-cols-4"
                    : "grid-cols-2 sm:grid-cols-3"
                )}
              >
                {occasionCards.map((card, idx) => {
                  const Icon = card.icon;
                  const isLastOddMobile =
                    occasionCards.length % 2 === 1 &&
                    idx === occasionCards.length - 1;
                  return (
                    <article
                      key={card.id}
                      className={cn(
                        "group flex flex-col overflow-hidden rounded-xl border border-[#DFC496] bg-[#FFFBF4] shadow-[0_10px_22px_-14px_rgba(63,11,23,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A45]",
                        isLastOddMobile &&
                          "col-span-2 mx-auto w-[calc(50%-6px)] sm:col-span-1 sm:mx-0 sm:w-auto"
                      )}
                    >
                      <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-ivory-200">
                        <Image
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          fill
                          sizes="(max-width: 640px) 48vw, 190px"
                          style={
                            "objectPosition" in card && card.objectPosition
                              ? { objectPosition: card.objectPosition }
                              : undefined
                          }
                          className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-106"
                        />
                      </div>
                      <div className="flex flex-1 flex-col items-center px-2 py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Icon
                            className="h-3.5 w-3.5 shrink-0 text-[#9E7129]"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                          <h3 className="font-serif text-[13px] font-bold leading-tight text-[#4A0D18] sm:text-[13.5px]">
                            {card.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-[10.5px] leading-snug text-[#5C4438]">
                          {card.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right: Dominant Deep Burgundy Sculpted Booking CTA Plaque */}
            <div className="lg:col-span-6">
              <div className="relative flex items-center justify-center px-3 sm:px-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 top-1/2 z-20 -translate-y-1/2 scale-[0.72] sm:-left-2 sm:scale-100"
                >
                  <SculptedLotusSideSvg side="left" />
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 top-1/2 z-20 -translate-y-1/2 scale-[0.72] sm:-right-2 sm:scale-100"
                >
                  <SculptedLotusSideSvg side="right" />
                </span>

                <div className="relative w-full rounded-[38px] border-2 border-[#D9AF62]/90 bg-gradient-to-br from-[#650D22] via-[#50091B] to-[#3B0613] px-5 py-7 text-center text-ivory-50 shadow-[0_24px_48px_-16px_rgba(45,5,15,0.48)] sm:rounded-[44px] sm:px-10 sm:py-9">
                  {/* Fine inner champagne-gold double rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] rounded-[32px] border border-[#E5C78E]/45 sm:rounded-[38px]"
                  />

                  <div className="relative z-10">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C073] sm:text-[10.5px]">
                      Plan Your {service.name}
                    </p>
                    <h2 className="mt-1.5 font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold italic leading-[1.12] text-ivory-50">
                      Let&apos;s Create Beautiful Mehndi Memories
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-ivory-100/88">
                      Share your event date and requirements to explore designs
                      and booking availability.
                    </p>

                    <div className="mt-5 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      <Link
                        href={bookingHref}
                        className="gold-bevel-frame inline-block w-full rounded-full p-[1.5px] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
                      >
                        <span className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ivory-50 px-5 py-2.5 text-[13px] font-semibold text-[#4A0D18] transition-colors hover:bg-[#F5E9D7]">
                          <Calendar
                            className="h-4 w-4 text-[#9E7129]"
                            aria-hidden="true"
                          />
                          <span>{bookingButtonLabel}</span>
                        </span>
                      </Link>
                      <WhatsAppBookingButton
                        serviceLabel={service.name}
                        message={service.whatsappMessage}
                        buttonText="Chat on WhatsApp"
                        sourceLocation="service_cta_banner"
                        variant="ivory-gold"
                        className="w-full sm:w-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BAND C: RELATED SERVICES + FAQS ACCORDION ===================== */}
      <section className="relative py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left: Related Mehndi Services (4-up visible row on mobile & desktop!) */}
            <div className="lg:col-span-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                <div className="shrink-0 text-center sm:w-[155px] sm:text-left">
                  <MiniLotusCrest className="mx-auto mb-1.5 h-4 w-7 text-[#C99A45] sm:hidden" />
                  <h2 className="font-serif text-[23px] font-bold leading-[1.15] text-[#4A0D18]">
                    Related Mehndi Services
                  </h2>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#5C4438]">
                    Explore our other mehndi services for different occasions.
                  </p>
                </div>

                <div className="grid min-w-0 flex-1 grid-cols-4 gap-1.5 sm:gap-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.path}
                      className="group flex flex-col overflow-hidden rounded-lg border border-[#DFC496] bg-[#FFFBF4] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A45] sm:rounded-xl"
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-ivory-200 sm:aspect-[4/3.1]">
                        <Image
                          src={item.heroImage.src}
                          alt={item.heroImage.alt}
                          fill
                          sizes="(max-width: 640px) 24vw, 130px"
                          style={{
                            objectPosition:
                              item.heroImage.objectPosition ?? "center",
                          }}
                          className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-108"
                        />
                      </div>
                      <div className="flex flex-1 flex-col items-center justify-center px-1 py-1.5 text-center sm:px-1.5 sm:py-2">
                        <span className="font-serif text-[9.5px] font-bold leading-[1.15] text-[#4A0D18] group-hover:text-[#650D22] min-[390px]:text-[10.5px] sm:text-[12.5px]">
                          {item.name}
                        </span>
                        <ArrowRight
                          className="mt-0.5 hidden h-3 w-3 text-[#9E7129] transition-transform group-hover:translate-x-0.5 sm:mt-1 sm:block"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Frequently Asked Questions Accordion */}
            <div className="relative lg:col-span-6 lg:pl-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-0 hidden w-3 flex-col items-center lg:flex"
              >
                <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
                <span className="w-px flex-1 bg-gradient-to-b from-[#C99A45]/65 via-[#C99A45]/35 to-[#C99A45]/65" />
                <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="shrink-0 text-center sm:w-[165px] sm:pt-1 sm:text-left">
                  <MiniLotusCrest className="mx-auto mb-1.5 h-4 w-7 text-[#C99A45] sm:hidden" />
                  <h2 className="font-serif text-[23px] font-bold leading-[1.15] text-[#4A0D18]">
                    Frequently Asked Questions
                  </h2>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#5C4438]">
                    Common questions about our {service.name.toLowerCase()} services.
                  </p>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  {service.faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="overflow-hidden rounded-xl border border-[#DFC496] bg-[#FFFBF4] transition-colors hover:border-[#C99A45]"
                      >
                        <button
                          type="button"
                          id={`faq-trigger-${faq.id}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${faq.id}`}
                          onClick={() =>
                            setOpenFaqId((prev) =>
                              prev === faq.id ? null : faq.id
                            )
                          }
                          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] font-semibold leading-snug text-[#4A0D18] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C99A45]"
                        >
                          <span>{faq.question}</span>
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/50 text-[#9E7129]">
                            {isOpen ? (
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              id={`faq-panel-${faq.id}`}
                              role="region"
                              aria-labelledby={`faq-trigger-${faq.id}`}
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              animate={{ height: "auto", opacity: 1 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-[#C99A45]/20 px-4 py-2.5 text-[12.5px] leading-relaxed text-[#493326]">
                                {faq.answer}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
