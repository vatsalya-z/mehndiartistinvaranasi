"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState, type MouseEvent } from "react";
import { Container } from "@/components/layout/Container";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { HeroArchBackdrop } from "@/components/ornaments/HeroArchBackdrop";
import { mediaAssets } from "@/config/media";
import { motion as motionTokens } from "@/design-system/tokens";
import { trackEvent } from "@/lib/analytics/ga4";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const CRAFT_HIGHLIGHTS = [
  "Natural Organic Henna",
  "Home & Venue Visits",
  "Custom Motifs",
] as const;

/**
 * Unified Concept B — "Golden-Hour Architectural Light & Fluted-Glass Arches" Hero:
 * - Sculpted sandstone & fluted-glass left archway with diagonal golden-hour
 *   sunbeams, soft colonnade shadows, and airy bokeh glow (matches Gallery section)
 * - Right-anchored approved Varanasi temple archway & royal lotus-mandala bridal hands
 * - Editorial maroon bold+italic headline, sculpted gold-rimmed pills, and
 *   qualitative craft highlights strip (zero invented statistics)
 */
export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: nx * 12, y: ny * 8 });
    },
    [prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="hero-golden-hour-bg relative isolate overflow-hidden border-t border-[#E1C9A3]/65 pb-0 pt-7 sm:pb-24 sm:pt-14 lg:min-h-[565px] lg:pb-32 lg:pt-16 xl:min-h-[620px] xl:pb-36 xl:pt-20"
    >
      {/* Golden-hour sunlit wall, diagonal colonnade rays & left fluted-glass arch */}
      <HeroArchBackdrop />

      {/* Right-anchored Varanasi archway & approved royal lotus-mandala bridal hands */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, clipPath: "inset(0% 0% 0% 6%)" }
        }
        animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{
          duration: motionTokens.durations.cinematic,
          ease: motionTokens.easings.luxury,
        }}
        className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[64%] sm:block md:w-[62%] lg:w-[59%] xl:w-[56%]"
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `translate3d(${(parallax.x * 0.5).toFixed(1)}px, ${(parallax.y * 0.35).toFixed(1)}px, 0)`,
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="mask-hero-photo-blend relative h-full w-full">
          <Image
            src={mediaAssets.heroBridalVaranasi.src}
            alt={mediaAssets.heroBridalVaranasi.alt}
            fill
            priority
            quality={95}
            sizes="(max-width: 640px) 100vw, 65vw"
            className="object-cover object-left"
          />
        </div>
      </motion.div>

      {/* Soft sunlit wall scrim protecting text contrast without obscuring archway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[3] hidden w-[64%] bg-gradient-to-r from-[#f8efe1] via-[#faf0e2]/88 to-transparent sm:block lg:w-[46%] lg:via-[#faf0e2]/68"
      />

      {/* Left-aligned architectural editorial copy column (generous clearance from left arch) */}
      <Container className="relative z-[10] pl-8 sm:pl-14 lg:pl-20 xl:pl-28">
        <div className="max-w-[540px] text-left lg:max-w-[590px]">
          {/* Modern Heritage Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.durations.base,
              ease: motionTokens.easings.luxury,
            }}
            className="flex items-center gap-2.5"
          >
            <MiniLotusCrest className="h-4 w-7 shrink-0 text-[#B88B4A]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8E6624] sm:text-[11.5px]">
              Bespoke Bridal Henna &middot; Varanasi
            </span>
            <span
              aria-hidden="true"
              className="hidden h-[1px] w-16 bg-gradient-to-r from-[#C49A55]/80 to-transparent sm:inline-block lg:w-24"
            />
          </motion.div>

          {/* Editorial Serif Headline */}
          <motion.h1
            id="hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.durations.slow,
              delay: 0.06,
              ease: motionTokens.easings.luxury,
            }}
            className="mt-3 font-serif tracking-[-0.015em] text-[#5E1520] sm:mt-3.5"
          >
            <span className="block text-[clamp(2.2rem,4.9vw,4.4rem)] font-bold leading-[1.03]">
              Beautiful Mehndi.
            </span>
            <span className="mt-0.5 block text-[clamp(2.15rem,4.8vw,4.32rem)] font-semibold italic leading-[1.05]">
              Timeless Traditions.
            </span>
          </motion.h1>

          {/* Supporting Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.durations.base,
              delay: 0.16,
              ease: motionTokens.easings.luxury,
            }}
            className="mt-3.5 max-w-[460px] font-sans text-[14.5px] font-medium leading-[1.5] text-[#3B2822] sm:mt-4 sm:max-w-[500px] sm:text-[16px] lg:max-w-[540px] lg:text-[17.5px]"
          >
            Bridal, Wedding, Festive and Custom Mehndi Services
            <br className="hidden sm:inline" /> in Varanasi
          </motion.p>

          {/* Sculpted Gold-Rimmed Dual CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.durations.base,
              delay: 0.24,
              ease: motionTokens.easings.luxury,
            }}
            className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-4"
          >
            <Link
              href="/services"
              className="group inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#6C1826] to-[#4E0E19] px-3.5 py-2 text-[12px] font-medium tracking-[0.01em] text-white shadow-[0_10px_22px_-8px_rgba(94,21,32,0.52)] ring-1 ring-[#C9A263]/80 ring-offset-2 ring-offset-[#FAF0E2] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7A1C2C] hover:to-[#59111D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500 min-[390px]:min-h-[42px] min-[390px]:px-4 min-[390px]:text-[12.5px] sm:min-h-[48px] sm:gap-2.5 sm:px-8 sm:py-2.5 sm:text-[15px]"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/book-bridal-mehndi"
              onClick={() =>
                trackEvent("bridal_booking_click", {
                  source_location: "hero_cta",
                })
              }
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border-[1.25px] border-[#C69E60] bg-[#FFFBF4]/92 px-3.5 py-2 text-[12px] font-medium tracking-[0.01em] text-[#3A241C] shadow-[0_4px_14px_-6px_rgba(63,25,18,0.18)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A87F42] hover:bg-[#F3E5CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 min-[390px]:min-h-[42px] min-[390px]:px-4 min-[390px]:text-[12.5px] sm:min-h-[48px] sm:gap-2.5 sm:px-8 sm:py-2.5 sm:text-[15px]"
            >
              <Calendar
                className="h-3.5 w-3.5 text-[#4A261B] sm:h-4 sm:w-4"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span>Book Your Date</span>
            </Link>
          </motion.div>

          {/* Qualitative Craft Highlights Strip (zero invented statistics) */}
          <motion.ul
            aria-label="Studio craft highlights"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.durations.base,
              delay: 0.32,
              ease: motionTokens.easings.luxury,
            }}
            className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] font-medium tracking-[0.01em] text-[#6B4E3D] min-[390px]:text-[10.5px] sm:mt-6 sm:gap-x-2.5 sm:text-[12.5px] sm:tracking-[0.015em]"
          >
            {CRAFT_HIGHLIGHTS.map((item, idx) => (
              <li key={item} className="inline-flex items-center gap-2 sm:gap-2.5">
                {idx > 0 ? (
                  <span
                    aria-hidden="true"
                    className="text-[8px] text-[#C49A55] sm:text-[9px]"
                  >
                    ◆
                  </span>
                ) : null}
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>

      {/* Seamless full-bleed mobile bridal photo matching desktop composition */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: motionTokens.durations.base,
          delay: 0.34,
          ease: motionTokens.easings.luxury,
        }}
        className="pointer-events-none relative z-[2] -mt-2 h-[245px] w-full sm:hidden"
      >
        <div className="mask-hero-photo-mobile relative h-full w-full">
          <Image
            src={mediaAssets.heroBridalVaranasi.src}
            alt={mediaAssets.heroBridalVaranasi.alt}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[52%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FFF8EE] via-[#FFF8EE]/55 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
