"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import {
  SERVICE_FILTER_TABS,
  type ServiceCatalogItem,
  type ServiceFilterGroup,
} from "@/components/services/servicesCatalogTypes";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface ServicesExplorer3DProps {
  services: ServiceCatalogItem[];
}

const BRIDAL_SLUG = "bridal-mehndi-design-varanasi";

/**
 * Interactive 3D filterable service catalogue.
 * Defaults to "all" so all 10 service links are SSR-rendered and crawlable.
 */
export function ServicesExplorer3D({ services }: ServicesExplorer3DProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilterGroup>("all");
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredServices =
    activeFilter === "all"
      ? services
      : services.filter((svc) => svc.group === activeFilter);

  const spotlightService = filteredServices.find((svc) => svc.slug === BRIDAL_SLUG);
  const gridServices = spotlightService
    ? filteredServices.filter((svc) => svc.slug !== BRIDAL_SLUG)
    : filteredServices;

  return (
    <section
      id="services-catalogue"
      aria-labelledby="catalogue-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{
        background:
          "radial-gradient(ellipse 60% 40% at 15% 15%, rgba(229, 199, 142, 0.18), transparent 70%), radial-gradient(ellipse 50% 40% at 85% 80%, rgba(196, 154, 85, 0.14), transparent 70%), linear-gradient(180deg, #FFFBF5 0%, #FAF0E2 55%, #FFF7EB 100%)",
      }}
    >
      <Container>
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <MiniLotusCrest className="mx-auto h-5 w-9 text-gold-600" />
          <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
            Curated Repertoire
          </p>
          <h2
            id="catalogue-heading"
            className="mt-1.5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] text-maroon-900"
          >
            Explore Our <em className="font-medium italic text-maroon-700">Ten Mehndi Styles</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-[15px]">
            Filter by celebration type or hover any card to experience layered 3D perspective
            depth, golden light sheen, and dedicated style guides.
          </p>
        </div>

        {/* Animated Category Filter Pill Bar */}
        <div
          role="group"
          aria-label="Filter mehndi services by category"
          className="mt-8 mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:mb-12"
        >
          {SERVICE_FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={cn(
                  "relative inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border px-5 py-2 text-[12.5px] font-semibold tracking-[0.03em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                  isActive
                    ? "border-gold-300/70 text-ivory-50"
                    : "border-gold-500/42 bg-ivory-50/88 text-ink-700 shadow-[0_4px_12px_rgba(63,11,23,0.04)] hover:border-gold-500/75 hover:text-maroon-900"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "servicesFilterActivePill"}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="maroon-pill-gradient absolute inset-0 rounded-full shadow-[0_10px_24px_-6px_rgba(63,11,23,0.34)]"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Wide Spotlight 3D Card (01 Bridal Mehndi) */}
        {spotlightService ? (
          <Reveal className="mb-8 sm:mb-10">
            <TiltCard3D maxTilt={3.2}>
              <article className="gold-bevel-frame overflow-hidden rounded-[26px] p-[1.5px] shadow-[0_28px_60px_-18px_rgba(41,6,14,0.2)]">
                <div className="grid grid-cols-1 overflow-hidden rounded-[24.5px] bg-gradient-to-br from-ivory-50 to-ivory-200 lg:grid-cols-[1.06fr_1fr]">
                  <Link
                    href={spotlightService.path}
                    className="group relative block min-h-[270px] overflow-hidden bg-ivory-200 sm:min-h-[340px] lg:min-h-[390px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-500"
                  >
                    <Image
                      src={spotlightService.heroImage.src}
                      alt={spotlightService.heroImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 54vw"
                      style={{
                        objectPosition:
                          spotlightService.heroImage.objectPosition ?? "center 38%",
                      }}
                      className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ivory-50/20 via-transparent to-maroon-950/15"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-gold-300/65 bg-maroon-950/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-300 backdrop-blur-sm sm:left-5 sm:top-5">
                      Signature Spotlight · {spotlightService.indexLabel}
                    </span>
                    <span className="absolute bottom-4 left-4 rounded-full border border-gold-300/50 bg-maroon-950/82 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-gold-300 sm:bottom-5 sm:left-5">
                      Illustrative
                    </span>
                  </Link>

                  <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3.5 rounded-[16px] border border-gold-500/26"
                    />
                    <div className="relative z-10">
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-700">
                        {spotlightService.indexLabel} · {spotlightService.categoryLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.03] text-maroon-900">
                        {spotlightService.name}
                      </h3>
                      <p className="mt-3.5 text-sm leading-[1.72] text-ink-700 sm:text-[15px]">
                        {spotlightService.heroSubtitle}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {spotlightService.variationTitles.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-gold-500/45 bg-ivory-50/90 px-3 py-1 text-[11px] font-semibold text-maroon-900"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-5">
                        <Link
                          href={spotlightService.path}
                          className="gold-bevel-frame inline-flex rounded-full p-[1.5px] shadow-[0_10px_24px_-8px_rgba(63,11,23,0.36)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                        >
                          <span className="maroon-pill-gradient inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-[12.5px] font-semibold tracking-[0.03em] text-ivory-50">
                            Explore {spotlightService.name}
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                        <Link
                          href="/book-bridal-mehndi"
                          className="border-b border-gold-500/75 pb-0.5 text-xs font-bold uppercase tracking-[0.14em] text-maroon-800 transition-colors hover:border-maroon-800 hover:text-gold-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
                        >
                          Book Bridal Date
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard3D>
          </Reveal>
        ) : null}

        {/* 3-Column Spatial 3D Depth Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {gridServices.map((service, idx) => (
            <Reveal key={service.slug} delay={(idx % 3) * 0.05} className="h-full">
              <TiltCard3D maxTilt={6.5} className="h-full">
                <Link
                  href={service.path}
                  className="gold-bevel-frame group block h-full rounded-[22px] p-[1.5px] shadow-[0_18px_40px_-14px_rgba(41,6,14,0.14)] transition-shadow duration-300 hover:shadow-[0_28px_56px_-14px_rgba(63,11,23,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-[20.5px] bg-gradient-to-b from-ivory-50 to-ivory-200/85">
                    <div className="relative aspect-[4/3] overflow-hidden bg-ivory-200">
                      <Image
                        src={service.heroImage.src}
                        alt={service.heroImage.alt}
                        fill
                        loading={idx < 3 ? "eager" : "lazy"}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        style={{
                          objectPosition: service.heroImage.objectPosition ?? "center",
                        }}
                        className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/65 bg-ivory-50/92 font-serif text-[15px] font-bold text-maroon-900 shadow-[0_8px_18px_rgba(41,6,14,0.16)] backdrop-blur-sm"
                      >
                        {service.indexLabel}
                      </span>
                      <span className="absolute bottom-3 left-3 rounded-full border border-gold-300/50 bg-maroon-950/82 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-300">
                        Illustrative
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">
                        {service.categoryLabel}
                      </p>
                      <h3 className="mt-1 font-serif text-[26px] font-bold leading-[1.08] text-maroon-900">
                        {service.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.64] text-ink-700">
                        {service.heroSubtitle}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.variationTitles.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-gold-500/34 bg-ivory-50/90 px-2.5 py-0.5 text-[10px] font-semibold text-ink-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-4">
                        <div className="flex items-center justify-between border-t border-gold-500/24 pt-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-800 transition-colors group-hover:text-gold-700">
                          <span>Explore {service.shortName} Mehndi</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
