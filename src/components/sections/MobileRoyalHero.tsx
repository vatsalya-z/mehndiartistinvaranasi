"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Flower2, Leaf, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { trackEvent } from "@/lib/analytics/ga4";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const MOBILE_HERO_IMG_SRC = "/images/hero/hero-royal-kashi-mobile.jpg";
const MOBILE_HERO_ARCH_SRC = "/images/hero/mobile-hero-mughal-arch.jpg";

/**
 * Nano Banana generated sculpted 3D beveled champagne-gold 7-lobe Mughal arch
 * frame with parallel inner antique-gold hairline, crisp top horizontal seam,
 * and veined botanical corner lotus spandrels (`< sm` mobile homepage hero).
 */
function TopMughalArchArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-2 z-[2] aspect-[4/3] w-full [mask-image:linear-gradient(to_bottom,black_0%,black_78%,transparent_100%)]"
    >
      <Image
        src={MOBILE_HERO_ARCH_SRC}
        alt=""
        fill
        priority
        quality={95}
        sizes="100vw"
        className="object-cover object-top select-none"
      />
    </div>
  );
}

/**
 * Mobile-only (`< sm`, 360px–430px) Royal Kashi Bridal Experience Homepage Hero.
 * Matches the approved mobile reference (`media_1798447327911_516da3d8.jpg`) in
 * live HTML/SVG with restrained Framer Motion choreography and zero desktop impact.
 */
