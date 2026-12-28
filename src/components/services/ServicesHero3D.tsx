"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Box, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";
import { Services3DBackdrop } from "@/components/services/Services3DBackdrop";
import type { ServiceCatalogItem } from "@/components/services/servicesCatalogTypes";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface ServicesHero3DProps {
  featuredServices: ServiceCatalogItem[];
}

/**
 * Interactive 3D Spatial Hero ("The Signature Mehndi Atelier").
 * Distinct from Home's Kashi Jaali arch and About's minimal vertical rail.
 */
export function ServicesHero3D({ featuredServices }: ServicesHero3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const count = featuredServices.length;
  const activeService = featuredServices[activeIndex] ?? featuredServices[0];
  const leftIndex = (activeIndex + count - 1) % count;
  const rightIndex = (activeIndex + 1) % count;
  const leftService = featuredServices[leftIndex] ?? activeService;
  const rightService = featuredServices[rightIndex] ?? activeService;

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(px);
    pointerY.set(py);
  };

  const handleStageMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  if (!activeService) return null;

  return (
    <section
      aria-labelledby="services-hub-heading"
      className="hero-golden-hour-bg relative isolate overflow-hidden border-b border-gold-500/40 py-8 sm:py-12 lg:flex lg:min-h-[760px] lg:items-center lg:py-14"
    >
      <Services3DBackdrop />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <BreadcrumbNavigation
              items={[{ label: "Home", href: "/" }, { label: "Services" }]}
              className="mb-5 lg:mb-6"
            />

            <div className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
              <MiniLotusCrest className="h-3.5 w-6 shrink-0 text-gold-600" />
              <span>Varanasi Atelier · 10 Signature Disciplines</span>
              <span
                aria-hidden="true"
                className="hidden h-px w-8 bg-gradient-to-r from-gold-500/80 to-transparent xl:block"
              />
            </div>

            <h1
              id="services-hub-heading"
              className="font-serif text-[clamp(2.45rem,4.4vw,3.85rem)] font-bold leading-[1.02] tracking-[-0.015em] text-maroon-900"
            >
              <span className="block lg:whitespace-nowrap">Ten Signature Styles.</span>
              <em className="mt-0.5 block font-medium italic text-maroon-700 lg:whitespace-nowrap">
                One Timeless Craft.
              </em>
            </h1>

            <p className="mt-5 max-w-[470px] text-[15px] leading-[1.72] text-ink-700 sm:text-[15.5px]">
              From heirloom full-hand bridal compositions to airy Arabic vines and festive
              family gatherings, explore ten mehndi traditions crafted with natural henna
              across Varanasi.
            </p>

            {/* Primary Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/book-bridal-mehndi"
                className="gold-bevel-frame inline-flex rounded-full p-[1.5px] shadow-[0_12px_28px_-10px_rgba(63,11,23,0.38)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              >
                <span className="maroon-pill-gradient inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-ivory-50">
                  Book Bridal Mehndi
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/wedding-enquiry"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold-500/65 bg-ivory-50/85 px-6 py-2.5 text-[13px] font-semibold text-maroon-900 shadow-[0_8px_20px_-10px_rgba(101,20,33,0.16)] transition-colors hover:bg-gold-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              >
                Wedding &amp; Family Enquiry
              </Link>
            </div>

            {/* Interactive 3D Stage Switcher Pills */}
            <div className="mt-8 lg:mt-9">
              <p className="mb-2.5 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                <Box className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                <span>Interactive 3D Stage · Move cursor or select a style</span>
              </p>
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Preview featured mehndi style in 3D stage"
              >
                {featuredServices.map((svc, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                        isActive
                          ? "border-gold-300/75 bg-maroon-800 text-ivory-50 shadow-[0_8px_20px_-6px_rgba(63,11,23,0.36)]"
                          : "border-gold-500/42 bg-ivory-50/80 text-ink-700 hover:border-gold-500/75 hover:bg-ivory-50"
                      )}
                    >
                      <span
                        className={cn(
                          "font-serif text-[13px] font-bold",
                          isActive ? "text-gold-300" : "text-gold-700"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span>{svc.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right True 3D Floating Perspective Showcase Stage */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative mx-auto flex h-[430px] max-w-[680px] items-center justify-center sm:h-[540px] lg:h-[600px]"
              style={{ perspective: "1400px" }}
            >
              {/* Floating Top-Right Interactive Pill */}
              <div className="absolute right-1 top-1 z-30 inline-flex items-center gap-1.5 rounded-full border border-gold-500/55 bg-ivory-50/88 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-maroon-900 shadow-[0_12px_30px_-10px_rgba(63,11,23,0.2)] backdrop-blur-md sm:right-3 sm:top-5">
                <Sparkles className="h-3 w-3 text-gold-600" aria-hidden="true" />
                <span>3D Interactive Showcase</span>
              </div>

              {/* Elliptical Golden-Hour Floor Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 z-[1] h-12 w-[82%] -translate-x-1/2 rounded-full blur-md sm:bottom-6"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(63, 11, 23, 0.24) 0%, rgba(142, 102, 36, 0.14) 42%, transparent 72%)",
                }}
              />

              {/* Mouse-Reactive 3D Stage Plane */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? { transformStyle: "preserve-3d" }
                    : {
                        rotateY: stageRotateY,
                        rotateX: stageRotateX,
                        transformStyle: "preserve-3d",
                      }
                }
                className="relative flex h-full w-full items-center justify-center"
              >
                {/* Left Receding Arch Card (sm+) */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(leftIndex)}
                  aria-label={`Preview ${leftService.name} in 3D stage`}
                  style={{
                    transform:
                      "translateY(-4%) rotateY(22deg) rotateZ(-4deg) translateZ(-70px)",
                  }}
                  className="group absolute left-0 z-[4] hidden h-[330px] w-[215px] cursor-pointer overflow-hidden rounded-t-[110px] rounded-b-[20px] p-[4px] opacity-90 shadow-[0_28px_52px_-12px_rgba(41,6,14,0.24)] transition-opacity duration-300 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:block lg:left-2 lg:h-[360px] lg:w-[235px]"
                >
                  <span className="gold-bevel-frame absolute inset-0 rounded-[inherit]" />
                  <span className="relative block h-full w-full overflow-hidden rounded-t-[106px] rounded-b-[16px] bg-ivory-200">
                    <Image
                      src={leftService.heroImage.src}
                      alt={leftService.heroImage.alt}
                      fill
                      sizes="240px"
                      style={{
                        objectPosition: leftService.heroImage.objectPosition ?? "center",
                      }}
                      className="object-cover brightness-[0.96] saturate-[0.92] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/75 via-transparent to-ivory-50/15" />
                    <span className="absolute bottom-[92px] left-3.5 max-w-[115px] text-left text-ivory-50">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                        {leftService.indexLabel}
                      </span>
                      <span className="block font-serif text-[20px] font-bold leading-tight">
                        {leftService.shortName}
                      </span>
                    </span>
                  </span>
                </button>

                {/* Right Receding Arch Card (sm+) */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(rightIndex)}
                  aria-label={`Preview ${rightService.name} in 3D stage`}
                  style={{
                    transform:
                      "translateY(-2%) rotateY(-22deg) rotateZ(4deg) translateZ(-70px)",
                  }}
                  className="group absolute right-0 z-[4] hidden h-[330px] w-[215px] cursor-pointer overflow-hidden rounded-t-[110px] rounded-b-[20px] p-[4px] opacity-90 shadow-[0_28px_52px_-12px_rgba(41,6,14,0.24)] transition-opacity duration-300 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:block lg:right-2 lg:h-[360px] lg:w-[235px]"
                >
                  <span className="gold-bevel-frame absolute inset-0 rounded-[inherit]" />
                  <span className="relative block h-full w-full overflow-hidden rounded-t-[106px] rounded-b-[16px] bg-ivory-200">
                    <Image
                      src={rightService.heroImage.src}
                      alt={rightService.heroImage.alt}
                      fill
                      sizes="240px"
                      style={{
                        objectPosition: rightService.heroImage.objectPosition ?? "center",
                      }}
                      className="object-cover brightness-[0.96] saturate-[0.92] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/75 via-transparent to-ivory-50/15" />
                    <span className="absolute bottom-[92px] right-3.5 max-w-[115px] text-right text-ivory-50">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                        {rightService.indexLabel}
                      </span>
                      <span className="block font-serif text-[20px] font-bold leading-tight">
                        {rightService.shortName}
                      </span>
                    </span>
                  </span>
                </button>

                {/* Center Active Portrait Arch Card */}
                <div
                  style={{
                    transform: "translateZ(40px)",
                  }}
                  className="gold-bevel-frame relative z-10 h-[360px] w-[262px] rounded-t-[140px] rounded-b-[24px] p-[6px] shadow-[0_36px_78px_-14px_rgba(41,6,14,0.32),0_14px_26px_-10px_rgba(142,102,36,0.22)] sm:h-[455px] sm:w-[322px] sm:rounded-t-[165px] sm:p-[7px] lg:h-[488px] lg:w-[342px] lg:rounded-t-[175px]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-t-[134px] rounded-b-[18px] border-2 border-ivory-50/75 bg-ivory-200 sm:rounded-t-[158px] lg:rounded-t-[168px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeService.slug}
                        initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.07 }}
                        animate={{ opacity: 1, scale: 1.02 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0.2, scale: 0.98 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={activeService.heroImage.src}
                          alt={activeService.heroImage.alt}
                          fill
                          priority
                          sizes="(max-width: 640px) 270px, 350px"
                          style={{
                            objectPosition:
                              activeService.heroImage.objectPosition ?? "center 35%",
                          }}
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Specular glass reflection sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(125deg, rgba(255, 253, 245, 0.32) 0%, rgba(255, 253, 245, 0.08) 26%, transparent 48%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/45 via-transparent to-transparent"
                    />
                    <span className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-300/55 bg-maroon-950/80 px-3.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold-300 shadow-[0_6px_16px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:top-6">
                      Illustrative Preview
                    </span>
                  </div>
                </div>

                {/* Floating 3D Elevated Glass Plaque (Bottom Left) */}
                <div
                  style={{ transform: "translateZ(120px)" }}
                  className="absolute bottom-1 left-1/2 z-30 w-[238px] -translate-x-1/2 rounded-[18px] border border-gold-500/65 bg-ivory-50/94 px-4 py-3.5 shadow-[0_26px_50px_-10px_rgba(41,6,14,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:bottom-6 sm:left-4 sm:w-[248px] sm:translate-x-0 sm:px-5 sm:py-4 lg:bottom-7 lg:left-6"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.slug}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-gold-700">
                        {activeService.indexLabel} · {activeService.categoryLabel}
                      </p>
                      <p className="mt-0.5 font-serif text-[24px] font-bold leading-[1.06] text-maroon-900 sm:text-[26px]">
                        {activeService.name}
                      </p>
                      <Link
                        href={activeService.path}
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-800 transition-colors hover:text-gold-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                      >
                        Explore Style
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Floating Dark Velvet Micro-Plaque (Bottom Right on sm+) */}
                <div
                  style={{ transform: "translateZ(110px)" }}
                  className="absolute bottom-8 right-2 z-30 hidden rounded-[14px] border border-gold-300/58 bg-maroon-900/94 px-4 py-3 text-ivory-50 shadow-[0_22px_44px_-8px_rgba(41,6,14,0.34)] backdrop-blur-md sm:block lg:bottom-9 lg:right-4"
                >
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    {prefersReducedMotion ? "Spatial Layout" : "WebGL Depth Engine"}
                  </p>
                  <p className="mt-0.5 font-serif text-[18px] font-semibold leading-tight">
                    {prefersReducedMotion ? "Handcrafted Artistry" : "360° Light Parallax"}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
