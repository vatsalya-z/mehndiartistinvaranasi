"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState, type MouseEvent } from "react";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  FiligreeCorner,
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import {
  BreadcrumbNavigation,
  type BreadcrumbItem,
} from "@/components/services/BreadcrumbNavigation";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import type { ServicePageData } from "@/data/services";
import { motion as motionTokens } from "@/design-system/tokens";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface ServiceHeroProps {
  service: ServicePageData;
  breadcrumbs: BreadcrumbItem[];
}

export function ServiceHero({ service, breadcrumbs }: ServiceHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const { heroStyle } = service.theme;

  const isRoyal = heroStyle === "bridal-royal";
  const isHeritage = heroStyle === "heritage-framed";
  const isAiry = heroStyle === "editorial-airy";

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setParallax({ x: nx * 12, y: ny * 8 });
    },
    [prefersReducedMotion]
  );

  return (
    <section
      aria-labelledby="service-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className={cn(
        "relative isolate overflow-hidden border-b border-gold-500/30 pb-14 pt-6 sm:pb-18 sm:pt-8 lg:pb-22 lg:pt-10",
        isRoyal && "bg-maroon-radial text-ivory-50",
        isHeritage && "hero-ivory-glow text-ink-900",
        isAiry && "bg-ivory-50 text-ink-900",
        heroStyle === "festive-warm" && "bg-ivory-radial text-ink-900"
      )}
    >
      {isRoyal ? (
        <>
          <MandalaMedallion className="animate-mandala-slow pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-gold-300/20 lg:h-[26rem] lg:w-[26rem]" />
          <div aria-hidden="true" className="gold-hairline absolute inset-x-0 bottom-0 h-px" />
        </>
      ) : (
        <>
          <CornerRibbonOrnament
            corner="top-left"
            className={cn(
              "absolute -left-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32",
              isAiry && "opacity-65"
            )}
          />
          <CornerRibbonOrnament
            corner="top-right"
            className={cn(
              "absolute -right-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32",
              isAiry && "opacity-65"
            )}
          />
          <MandalaMedallion className="animate-ornament-drift pointer-events-none absolute -left-24 bottom-0 h-60 w-60 text-gold-500/18" />
        </>
      )}

      <Container className="relative z-10">
        <BreadcrumbNavigation
          items={breadcrumbs}
          tone={isRoyal ? "maroon" : "ivory"}
          className="mb-6 sm:mb-8"
        />

        <div
          className={cn(
            "grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12",
            isAiry && "lg:items-center"
          )}
        >
          {/* Copy column */}
          <div
            className={cn(
              "lg:col-span-6",
              isHeritage && "lg:order-2",
              isAiry && "lg:col-span-7"
            )}
          >
            <div className="inline-flex items-center gap-2">
              <MiniLotusCrest
                className={cn("h-4 w-7", isRoyal ? "text-gold-300" : "text-gold-600")}
              />
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.2em]",
                  isRoyal ? "text-gold-300" : "text-gold-700"
                )}
              >
                {service.heroEyebrow}
              </span>
            </div>

            <motion.h1
              id="service-hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionTokens.durations.slow,
                ease: motionTokens.easings.luxury,
              }}
              className={cn(
                "mt-4 font-serif text-[clamp(2.05rem,4.5vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.02em]",
                isRoyal ? "text-ivory-50" : "text-maroon-800"
              )}
            >
              {service.h1}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionTokens.durations.base,
                delay: 0.14,
                ease: motionTokens.easings.luxury,
              }}
              className={cn(
                "mt-4 max-w-xl text-sm leading-relaxed sm:text-base lg:text-[17px]",
                isRoyal ? "text-ivory-100/85" : "text-ink-700"
              )}
            >
              {service.heroSubtitle}
            </motion.p>

            {service.materialNote ? (
              <p className="mt-4 max-w-xl rounded-xl border border-gold-500/45 bg-gold-100/80 px-4 py-2.5 text-xs leading-relaxed text-maroon-900">
                {service.materialNote}
              </p>
            ) : null}

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionTokens.durations.base,
                delay: 0.24,
                ease: motionTokens.easings.luxury,
              }}
              className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <WhatsAppBookingButton
                serviceLabel={service.name}
                message={service.whatsappMessage}
                variant={isRoyal ? "ivory-gold" : "maroon-gold"}
              />

              <a
                href="#designs"
                className={cn(
                  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-[13.5px] font-semibold transition-colors",
                  isRoyal
                    ? "border-gold-300/55 bg-white/8 text-gold-300 hover:bg-white/15"
                    : "border-gold-500/65 bg-ivory-50 text-maroon-900 hover:bg-gold-100"
                )}
              >
                <span>Explore Designs</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Visual column */}
          <div
            className={cn(
              "lg:col-span-6",
              isHeritage && "lg:order-1",
              isAiry && "lg:col-span-5"
            )}
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, clipPath: "inset(6% 0% 0% 0% round 20px)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 20px)" }}
              transition={{
                duration: motionTokens.durations.cinematic,
                ease: motionTokens.easings.luxury,
              }}
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`,
                transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative mx-auto max-w-lg"
            >
              <div
                className={cn(
                  "gold-bevel-frame p-[2.5px] shadow-[var(--shadow-maroon-panel)]",
                  isRoyal || isHeritage ? "rounded-t-[160px] rounded-b-2xl" : "rounded-3xl"
                )}
              >
                <div
                  className={cn(
                    "relative overflow-hidden bg-ivory-200",
                    isRoyal || isHeritage
                      ? "aspect-[4/3.6] rounded-t-[157px] rounded-b-[14px]"
                      : "aspect-[4/3.3] rounded-[22px]"
                  )}
                >
                  <Image
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    style={{ objectPosition: service.heroImage.objectPosition ?? "center" }}
                    className="object-cover"
                  />
                </div>
              </div>

              {isHeritage ? (
                <>
                  <FiligreeCorner
                    position="bottom-left"
                    className="absolute -bottom-3 -left-3 h-7 w-7 text-gold-600"
                  />
                  <FiligreeCorner
                    position="bottom-right"
                    className="absolute -bottom-3 -right-3 h-7 w-7 text-gold-600"
                  />
                </>
              ) : null}

              <p
                className={cn(
                  "relative z-10 mt-5 text-center text-[11px]",
                  isRoyal ? "text-gold-300/80" : "text-ink-500"
                )}
              >
                {service.heroImage.creditLabel}
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
