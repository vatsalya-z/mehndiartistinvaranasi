"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Compass, Leaf, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import {
  FiligreeCorner,
  LotusDivider,
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { mediaAssets } from "@/config/media";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const CRAFT_STANDARDS = [
  {
    num: "01",
    tag: "Skin-First Care",
    title: "Skin-Conscious Preparation",
    description:
      "Henna preferences, skin sensitivities, and care guidance are discussed transparently well before your ceremony date.",
    image: mediaAssets.arabicMehndi,
    icon: Leaf,
  },
  {
    num: "02",
    tag: "Portrait Precision",
    title: "Architectural Symmetry",
    description:
      "Mirror-balanced palms, structured wrist bands, and clear spacing keep every motif crisp in daylight and bridal portraits.",
    image: mediaAssets.rajasthaniMehndi,
    icon: Compass,
  },
  {
    num: "03",
    tag: "Bespoke Framing",
    title: "Banarasi Ensemble Harmony",
    description:
      "Saree borders, lehenga zardozi, and heirloom jewellery inspire the rhythm of personalized bridal compositions.",
    image: mediaAssets.bridalMehndi,
    icon: Sparkles,
  },
  {
    num: "04",
    tag: "Home & Venue Calm",
    title: "Unhurried Event Pacing",
    description:
      "Seated scheduling adapts gracefully to home courtyards, heritage hotels, and multi-day wedding venues across Varanasi.",
    image: mediaAssets.weddingFamilyMehndi,
    icon: Clock,
  },
] as const;

/**
 * Interactive 3D Royal Craft Atelier Showcase replacing the plain vertical
 * list in Section 3 of `/about`. Reuses verified studio copy and existing
 * illustrative photography — zero invented statistics.
 */
