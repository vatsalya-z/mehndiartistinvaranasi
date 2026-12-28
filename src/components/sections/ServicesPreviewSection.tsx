"use client";

import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { MobileServicesCoverflow } from "@/components/sections/MobileServicesCoverflow";
import {
  extendedServices,
  heroFeaturedServices,
  type ServiceBlueprint,
} from "@/config/services";

function ArchitecturalServiceCard({ service }: { service: ServiceBlueprint }) {
  return (
    <TiltCard3D maxTilt={4} className="h-full">
      <Link
        href={service.href}
        className="group relative flex h-full flex-col rounded-[15px] border border-[#DEC7A4] bg-[#FFFBF5]/94 p-[6px] shadow-[0_14px_32px_-14px_rgba(92,62,28,0.22)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A55] hover:shadow-[0_20px_38px_-14px_rgba(92,62,28,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
      >
        {/* Clean inner champagne-gold hairline frame matching Concept B arches */}
        <div className="relative flex h-full flex-col rounded-[10px] border border-[#E6D3B5]/80 bg-gradient-to-b from-[#FFFDF9] to-[#F7ECDD] p-[5px]">
          <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[7px] bg-ivory-200">
            <Image
              src={service.media.src}
              alt={service.media.alt}
              fill
              sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 17vw"
              style={{ objectPosition: service.media.objectPosition ?? "center" }}
              className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-1.5 pb-2.5 pt-2.5 text-center sm:px-2 sm:pb-3 sm:pt-3">
            <MiniLotusCrest className="h-3.5 w-6 text-[#C49A55] transition-colors duration-300 group-hover:text-[#9E7232]" />
            <h3 className="mt-1.5 whitespace-pre-line font-serif text-[14.5px] font-bold leading-[1.16] tracking-[-0.01em] text-[#2F1D17] sm:text-[16px] lg:text-[15.5px] xl:text-[16.5px]">
              {service.shortTitle}
            </h3>
          </div>
        </div>
      </Link>
    </TiltCard3D>
  );
}

/**
 * 6 architectural sandstone-ivory frosted service cards overlapping the lower
 * hero edge, harmonized with the Golden-Hour Fluted-Glass Arches system.
 */
export function ServicesPreviewSection() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section
      id="services"
      aria-label="Mehndi Services Preview"
      className="relative z-[20] mt-0 pb-0 sm:-mt-16 sm:pb-10 lg:-mt-22 lg:pb-12 xl:-mt-26"
    >
      {/* Mobile-only (< 640px) luxury 3D Coverflow Services carousel */}
      <div className="sm:hidden">
        <MobileServicesCoverflow />
      </div>

      {/* Desktop & Tablet layout (100% preserved) */}
      <div className="hidden sm:block">
        {/* Keep top half transparent so the hero's sunlit wall & lehenga sit behind cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 bg-ivory-50 sm:top-[112px] lg:top-[38%]"
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-3 xl:gap-3.5">
            {heroFeaturedServices.map((service) => (
              <ArchitecturalServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div id="services-all" className="mt-6 flex justify-center lg:mt-7">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C69E60]/70 bg-ivory-50 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E1520] shadow-xs transition-colors hover:bg-[#F3E5CE]"
            >
              <span>
                {showAll
                  ? "Hide Additional Styles"
                  : "View All 10 Mehndi Styles"}
              </span>
              {showAll ? (
                <ChevronUp className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
              )}
            </button>
          </div>

          {showAll ? (
            <Reveal className="mt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {extendedServices.map((service) => (
                  <TiltCard3D key={service.slug} maxTilt={4.5} className="h-full">
                    <div className="gold-bevel-frame h-full rounded-2xl p-[1.5px] shadow-[var(--shadow-ivory-card)]">
                      <div className="flex h-full flex-col overflow-hidden rounded-[14.5px] bg-ivory-50">
                        <div className="relative aspect-[4/3] overflow-hidden bg-ivory-200">
                          <Image
                            src={service.media.src}
                            alt={service.media.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            style={{ objectPosition: service.media.objectPosition ?? "center" }}
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <h3 className="font-serif text-xl font-bold text-maroon-900">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-700">
                            {service.scopeSummary}
                          </p>
                          <Link
                            href={service.href}
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-800 hover:text-gold-700"
                          >
                            <span>Explore Service</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </Reveal>
          ) : null}
        </Container>
      </div>
    </section>
  );
}
