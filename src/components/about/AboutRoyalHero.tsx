"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Flower2, Landmark, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import {
  HeadlineGoldFlourishSvg,
  KashiSkylineSketchSvg,
} from "@/components/about/AboutRoyalOrnaments";
import { Container } from "@/components/layout/Container";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const CRAFT_PILL_ITEMS = [
  { labelTop: "Natural", labelBottom: "Henna Focus", icon: Leaf },
  { labelTop: "Custom", labelBottom: "Bridal Motifs", icon: Flower2 },
  { labelTop: "Home &", labelBottom: "Venue Visits", icon: Landmark },
] as const;

const ROYAL_KASHI_HERO_SRC = "/images/about/royal-kashi-editorial-hero.jpg";

/**
 * Royal Kashi Editorial About Page Hero.
 * Pairs a text-free ultra-HD photorealistic right-side bridal heritage scene
 * (Mughal arch, sunset Varanasi ghats, hanging brass lantern, henna bowl, diya,
 * rose petals, Banarasi silk drapes) with crisp real HTML typography, breadcrumb,
 * CTAs, frosted craft bar, left editorial rail, Kashi skyline line sketch, and
 * restrained 3D parallax + ambient candlelight warmth.
 */
export function AboutRoyalHero() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 85, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 85, damping: 24 });

  // Restrained editorial parallax (subtle depth without disturbing layout)
  const sceneX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const sceneY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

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
      aria-labelledby="about-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden border-b border-gold-500/35 bg-[#FAF1E4] pb-0 pt-6 sm:pt-9 lg:flex lg:min-h-[555px] lg:items-center lg:py-8 xl:min-h-[595px] xl:py-9"
    >
      {/* DESKTOP (lg+): Full-bleed text-free photorealistic Royal Kashi visual with gentle parallax */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1.015 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        style={prefersReducedMotion ? undefined : { x: sceneX, y: sceneY }}
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 z-[1] hidden lg:block"
      >
        <Image
          src={ROYAL_KASHI_HERO_SRC}
          alt="Carved Mughal arch framing sunset Varanasi ghats, royal bridal mehndi hands, hanging antique brass lantern, brass henna powder bowl, glowing diya, rose petals, and Banarasi silk drapes"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-right"
        />

        {/* Subtle warm ivory gradient protecting left copy legibility without obscuring lantern/arch */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[44%]"
          style={{
            background:
              "linear-gradient(90deg, #FAF1E4 0%, #FAF1E4 74%, rgba(250, 241, 228, 0.72) 88%, transparent 100%)",
          }}
        />

        {/* Ultra-subtle breathing warm glow over lantern & diya candlelight */}
        {!prefersReducedMotion ? (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.16, 0.32, 0.16] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[46.5%] top-[14%] h-40 w-40 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 214, 122, 0.65) 0%, rgba(245, 178, 72, 0.18) 52%, transparent 75%)",
              }}
            />
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.14, 0.28, 0.14] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[6%] right-[32.5%] h-28 w-28 rounded-full blur-xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 210, 118, 0.62) 0%, rgba(242, 162, 58, 0.16) 52%, transparent 75%)",
              }}
            />
          </>
        ) : null}
      </motion.div>

      {/* Left Vertical Editorial Diamond Rail (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[130px] left-5 top-6 z-[6] hidden w-4 flex-col items-center gap-2.5 lg:flex xl:left-7"
      >
        <span className="h-2.5 w-2.5 rotate-45 border border-[#B88B4A]/90 bg-[#FAF1E4]" />
        <span className="w-px flex-1 bg-gradient-to-b from-[#B88B4A]/75 via-[#C49A55]/45 to-[#B88B4A]/65" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#9F7028]/85 bg-[#FAF1E4]" />
        <span className="h-14 w-px bg-[#C49A55]/50" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#9F7028]/85 bg-[#FAF1E4]" />
        <span className="h-12 w-px bg-gradient-to-b from-[#C49A55]/55 to-transparent" />
      </div>

      {/* Delicate bottom-left Kashi temple & ghats line-art sketch (desktop) */}
      <KashiSkylineSketchSvg className="pointer-events-none absolute bottom-0 left-0 z-[5] hidden w-[235px] opacity-65 lg:block xl:w-[285px]" />

      {/* LEFT Spacious Live HTML Editorial Typography & Controls */}
      <Container className="relative z-10 lg:pl-14 xl:pl-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-[540px] lg:max-w-[465px] lg:pb-3 xl:max-w-[520px]"
        >
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
            className="mb-3 sm:mb-4"
          />

          <div className="flex items-center gap-2.5">
            <MiniLotusCrest className="h-4 w-7 shrink-0 text-[#B88B4A]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8E6624] sm:text-[11.5px]">
              The Kashi Atelier &middot; Varanasi
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-gradient-to-r from-[#C49A55]/85 to-transparent sm:inline-block"
            />
          </div>

          <h1
            id="about-hero-heading"
            className="mt-2.5 font-serif tracking-[-0.02em] sm:mt-3"
          >
            <span className="block text-[clamp(2.15rem,4.1vw,3.55rem)] font-bold leading-[1.01] text-[#580E1B]">
              Rooted in Kashi.
            </span>
            <span className="mt-0.5 block text-[clamp(1.95rem,3.8vw,3.3rem)] font-semibold italic leading-[1.05] text-[#9E7129]">
              Crafted for Timeless
            </span>
            <span className="mt-0.5 flex items-end gap-3 text-[clamp(2.1rem,4vw,3.5rem)] font-bold italic leading-[1.02] text-[#580E1B]">
              <span>Brides.</span>
              <HeadlineGoldFlourishSvg className="mb-1.5 hidden h-5 w-32 shrink-0 sm:block lg:w-44" />
            </span>
          </h1>

          <p className="mt-3.5 max-w-[490px] text-[14px] leading-[1.64] text-[#3F2B23] sm:mt-4 sm:text-[14.5px]">
            Inspired by the heritage warmth of Indian weddings and
            Varanasi&apos;s timeless artistic traditions, we compose bridal,
            wedding, engagement, and festive mehndi with calm precision and
            effortless symmetry.
          </p>

          <p className="mt-2.5 max-w-[490px] text-[13.5px] leading-[1.62] text-[#5C4438] sm:text-[14px]">
            Instead of exaggerated promises or invented numbers, our focus stays
            grounded in honest consultations, skin-conscious preparation, and
            motifs harmonized to your Banarasi ensemble.
          </p>

          {/* Dual Sculpted CTAs (preserving exact existing routes) */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3.5">
            <Link
              href="/book-bridal-mehndi"
              className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#6C1826] to-[#4E0E19] px-4 py-2 text-[12.5px] font-medium text-white shadow-[0_12px_24px_-8px_rgba(94,21,32,0.5)] ring-1 ring-[#C9A263]/80 ring-offset-2 ring-offset-[#FAF1E4] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7A1C2C] hover:to-[#59111D] sm:min-h-[46px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-[14px]"
            >
              <Calendar className="h-3.5 w-3.5 text-gold-300 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Book Bridal Mehndi</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border-[1.25px] border-[#C69E60] bg-[#FFFBF4]/92 px-4 py-2 text-[12.5px] font-medium text-[#3A241C] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3E5CE] sm:min-h-[46px] sm:px-6 sm:py-2.5 sm:text-[14px]"
            >
              <span>Explore 10 Services</span>
            </Link>
          </div>

          {/* Frosted 3-Column Editorial Craft Highlights Bar */}
          <div
            aria-label="Studio craft highlights"
            className="mt-4 grid grid-cols-3 divide-x divide-gold-500/30 rounded-2xl border border-[#DFC7A2] bg-[#FFFBF4]/90 px-2 py-2.5 shadow-[0_10px_24px_-14px_rgba(92,62,28,0.18)] backdrop-blur-xs sm:mt-5 sm:max-w-[485px] sm:px-3"
          >
            {CRAFT_PILL_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.labelTop}-${item.labelBottom}`}
                  className="flex flex-col items-center justify-center gap-1.5 px-1.5 text-center sm:flex-row sm:gap-2.5 sm:px-2.5 sm:text-left"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#9E7129] sm:h-[18px] sm:w-[18px]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span className="text-[10.5px] font-medium leading-[1.25] text-[#432E27] sm:text-[12px]">
                    <span className="block">{item.labelTop}</span>
                    <span className="block">{item.labelBottom}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </Container>

      {/* MOBILE & TABLET (< lg): Edge-to-edge photorealistic Royal Kashi visual band */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-[2] mt-3 w-full lg:hidden"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8.8]">
          <Image
            src={ROYAL_KASHI_HERO_SRC}
            alt="Carved Mughal arch framing sunset Varanasi ghats, royal bridal mehndi hands, hanging antique brass lantern, brass henna powder bowl, glowing diya, rose petals, and Banarasi silk drapes"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[90%_center]"
          />
          {/* Soft top cream feather dissolving seamlessly from the typography area */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAF1E4] via-[#FAF1E4]/60 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