export function CraftStandardsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const active = CRAFT_STANDARDS[activeIndex] ?? CRAFT_STANDARDS[0];

  return (
    <section
      aria-labelledby="craft-standards-heading"
      className="relative isolate overflow-hidden border-y border-gold-500/30 bg-gradient-to-b from-[#FFFBF4] via-[#FAF0E2] to-[#F4E6D2] py-12 sm:py-14 lg:py-16"
    >
      {/* Subtle architectural antique-gold mandala watermark */}
      <MandalaMedallion className="pointer-events-none absolute -right-28 top-1/2 h-[340px] w-[340px] -translate-y-1/2 text-gold-500/[0.13] sm:h-[460px] sm:w-[460px] lg:-right-20" />
      <MandalaMedallion className="pointer-events-none absolute -left-32 top-12 h-[260px] w-[260px] text-gold-500/[0.1] sm:h-[360px] sm:w-[360px]" />

      {/* Warm radial spotlight glow behind left arch stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 hidden h-[520px] w-[52%] -translate-y-1/2 rounded-full blur-3xl lg:block"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242, 212, 152, 0.36) 0%, transparent 72%)",
        }}
      />

      <Container className="relative z-10">
        {/* Centered Editorial Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <MiniLotusCrest className="mx-auto h-4 w-7 text-[#B88B4A]" />
          <div className="mx-auto mt-2 flex max-w-[300px] items-center justify-center gap-3">
            <span aria-hidden="true" className="gold-hairline-left h-px flex-1" />
            <p className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#8E6624]">
              The Anatomy of Our Craft
            </p>
            <span aria-hidden="true" className="gold-hairline-right h-px flex-1" />
          </div>

          <h2
            id="craft-standards-heading"
            className="mt-2 font-serif text-[clamp(2rem,3.6vw,2.95rem)] font-bold leading-[1.06] text-[#5E1520]"
          >
            Four Quiet Standards
            <em className="block font-medium italic text-[#9E7129]">
              Behind Every Line
            </em>
          </h2>

          <LotusDivider className="mx-auto my-3 h-4 w-48 text-gold-500" />
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#58443C] sm:text-[15px]">
            Hover or select each discipline to inspect how preparation, symmetry,
            attire harmony, and calm pacing shape every session.
          </p>
        </Reveal>

        {/* 12-Column Interactive Split Stage */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Layered 3D Royal Arch Photography Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[390px] lg:max-w-[420px]">
              {/* Back-layer peeking arch frame for subtle 3D physical depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 h-[92%] w-[94%] rotate-[2.2deg] rounded-b-[20px] rounded-t-[220px] border border-gold-500/45 bg-[#F2E2CA]/85 shadow-[0_18px_36px_-18px_rgba(92,62,28,0.22)] sm:-right-4 sm:-top-3"
              />

              <TiltCard3D maxTilt={4.5}>
                <div className="gold-bevel-frame relative rounded-b-[24px] rounded-t-[230px] p-[2.5px] shadow-[0_32px_62px_-20px_rgba(63,11,23,0.34)]">
                  <div className="relative aspect-[4/4.7] overflow-hidden rounded-b-[21.5px] rounded-t-[227px] border-2 border-ivory-50/75 bg-ivory-200">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active.num}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0.25, scale: 1.06 }
                        }
                        animate={{ opacity: 1, scale: 1.01 }}
                        exit={
                          prefersReducedMotion ? undefined : { opacity: 0.2, scale: 0.99 }
                        }
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={active.image.src}
                          alt={active.image.alt}
                          fill
                          sizes="(max-width: 1024px) 90vw, 420px"
                          style={{
                            objectPosition: active.image.objectPosition ?? "center",
                          }}
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Diagonal glass specular sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(125deg, rgba(255, 252, 244, 0.26) 0%, rgba(255, 252, 244, 0.05) 28%, transparent 50%)",
                      }}
                    />

                    {/* Bottom depth scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-maroon-950/55 via-maroon-950/15 to-transparent"
                    />

                    {/* Honest Illustrative badge */}
                    <span className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-300/55 bg-maroon-950/82 px-3.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold-300 shadow-xs backdrop-blur-sm">
                      Illustrative Preview
                    </span>
                  </div>
                </div>
              </TiltCard3D>

              {/* Floating Deep Burgundy & Gold Editorial Plaque */}
              <div
                aria-live="polite"
                className="relative z-20 mx-auto -mt-12 w-[90%] max-w-[340px] overflow-hidden rounded-2xl border border-gold-300/55 bg-maroon-950/94 px-5 py-4 text-center text-ivory-50 shadow-[0_22px_44px_-12px_rgba(41,6,14,0.48)] backdrop-blur-md"
              >
                <FiligreeCorner
                  position="top-left"
                  className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-gold-300/75"
                />
                <FiligreeCorner
                  position="bottom-right"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 text-gold-300/75"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.num}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p
                      data-testid="craft-plaque-meta"
                      className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300"
                    >
                      Standard {active.num} / 04 &middot; {active.tag}
                    </p>
                    <p
                      data-testid="craft-plaque-title"
                      className="mt-1 font-serif text-[22px] font-bold leading-tight text-ivory-50 sm:text-2xl"
                    >
                      {active.title}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Quick numeric selector pills for instant mobile tapping */}
              <div
                className="mt-4 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Select craft standard preview"
              >
                {CRAFT_STANDARDS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "inline-flex h-8 min-w-[40px] cursor-pointer items-center justify-center rounded-full border font-serif text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                        isActive
                          ? "border-gold-300/80 bg-maroon-800 text-gold-300 shadow-[0_6px_14px_-4px_rgba(63,11,23,0.4)]"
                          : "border-gold-500/45 bg-ivory-50/85 text-[#8E6624] hover:border-gold-500"
                      )}
                    >
                      {item.num}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-center text-[11px] tracking-[0.03em] text-ink-500">
                Illustrative licensed mehndi photography shown for design preview.
              </p>
            </div>
          </div>

          {/* RIGHT: 4 Sculpted Interactive Gold-Beveled Standard Cards */}
          <div className="lg:col-span-7">
            <div className="space-y-3.5 sm:space-y-4">
              {CRAFT_STANDARDS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.num}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:gap-5 sm:p-6",
                      isActive
                        ? "border-[#C49A55] bg-gradient-to-r from-[#FFFDF9] via-[#FFF9EE] to-[#F7E8D0] shadow-[0_20px_40px_-16px_rgba(63,11,23,0.22)]"
                        : "border-[#E2CBA6]/80 bg-[#FFFBF4]/76 hover:border-[#C49A55]/85 hover:bg-[#FFFDF9] hover:shadow-[0_12px_28px_-16px_rgba(63,11,23,0.16)]"
                    )}
                  >
                    {/* Animated active burgundy-to-gold vertical bar */}
                    {isActive ? (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "activeCraftAccentBar"
                        }
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-y-3 left-0 w-1.5 rounded-r-full bg-gradient-to-b from-[#651421] via-[#9E7129] to-[#E5C78E]"
                      />
                    ) : null}

                    {/* Circular Icon Medallion */}
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-12 sm:w-12",
                        isActive
                          ? "maroon-pill-gradient border-gold-300/75 text-gold-300 shadow-[0_8px_18px_-6px_rgba(63,11,23,0.45)]"
                          : "border-gold-500/45 bg-ivory-100 text-[#9E7129] group-hover:border-gold-500"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
                            isActive
                              ? "border-gold-300/50 bg-maroon-800 text-gold-300"
                              : "border-gold-500/35 bg-ivory-50 text-[#8E6624]"
                          )}
                        >
                          {item.tag}
                        </span>
                        <span
                          className={cn(
                            "font-serif text-[26px] font-bold leading-none transition-colors sm:text-[30px]",
                            isActive ? "text-[#5E1520]" : "text-[#C49A55]/85"
                          )}
                        >
                          {item.num}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#3F0B17] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#58443C]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Subtle Bottom Consultation CTA Row */}
            <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-gold-500/30 pt-5 sm:flex-row sm:items-center">
              <p className="font-serif text-base italic text-[#5E1520] sm:text-lg">
                Curious how these standards shape your wedding session?
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/book-bridal-mehndi"
                  className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#5E1520] transition-colors hover:text-[#9E7129]"
                >
                  <span>Plan Your Consultation</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/services"
                  className="border-b border-gold-500/60 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E6624] transition-colors hover:border-[#5E1520] hover:text-[#5E1520]"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
