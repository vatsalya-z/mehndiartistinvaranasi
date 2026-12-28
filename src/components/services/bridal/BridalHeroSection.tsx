"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Flower2, Gem, Leaf, Users } from "lucide-react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { KashiSkylineSketchSvg } from "@/components/about/AboutRoyalOrnaments";
import {
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import type { ServicePageData } from "@/data/services";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface BridalHeroSectionProps {
  service: ServicePageData;
  breadcrumbs: Array<{ label: string; href?: string }>;
}

/**
 * Splits a service H1 so `"Varanasi"` (or the final word) renders in italic champagne gold.
 */
function splitHeadlineGoldAccent(headline: string): {
  prefix: string;
  accent: string;
} {
  const varanasiMatch = headline.match(/^(.*?)(\bVaranasi\b)(.*)$/i);
  if (varanasiMatch) {
    return {
      prefix: varanasiMatch[1].trimEnd(),
      accent: `${varanasiMatch[2]}${varanasiMatch[3]}`,
    };
  }
  const words = headline.trim().split(/\s+/);
  if (words.length <= 1) return { prefix: "", accent: headline };
  return {
    prefix: words.slice(0, -1).join(" "),
    accent: words[words.length - 1],
  };
}

/**
 * Unified luxury split hero for ALL 10 individual mehndi service pages.
 * - Desktop (`lg+`): Deep burgundy left column + sculpted champagne-gold S-curve + right artwork.
 * - Mobile (`< lg`): Editorial burgundy top panel with equal-width stacked CTAs & 1-row 4 highlights,
 *   dissolving smoothly into the hero photo with a double-contour ivory-gold curved bottom wave.
 */
export function BridalHeroSection({
  service,
  breadcrumbs,
}: BridalHeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isBridal = service.slug === "bridal-mehndi-design-varanasi";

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

  const eyebrow = isBridal
    ? "Premium Bridal Mehndi · Varanasi"
    : service.heroEyebrow;
  const subtitle = isBridal
    ? "Intricate, elegant, and timeless bridal mehndi designs crafted for your most special day."
    : service.heroSubtitle;

  const firstHighlightTop = isBridal
    ? "Bridal"
    : service.shortName.split(" ")[0] ?? service.shortName;
  const firstHighlightBottom = isBridal ? "Specialist" : "Artistry";

  const heroHighlights = [
    { labelTop: firstHighlightTop, labelBottom: firstHighlightBottom, icon: Gem },
    { labelTop: "Custom", labelBottom: "Designs", icon: Flower2 },
    { labelTop: "Skin-Safe", labelBottom: "Henna", icon: Leaf },
    { labelTop: "Personal", labelBottom: "Consultation", icon: Users },
  ] as const;

  const { prefix, accent } = splitHeadlineGoldAccent(service.h1);

  return (
    <section
      aria-labelledby="service-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#520A1A_0%,#470817_55%,#390512_100%)] text-ivory-50 lg:min-h-[470px] lg:border-b-2 lg:border-[#C99A45]/75 xl:min-h-[515px]"
    >
      {/* Left Decorative Heritage Ornaments (desktop only so mobile stays crisp) */}
      <MandalaMedallion className="pointer-events-none absolute -left-24 -top-24 z-[2] hidden h-72 w-72 text-gold-300/[0.16] lg:block lg:h-80 lg:w-80" />
      <KashiSkylineSketchSvg className="pointer-events-none absolute bottom-0 left-0 z-[2] hidden h-auto w-[270px] opacity-45 lg:block" />

      {/* Subtle warm radial glow behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-1/4 z-[1] h-[360px] w-[480px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201, 154, 69, 0.14) 0%, transparent 72%)",
        }}
      />

      {/* Main Content Container (First in DOM -> TOP on mobile, LEFT on lg+) */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pb-5 pt-6 sm:px-6 sm:pb-6 sm:pt-8 lg:flex lg:min-h-[470px] lg:items-center lg:px-8 lg:py-10 xl:min-h-[515px]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[520px] lg:w-[46%] lg:max-w-[590px] lg:pl-10 xl:pl-14"
        >
          <BreadcrumbNavigation
            items={breadcrumbs}
            tone="maroon"
            className="mb-3 text-[11.5px] sm:mb-3.5 sm:text-[12px]"
          />

          <div className="flex items-center gap-2">
            <MiniLotusCrest className="h-3.5 w-6 shrink-0 text-[#E5C78E]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5C78E] min-[390px]:text-[10.5px] sm:text-[11px] sm:tracking-[0.2em]">
              {eyebrow}
            </span>
          </div>

          <h1
            id="service-hero-heading"
            className="mt-2 font-serif text-[clamp(2.1rem,8.6vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.015em] text-ivory-50 sm:mt-2.5 lg:text-[clamp(2rem,3.35vw,3rem)] lg:leading-[1.06]"
          >
            {isBridal ? (
              <>
                <span className="lg:whitespace-nowrap">Beautiful Bridal Mehndi</span>
                <span className="mt-0.5 block">
                  Designs in{" "}
                  <em className="font-semibold italic text-[#E8C073]">Varanasi</em>
                </span>
              </>
            ) : (
              <>
                {prefix ? `${prefix} ` : null}
                <em className="font-semibold italic text-[#E8C073]">{accent}</em>
              </>
            )}
          </h1>

          <p className="mt-3 max-w-[440px] text-[14px] leading-[1.56] text-ivory-100/90 sm:mt-3.5 sm:text-[15.5px] sm:leading-[1.6]">
            {subtitle}
          </p>

          {/* Primary & Secondary CTAs (Equal-width stacked on mobile, side-by-side on sm+) */}
          <div className="mt-4 flex w-full max-w-[270px] flex-col gap-2.5 sm:mt-5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <WhatsAppBookingButton
              serviceLabel={service.name}
              message={service.whatsappMessage}
              buttonText="Book on WhatsApp"
              sourceLocation="service_hero"
              variant="ivory-gold"
              className="w-full sm:w-auto"
            />
            <a
              href="#design-variations"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#E2BA6A]/90 bg-[#460816]/85 px-6 py-2.5 text-[13.5px] font-semibold text-ivory-50 shadow-[0_8px_18px_-8px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5F0C1F] sm:w-auto"
            >
              <span>Explore Designs</span>
              <ArrowRight
                className="h-4 w-4 text-[#E8C073] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 4 Service Highlights Strip (Single compact 4-column row on ALL widths) */}
          <div
            aria-label={`${service.name} highlights`}
            className="mt-5 grid max-w-[460px] grid-cols-4 divide-x divide-[#E5C78E]/30 border-t border-[#E5C78E]/25 pt-4 sm:mt-6"
          >
            {heroHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.labelTop}-${item.labelBottom}`}
                  className={`flex flex-col items-center justify-start gap-1 text-center sm:gap-1.5 ${
                    idx === 0 ? "pr-1.5 sm:pr-2.5" : "px-1 sm:px-2.5"
                  }`}
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#E8C073] min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="text-[9.5px] font-medium leading-[1.2] text-ivory-100/92 min-[390px]:text-[10.5px] sm:text-[11.5px] sm:leading-[1.22]">
                    <span className="block">{item.labelTop}</span>
                    <span className="block">{item.labelBottom}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Hero Photography Layer (BOTTOM on mobile, RIGHT absolute on lg+) */}
      <div className="relative h-[270px] w-full overflow-hidden min-[390px]:h-[295px] sm:h-[350px] lg:absolute lg:inset-y-0 lg:right-0 lg:z-[1] lg:h-auto lg:w-[57%]">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { x: photoX, y: photoY }}
          className="relative h-full w-full"
        >
          <Image
            src={service.heroImage.src}
            alt={service.heroImage.alt}
            fill
            priority
            quality={95}
            sizes="(max-width: 1024px) 100vw, 58vw"
            style={
              isBridal
                ? undefined
                : { objectPosition: service.heroImage.objectPosition ?? "center" }
            }
            className={
              isBridal
                ? "object-cover object-[42%_52%] lg:object-[center_48%]"
                : "object-cover"
            }
          />
          {/* Subtle top/bottom warm vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(59, 6, 19, 0.16) 0%, transparent 28%, transparent 72%, rgba(59, 6, 19, 0.28) 100%)",
            }}
          />
        </motion.div>

        {/* Mobile-only smooth burgundy top dissolve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-16 bg-gradient-to-b from-[#390512] via-[#390512]/55 to-transparent lg:hidden"
        />

        {/* Mobile-only double-contour curved warm ivory & champagne-gold bottom wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 430 48"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[6] h-11 w-full lg:hidden"
        >
          <path
            d="M0 24 Q108 44 215 24 Q322 4 430 22 L430 48 L0 48 Z"
            fill="#FFF9F0"
          />
          <path
            d="M0 24 Q108 44 215 24 Q322 4 430 22"
            fill="none"
            stroke="#DFB565"
            strokeWidth="2.4"
          />
          <path
            d="M0 30 Q108 50 215 30 Q322 10 430 28"
            fill="none"
            stroke="#DFB565"
            strokeWidth="0.9"
            opacity="0.45"
          />
        </svg>

        {/* Desktop Sculpted Curved Burgundy-Gold S-Curve Transition */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 540"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -left-px inset-y-0 z-[5] hidden h-full w-[92px] lg:block xl:w-[114px]"
        >
          <defs>
            <linearGradient id="service-hero-curve-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#520A1A" />
              <stop offset="55%" stopColor="#470817" />
              <stop offset="100%" stopColor="#390512" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 L68 0 C22 140, 12 290, 96 540 L0 540 Z"
            fill="url(#service-hero-curve-fill)"
          />
          <path
            d="M68 0 C22 140, 12 290, 96 540"
            fill="none"
            stroke="#DFB565"
            strokeWidth="3.5"
          />
          <path
            d="M78 0 C32 140, 22 290, 106 540"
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