export function MobileRoyalHero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      ref={wrapperRef}
      aria-labelledby="hero-heading-mobile"
      className="relative isolate overflow-hidden bg-[#FFF9EF]"
    >
      {/* Nano Banana sculpted 3D bevel Mughal arch framing the top editorial block */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-[2]"
      >
        <TopMughalArchArtwork />
      </motion.div>

      {/* Centered Editorial Copy Stack inside the Arch */}
      <div className="relative z-10 px-6 pb-2 pt-[48px] text-center min-[390px]:pt-[54px] min-[414px]:pt-[60px]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <MiniLotusCrest className="mx-auto h-6 w-10 text-[#B2812E]" />
          <p className="mt-2 whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.11em] text-[#8B6120] min-[375px]:text-[9px] min-[375px]:tracking-[0.12em] min-[390px]:text-[9.5px] min-[390px]:tracking-[0.14em] min-[414px]:text-[10.5px] min-[414px]:tracking-[0.15em]">
            Bespoke Bridal Henna &middot; Varanasi
          </p>
        </motion.div>

        <motion.h1
          id="hero-heading-mobile"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 font-serif tracking-[-0.015em]"
        >
          <span className="block text-[clamp(2.15rem,9.8vw,2.75rem)] font-bold leading-[1.03] text-[#580B1C]">
            Beautiful Mehndi.
          </span>
          <span className="mt-0.5 block text-[clamp(2.05rem,9.2vw,2.65rem)] font-semibold italic leading-[1.06] text-[#9B6A1F]">
            Timeless Traditions.
          </span>
        </motion.h1>

        {/* Clean tapered horizontal gold hairlines flanking centered lotus crest */}
        <div
          aria-hidden="true"
          className="mx-auto my-2.5 flex items-center justify-center gap-3"
        >
          <span className="h-[1px] w-14 bg-gradient-to-r from-[#C99A45]/10 via-[#C99A45]/80 to-[#C99A45] min-[390px]:w-16" />
          <MiniLotusCrest className="h-4 w-7 shrink-0 text-[#B2812E]" />
          <span className="h-[1px] w-14 bg-gradient-to-l from-[#C99A45]/10 via-[#C99A45]/80 to-[#C99A45] min-[390px]:w-16" />
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[300px] text-[13.5px] font-medium leading-[1.45] text-[#3B2822] min-[390px]:max-w-[320px] min-[390px]:text-[14.5px]"
        >
          Bridal, Wedding, Festive and Custom
          <br />
          Mehndi Services in Varanasi
        </motion.p>

        {/* Side-by-side Dual Pill CTAs preserving exact destinations */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex items-center justify-center gap-2 min-[390px]:gap-2.5"
        >
          <Link
            href="/services"
            className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#6C1425] to-[#4A0817] px-3.5 py-2 text-[12px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(74,8,23,0.55)] ring-1 ring-[#D8AF63]/80 transition-transform duration-200 active:scale-[0.98] min-[390px]:px-4.5 min-[390px]:text-[13px]"
          >
            <span>Explore Services</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/book-bridal-mehndi"
            onClick={() =>
              trackEvent("bridal_booking_click", {
                source_location: "hero_cta_mobile",
              })
            }
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-[1.4px] border-[#C99A45] bg-[#FFFBF4]/95 px-3.5 py-2 text-[12px] font-semibold text-[#3F0B17] shadow-[0_6px_14px_-8px_rgba(63,25,18,0.2)] transition-transform duration-200 active:scale-[0.98] min-[390px]:px-4.5 min-[390px]:text-[13px]"
          >
            <Calendar
              className="h-3.5 w-3.5 text-[#580E1B]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span>Book Your Date</span>
          </Link>
        </motion.div>
      </div>

      {/* Cinematic Royal Kashi Bridal Photography Layer */}
      <div className="relative -mt-4 h-[265px] w-full overflow-hidden min-[390px]:h-[292px] min-[414px]:h-[308px]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { y: photoY }}
          className="relative h-full w-full"
        >
          <Image
            src={MOBILE_HERO_IMG_SRC}
            alt="Intricate Indian bridal mehndi hands resting on crimson Banarasi silk beside a glowing antique brass lantern, organic henna powder bowl, rose petals, and sunset Varanasi ghats"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Seamless top ivory sky-feather scrim dissolving under CTAs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-20 bg-gradient-to-b from-[#FFF9EF] via-[#FFF9EF]/55 to-transparent"
        />
      </div>

      {/* Deep Burgundy Base Band with Ornamental 4-Column Feature Plaque */}
      <div className="relative bg-gradient-to-b from-[#550A1B] via-[#4A0817] to-[#3B0613] px-3 pb-7 pt-0">
        {/* Ornamental 4-Column Feature Strip Plaque overlapping photo edge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Studio craft highlights"
          className="relative z-20 -mt-9 rounded-[24px] border-[1.5px] border-[#C99A45] bg-gradient-to-b from-[#FFFDF8] to-[#F7EBD7] px-1 py-3 shadow-[0_14px_28px_-12px_rgba(32,3,10,0.52)] ring-1 ring-inset ring-[#E9D2A8]/70"
        >
          <div className="grid grid-cols-4 divide-x divide-[#C99A45]/45">
            <div className="flex flex-col items-center justify-start gap-1 px-1 text-center">
              <Leaf className="h-[19px] w-[19px] text-[#B88635]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[9.5px] font-semibold leading-[1.2] text-[#3F0B17] min-[390px]:text-[10px]">
                Natural
                <br />
                Organic Henna
              </span>
            </div>

            <div className="flex flex-col items-center justify-start gap-1 px-1 text-center">
              <MiniLotusCrest className="h-[19px] w-7 text-[#B88635]" />
              <span className="text-[9.5px] font-semibold leading-[1.2] text-[#3F0B17] min-[390px]:text-[10px]">
                Home &amp;
                <br />
                Venue Visits
              </span>
            </div>

            <div className="flex flex-col items-center justify-start gap-1 px-1 text-center">
              <Flower2 className="h-[19px] w-[19px] text-[#B88635]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[9.5px] font-semibold leading-[1.2] text-[#3F0B17] min-[390px]:text-[10px]">
                Custom
                <br />
                Motifs
              </span>
            </div>

            <div className="flex flex-col items-center justify-start gap-1 px-1 text-center">
              <Users className="h-[19px] w-[19px] text-[#B88635]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[9.5px] font-semibold leading-[1.2] text-[#3F0B17] min-[390px]:text-[10px]">
                Personal
                <br />
                Consultation
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom centered curved champagne-gold accent transitioning into Mobile Services section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 430 24"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full"
        >
          <path
            d="M0 24 L0 20 Q110 22 185 8 Q215 2 245 8 Q320 22 430 20 L430 24 Z"
            fill="#FFF7EB"
          />
          <path
            d="M0 20 Q110 22 185 8 Q215 2 245 8 Q320 22 430 20"
            fill="none"
            stroke="#DFB565"
            strokeWidth="1.8"
          />
        </svg>
      </div>
    </section>
  );
}
