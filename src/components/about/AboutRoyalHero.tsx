"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Calendar, Flower2, Landmark, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import {
  HeadlineGoldFlourishSvg,
  KashiSkylineSketchSvg,
} from "@/components/about/AboutRoyalOrnaments";
import { Container } from "@/components/layout/Container";
import {
  LotusDivider,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const CRAFT_PILL_ITEMS = [
  { labelTop: "Natural", labelBottom: "Henna Focus", icon: Leaf },
  { labelTop: "Custom", labelBottom: "Bridal Motifs", icon: Flower2 },
  { labelTop: "Home &", labelBottom: "Venue Visits", icon: Landmark },
] as const;

const ROYAL_KASHI_HERO_SRC = "/images/about/royal-kashi-editorial-hero.jpg";
const ROYAL_KASHI_MOBILE_HERO_SRC = "/images/about/royal-kashi-mobile-hero.jpg";

/**
 * Royal Kashi Editorial About Page Hero.
 * - Desktop (`lg+`): 100% preserved widescreen photorealistic Royal Kashi scene.
 * - Mobile & Tablet (`< lg`): Dedicated full-bleed portrait editorial composition
 *   matching the approved mobile reference with curved burgundy-gold transition wave.
 */
export function AboutRoyalHero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const mobileSectionRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 85, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 85, damping: 24 });

  // Restrained desktop mouse parallax
  const sceneX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const sceneY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  // Restrained mobile scroll parallax
  const { scrollYProgress } = useScroll({
    target: mobileSectionRef,
    offset: ["start start", "end start"],
  });
  const mobileImgY = useTransform(scrollYProgress, [0, 1], [0, 26]);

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
      className="relative isolate overflow-hidden border-b border-gold-500/35 bg-[#FAF1E4] lg:flex lg:min-h-[555px] lg:items-center lg:py-8 xl:min-h-[595px] xl:py-9"
    >
      {/* ===================== DESKTOP (lg+): 100% UNTOUCHED ===================== */}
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

        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[44%]"
          style={{
            background:
              "linear-gradient(90deg, #FAF1E4 0%, #FAF1E4 74%, rgba(250, 241, 228, 0.72) 88%, transparent 100%)",
          }}
        />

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

      <KashiSkylineSketchSvg className="pointer-events-none absolute bottom-0 left-0 z-[5] hidden w-[235px] opacity-65 lg:block xl:w-[285px]" />

      {/* Desktop Left Editorial Column */}
      <Container className="relative z-10 hidden lg:block lg:pl-14 xl:pl-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-[465px] pb-3 xl:max-w-[520px]"
        >
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
            className="mb-4"
          />

          <div className="flex items-center gap-2.5">
            <MiniLotusCrest className="h-4 w-7 shrink-0 text-[#B88B4A]" />
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#8E6624]">
              The Kashi Atelier &middot; Varanasi
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-px w-16 bg-gradient-to-r from-[#C49A55]/85 to-transparent"
            />
          </div>

          <h1
            id="about-hero-heading"
            className="mt-3 font-serif tracking-[-0.02em]"
          >
            <span className="block text-[clamp(2.15rem,4.1vw,3.55rem)] font-bold leading-[1.01] text-[#580E1B]">
              Rooted in Kashi.
            </span>
            <span className="mt-0.5 block text-[clamp(1.95rem,3.8vw,3.3rem)] font-semibold italic leading-[1.05] text-[#9E7129]">
              Crafted for Timeless
            </span>
            <span className="mt-0.5 flex items-end gap-3 text-[clamp(2.1rem,4vw,3.5rem)] font-bold italic leading-[1.02] text-[#580E1B]">
              <span>Brides.</span>
              <HeadlineGoldFlourishSvg className="mb-1.5 h-5 w-44 shrink-0" />
            </span>
          </h1>

          <p className="mt-4 max-w-[490px] text-[14.5px] leading-[1.64] text-[#3F2B23]">
            Inspired by the heritage warmth of Indian weddings and
            Varanasi&apos;s timeless artistic traditions, we compose bridal,
            wedding, engagement, and festive mehndi with calm precision and
            effortless symmetry.
          </p>

          <p className="mt-2.5 max-w-[490px] text-[14px] leading-[1.62] text-[#5C4438]">
            Instead of exaggerated promises or invented numbers, our focus stays
            grounded in honest consultations, skin-conscious preparation, and
            motifs harmonized to your Banarasi ensemble.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3.5">
            <Link
              href="/book-bridal-mehndi"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#6C1826] to-[#4E0E19] px-6 py-2.5 text-[14px] font-medium text-white shadow-[0_12px_24px_-8px_rgba(94,21,32,0.5)] ring-1 ring-[#C9A263]/80 ring-offset-2 ring-offset-[#FAF1E4] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7A1C2C] hover:to-[#59111D]"
            >
              <Calendar className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>Book Bridal Mehndi</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.25px] border-[#C69E60] bg-[#FFFBF4]/92 px-6 py-2.5 text-[14px] font-medium text-[#3A241C] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3E5CE]"
            >
              <span>Explore 10 Services</span>
            </Link>
          </div>

          <div
            aria-label="Studio craft highlights"
            className="mt-5 grid max-w-[485px] grid-cols-3 divide-x divide-gold-500/30 rounded-2xl border border-[#DFC7A2] bg-[#FFFBF4]/90 px-3 py-2.5 shadow-[0_10px_24px_-14px_rgba(92,62,28,0.18)] backdrop-blur-xs"
          >
            {CRAFT_PILL_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.labelTop}-${item.labelBottom}`}
                  className="flex items-center justify-center gap-2.5 px-2.5 text-left"
                >
                  <Icon
                    className="h-[18px] w-[18px] shrink-0 text-[#9E7129]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span className="text-[12px] font-medium leading-[1.25] text-[#432E27]">
                    <span className="block">{item.labelTop}</span>
                    <span className="block">{item.labelBottom}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </Container>

      {/* ===================== MOBILE & TABLET (< lg): ROYAL KASHI EDITORIAL REFERENCE ===================== */}
      <div
        ref={mobileSectionRef}
        className="relative isolate min-h-[590px] overflow-hidden bg-[#FAF1E4] pb-14 pt-5 sm:min-h-[640px] sm:pb-16 sm:pt-7 lg:hidden"
      >
        {/* Full-bleed Portrait Photorealistic Visual Layer with Cinematic Reveal & Scroll Parallax */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { y: mobileImgY }}
          className="pointer-events-none absolute inset-0 z-[1]"
        >
          <Image
            src={ROYAL_KASHI_MOBILE_HERO_SRC}
            alt="Carved Mughal arch framing sunset Varanasi ghats, royal bridal mehndi hand, hanging brass lantern, henna powder bowl, crimson hibiscus flower, and Banarasi silk drape"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[76%_bottom] sm:object-[88%_bottom]"
          />

          {/* Soft seamless ivory contrast veil protecting left editorial column */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[68%] sm:w-[58%]"
            style={{
              background:
                "linear-gradient(90deg, #FAF1E4 0%, #FAF1E4 68%, rgba(250, 241, 228, 0.88) 82%, transparent 100%)",
            }}
          />
        </motion.div>

        {/* Left Live HTML Typography & Controls */}
        <div className="relative z-10 max-w-[57%] pl-4 pr-0 min-[390px]:max-w-[57%] sm:max-w-[52%] sm:pl-6">
          <BreadcrumbNavigation
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
            className="mb-3.5 text-[11px]"
          />

          <div className="flex items-center gap-1.5">
            <MiniLotusCrest className="h-3 w-5 shrink-0 text-[#B88B4A] sm:h-3.5 sm:w-6" />
            <span className="whitespace-nowrap text-[7.5px] font-semibold uppercase tracking-[0.1em] text-[#8E6624] min-[390px]:text-[8.5px] sm:text-[10.5px] sm:tracking-[0.14em]">
              The Kashi Atelier &middot; Varanasi
            </span>
          </div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-serif tracking-[-0.02em]"
          >
            <span className="block text-[clamp(1.52rem,6.5vw,2.65rem)] font-bold leading-[1.03] text-[#580E1B]">
              Rooted in Kashi.
            </span>
            <span className="mt-0.5 block text-[clamp(1.42rem,6vw,2.4rem)] font-medium italic leading-[1.04] text-[#9E7129]">
              Crafted for
            </span>
            <span className="block text-[clamp(1.42rem,6vw,2.4rem)] font-medium italic leading-[1.04] text-[#9E7129]">
              Timeless Brides.
            </span>
          </motion.h1>

          <LotusDivider className="my-2 h-3.5 w-28 text-gold-500/80 sm:w-40" />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11.5px] leading-[1.52] text-[#3F2B23] min-[390px]:text-[12px] sm:text-[14px]"
          >
            Inspired by the heritage warmth of Indian weddings and
            Varanasi&apos;s timeless artistic traditions, we compose bridal,
            wedding, engagement, and festive mehndi with calm precision and
            effortless symmetry.
          </motion.p>

          {/* Stacked Sculpted CTAs preserving exact destinations */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex max-w-[196px] flex-col gap-2.5 min-[390px]:max-w-[208px] sm:max-w-[250px]"
          >
            <Link
              href="/book-bridal-mehndi"
              className="maroon-pill-gradient inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-[#D8B574]/80 px-3.5 py-2 text-[11.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(94,21,32,0.5)] min-[390px]:text-[12px]"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-300" aria-hidden="true" />
              <span>Book Bridal Mehndi</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border-[1.25px] border-[#C69E60] bg-[#FFFBF4]/92 px-3.5 py-2 text-[11.5px] font-semibold text-[#3A241C] shadow-xs min-[390px]:text-[12px]"
            >
              Explore 10 Services
            </Link>
          </motion.div>
        </div>

        {/* Lower-Left Frosted Craft Highlights Bar (clear of bottom-right henna bowl) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Studio craft highlights"
          className="relative z-10 ml-4 mt-5 grid max-w-[238px] grid-cols-3 divide-x divide-gold-500/30 rounded-2xl border border-[#DFC7A2] bg-[#FFFBF4]/92 px-1 py-2.5 shadow-[0_12px_26px_-14px_rgba(63,11,23,0.22)] backdrop-blur-xs min-[390px]:max-w-[260px] sm:ml-6 sm:max-w-[330px]"
        >
          {CRAFT_PILL_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`mob-${item.labelTop}-${item.labelBottom}`}
                className="flex flex-col items-center justify-start gap-1 px-1 text-center"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#9E7129]"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span className="text-[9px] font-semibold leading-[1.22] text-[#432E27] min-[390px]:text-[9.5px] sm:text-[10.5px]">
                  <span className="block">{item.labelTop}</span>
                  <span className="block">{item.labelBottom}</span>
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Seamless Curved Deep Burgundy & Champagne-Gold Transition Wave into Section 3 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 430 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-12 w-full"
        >
          <defs>
            <linearGradient id="about-mob-hero-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B1323" />
              <stop offset="50%" stopColor="#420813" />
              <stop offset="100%" stopColor="#6B1323" />
            </linearGradient>
          </defs>
          <path
            d="M0 4 Q108 54 215 44 Q322 34 430 4 L430 56 L0 56 Z"
            fill="url(#about-mob-hero-wave)"
          />
          <path
            d="M0 4 Q108 54 215 44 Q322 34 430 4"
            fill="none"
            stroke="#D9B166"
            strokeWidth="2.2"
          />
        </svg>
      </div>
    </section>
  );
}
