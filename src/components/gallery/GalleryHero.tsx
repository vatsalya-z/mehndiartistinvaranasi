"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import type { MouseEvent } from "react";
import { KashiSkylineSketchSvg } from "@/components/about/AboutRoyalOrnaments";
import {
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

/**
 * Luxury Bridal Editorial Gallery split hero matching `media_1798447645270_a2edf49c.jpg`.
 * Left warm ivory panel with Kashi skyline & mandala lace + curved champagne-gold
 * separator into dedicated bridal mehndi photography (does NOT reuse homepage hero).
 */
export function GalleryHero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const photoX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      aria-labelledby="gallery-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden border-b border-[#DFC291]/75 bg-[linear-gradient(135deg,#FFF9F0_0%,#FAF0E1_55%,#F4E4CE_100%)] lg:min-h-[340px] xl:min-h-[370px]"
    >
      {/* Left Decorative Heritage Ornaments */}
      <MandalaMedallion className="pointer-events-none absolute -left-20 -top-20 z-[2] h-64 w-64 text-[#C99A45]/20 lg:h-72 lg:w-72" />
      <KashiSkylineSketchSvg className="pointer-events-none absolute bottom-0 left-0 z-[2] h-auto w-[220px] opacity-45 sm:w-[260px] lg:w-[295px] lg:opacity-50" />

      {/* Left Editorial Copy Column */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 py-9 sm:px-6 sm:py-11 lg:flex lg:min-h-[340px] lg:items-center lg:px-8 lg:py-10 xl:min-h-[370px]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[510px] lg:w-[46%] lg:pl-8 xl:pl-12"
        >
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
            className="mb-3.5 text-[12px]"
          />

          <div className="flex items-center gap-2">
            <MiniLotusCrest className="h-3.5 w-6 shrink-0 text-[#B88635]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E7129]">
              Our Gallery
            </span>
          </div>

          <h1
            id="gallery-hero-heading"
            className="mt-2 font-serif text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#4A0D18]"
          >
            Every Design Tells a
            <span className="block">Beautiful Story</span>
          </h1>

          <p className="mt-3 max-w-[420px] text-[14px] leading-[1.58] text-[#493326] sm:text-[15px]">
            Explore a collection of intricate mehndi artistry, traditional
            patterns and beautiful bridal designs.
          </p>
        </motion.div>
      </div>

      {/* Right Full-Bleed Bridal Mehndi Photography Layer */}
      <div className="relative h-[220px] w-full overflow-hidden border-t border-[#DFB565]/60 sm:h-[260px] lg:absolute lg:inset-y-0 lg:right-0 lg:z-[1] lg:h-auto lg:w-[56%] lg:border-t-0">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { x: photoX, y: photoY }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/services/bridal/bridal-mehndi-hero-varanasi.jpg"
            alt="Intricate Indian bridal mehndi hands resting above an engraved brass tray with organic henna powder, glowing antique lanterns, crimson rose, and sunset Varanasi ghats"
            fill
            priority
            quality={95}
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover object-[center_52%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(250,240,225,0.08) 0%, transparent 18%, transparent 100%)",
            }}
          />
        </motion.div>

        {/* Desktop Sculpted Curved Warm-Ivory & Champagne-Gold Separator */}
        <svg
          aria-hidden="true"
          viewBox="0 0 130 370"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -left-px inset-y-0 z-[5] hidden h-full w-[108px] lg:block xl:w-[130px]"
        >
          <defs>
            <linearGradient id="gallery-hero-curve-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FCF2E4" />
              <stop offset="55%" stopColor="#FAF0E1" />
              <stop offset="100%" stopColor="#F4E4CE" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 L124 0 C66 56, 38 148, 22 252 C14 300, 10 340, 2 370 L0 370 Z"
            fill="url(#gallery-hero-curve-bg)"
          />
          <path
            d="M124 0 C66 56, 38 148, 22 252 C14 300, 10 340, 2 370"
            fill="none"
            stroke="#DFB565"
            strokeWidth="3.2"
          />
          <path
            d="M130 0 C74 58, 46 150, 30 254 C22 302, 18 342, 10 370"
            fill="none"
            stroke="#DFB565"
            strokeWidth="1"
            opacity="0.45"
          />
        </svg>
      </div>
    </section>
  );
}
