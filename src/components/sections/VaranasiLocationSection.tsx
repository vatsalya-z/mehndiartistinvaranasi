import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  CornerRibbonOrnament,
  DiyaLampOrnament,
  RosePetalSvg,
} from "@/components/ornaments/HennaOrnament";
import { mediaAssets } from "@/config/media";
import { locationsData } from "@/data/locations";

/**
 * Varanasi riverfront architectural section matching the exact bottom band of
 * the approved visual reference, linking cleanly to the independent `/areas-we-serve` page.
 */
export function VaranasiLocationSection() {
  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="bg-ivory-radial relative isolate overflow-hidden pb-20 pt-0 sm:pb-18 sm:pt-0 lg:min-h-[340px] lg:pb-20 lg:pt-10"
    >
      {/* Left Varanasi ghats & riverboats panorama softly feathered into warm ivory */}
      <div className="pointer-events-none relative mb-6 h-52 w-full sm:mb-8 sm:h-64 lg:absolute lg:inset-y-0 lg:left-0 lg:mb-0 lg:h-full lg:w-[44%]">
        <div className="mask-fade-right-desktop relative h-full w-full">
          <Image
            src={mediaAssets.varanasiGhats.src}
            alt={mediaAssets.varanasiGhats.alt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 44vw"
            style={{ objectPosition: "center 58%" }}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory-100 via-ivory-100/65 to-transparent lg:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-32 lg:bg-gradient-to-r lg:from-transparent lg:to-[#fbf1e2]"
          />
        </div>
      </div>

      {/* Decorative bottom-right maroon ribbon + glowing diya + rose petals */}
      <CornerRibbonOrnament
        corner="bottom-right"
        className="absolute -bottom-2 -right-2 z-[2] h-24 w-38 opacity-95 sm:h-36 sm:w-56 lg:h-44 lg:w-72"
      />
      <DiyaLampOrnament className="absolute bottom-2 right-16 z-[5] h-14 w-16 sm:right-24 sm:h-20 sm:w-24 lg:bottom-3 lg:right-36 lg:h-24 lg:w-28" />
      <RosePetalSvg
        variant={1}
        className="animate-petal-a absolute right-5 top-56 z-[3] h-5 w-5 opacity-85 sm:right-10 sm:top-68 sm:h-6 sm:w-6 lg:right-14 lg:top-10 lg:h-7 lg:w-7 lg:opacity-90"
      />
      <RosePetalSvg
        variant={0}
        className="animate-petal-b absolute bottom-6 right-52 z-[3] hidden h-6 w-6 opacity-85 lg:block"
      />

      <Container className="relative z-[10]">
        <Reveal className="lg:ml-[46%] lg:max-w-xl">
          <h2
            id="locations-heading"
            className="font-serif text-[clamp(1.75rem,3.4vw,2.65rem)] font-bold leading-tight text-maroon-800"
          >
            Serving Varanasi &amp; Nearby Areas
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-900 sm:text-[15.5px]">
            We serve celebrations across Varanasi and nearby localities including
            Lanka, Assi, Bhelupur, Sigra, Mahmoorganj, Cantt, Durgakund, Sarnath,
            and Ramnagar. Exact availability and travel coordination are confirmed
            during booking.
          </p>

          <div
            aria-label="Browse Varanasi service locations"
            className="mt-4 flex flex-wrap gap-2"
          >
            {locationsData.map((loc) => (
              <Link
                key={loc.slug}
                href={loc.path}
                className="inline-flex min-h-[32px] items-center rounded-full border border-gold-500/50 bg-ivory-50/90 px-3 py-1 text-xs font-medium text-maroon-900 shadow-xs transition-colors hover:border-maroon-800 hover:bg-maroon-800 hover:text-ivory-50"
              >
                {loc.shortName}
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/areas-we-serve"
              className="maroon-pill-gradient group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-gold-300/55 px-7 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(63,11,23,0.45)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>View All Locations</span>
              <ArrowRight
                className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
