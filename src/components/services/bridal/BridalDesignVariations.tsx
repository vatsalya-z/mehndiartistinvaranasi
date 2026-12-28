"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MandalaMedallion, MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { galleryItems, getGalleryCategoryForService } from "@/data/gallery";
import type { ServicePageData } from "@/data/services";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface BridalDesignVariationsProps {
  service: ServicePageData;
}

const BRIDAL_CURATED_CARDS = [
  {
    id: "traditional",
    title: "Traditional Bridal Mehndi",
    imageSrc: "/images/gallery/bridal/bridal-crimson-lehenga-mehndi-hands.webp",
    imageAlt: "Traditional bridal mehndi hands resting on crimson silk lehenga",
    href: "/gallery?category=bridal",
  },
  {
    id: "full-hand",
    title: "Full Hand & Forearm Designs",
    imageSrc: "/images/gallery/rajasthani/rajasthani-full-arm-jaali-mehndi.webp",
    imageAlt: "Full-hand and forearm traditional mehndi with intricate borders",
    href: "/gallery?category=rajasthani",
  },
  {
    id: "jaali",
    title: "Intricate Jaali Patterns",
    imageSrc: "/images/gallery/traditional/traditional-geometric-back-hand-jaali.webp",
    imageAlt: "Close-up of fine geometric jaali lattice mehndi across the back of a hand",
    href: "/gallery?category=traditional",
  },
  {
    id: "personalized",
    title: "Personalized Motifs",
    imageSrc: "/images/gallery/gujarati/gujarati-close-up-bridal-bangle-mehndi.webp",
    imageAlt: "Detailed bridal hand mehndi featuring fine curved motifs and red bangles",
    href: "/gallery?category=gujarati",
  },
  {
    id: "minimal",
    title: "Minimal Bridal Mehndi",
    imageSrc: "/images/gallery/arabic/arabic-floral-bel-cone-application.webp",
    imageAlt: "Minimal flowing floral Arabic mehndi design applied along the hand",
    href: "/gallery?category=arabic",
  },
  {
    id: "fusion",
    title: "Rajasthani & Arabic Fusion",
    imageSrc: "/images/gallery/marwadi/marwadi-dense-full-coverage-palms.webp",
    imageAlt: "Dense fusion palms balancing rich heritage detail and clean curves",
    href: "/gallery?category=marwadi",
  },
] as const;

/**
 * Deduplicates real authentic photographs so every variation card on a service
 * page displays a distinct image.
 */
function buildVariationCards(service: ServicePageData) {
  if (service.slug === "bridal-mehndi-design-varanasi") {
    return BRIDAL_CURATED_CARDS.map((card) => ({ ...card }));
  }

  const category = getGalleryCategoryForService(service.slug);
  const href = `/gallery?category=${category}`;

  const pool: Array<{ src: string; alt: string; objectPosition?: string }> = [];
  const seen = new Set<string>();
  const pushUnique = (item: { src: string; alt: string; objectPosition?: string }) => {
    if (!item.src || seen.has(item.src)) return;
    seen.add(item.src);
    pool.push(item);
  };

  pushUnique({
    src: service.heroImage.src,
    alt: service.heroImage.alt,
    objectPosition: service.heroImage.objectPosition,
  });
  for (const g of service.gallery) {
    if (!g.isPlaceholderSlot) {
      pushUnique({ src: g.src, alt: g.alt, objectPosition: g.objectPosition });
    }
  }
  for (const gi of galleryItems.filter((i) => i.category === category)) {
    pushUnique({ src: gi.image, alt: gi.alt, objectPosition: gi.objectPosition });
  }
  for (const gi of galleryItems) {
    pushUnique({ src: gi.image, alt: gi.alt, objectPosition: gi.objectPosition });
  }

  return service.variations.map((v, idx) => {
    const media = pool[idx % pool.length] ?? pool[0];
    return {
      id: v.id,
      title: v.title,
      imageSrc: media.src,
      imageAlt: `${v.title} — ${media.alt}`,
      objectPosition: media.objectPosition,
      href,
    };
  });
}

/**
 * Unified Design Variations photographic card grid for ALL 10 service pages.
 * Subtle arch-inspired top contour, champagne-gold borders, inline gold arrow beside
 * serif title, and odd-count mobile centering.
 */
export function BridalDesignVariations({ service }: BridalDesignVariationsProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isBridal = service.slug === "bridal-mehndi-design-varanasi";
  const cards = buildVariationCards(service);
  const hasOddMobileCard = cards.length % 2 === 1;

  const introText = isBridal
    ? "From classic traditional styles to modern artistic patterns, explore a range of bridal mehndi designs crafted for every bride's unique style."
    : service.variationsIntro;

  return (
    <section
      id="design-variations"
      aria-labelledby="service-variations-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-b border-[#C99A45]/25 bg-gradient-to-b from-[#FAF0E1] via-[#FFF9F0] to-[#FAF0E1] py-10 sm:py-12 lg:py-13"
    >
      {/* Subtle pale gold mandala lace on far edges */}
      <MandalaMedallion className="pointer-events-none absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 text-[#C99A45]/18 lg:h-68 lg:w-68" />
      <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 h-56 w-56 -translate-y-1/2 text-[#C99A45]/18 lg:h-68 lg:w-68" />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Heading flanked by fine champagne-gold hairlines */}
        <div className="text-center">
          <MiniLotusCrest className="mx-auto mb-1.5 h-4 w-7 text-[#C99A45] lg:hidden" />
          <div className="mx-auto flex max-w-[780px] items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#C99A45]/75 sm:block"
            />
            <h2
              id="service-variations-heading"
              className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight text-[#4A0D18]"
            >
              {service.variationsHeading}
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#C99A45]/75 sm:block"
            />
          </div>
          <p className="mx-auto mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[#493326] sm:text-[13.5px]">
            {introText}
          </p>
        </div>

        {/* Arched-Top Photographic Cards (6-col for Bridal, 5-col for other 9 services) */}
        <div
          className={cn(
            "mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4",
            cards.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"
          )}
        >
          {cards.map((card, idx) => {
            const isLastOddMobile = hasOddMobileCard && idx === cards.length - 1;
            return (
              <motion.div
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  isLastOddMobile
                    ? "col-span-2 mx-auto w-[calc(50%-6px)] sm:col-span-1 sm:mx-0 sm:w-auto"
                    : undefined
                }
              >
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-b-[14px] rounded-t-[20px] border border-[#D4AF6D] bg-[#FFFBF4] shadow-[0_12px_26px_-14px_rgba(63,11,23,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A45] hover:shadow-[0_18px_34px_-14px_rgba(63,11,23,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A45] lg:rounded-t-[26px]"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-t-[18px] bg-ivory-200 lg:rounded-t-[24px]">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 240px"
                      style={
                        "objectPosition" in card && card.objectPosition
                          ? { objectPosition: card.objectPosition }
                          : undefined
                      }
                      className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#3F0B17]/20 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 items-center justify-center border-t border-[#DFC496]/70 bg-gradient-to-b from-[#FFFDF9] to-[#F7ECDC] px-2.5 py-2.5 text-center sm:py-3">
                    <span className="font-serif text-[13px] font-bold leading-[1.2] text-[#4A0D18] group-hover:text-[#650D22] min-[390px]:text-[13.5px] xl:text-[15px]">
                      {card.title}{" "}
                      <ArrowRight
                        className="inline-block h-3.5 w-3.5 -translate-y-px text-[#9E7129] transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
