import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  LotusDivider,
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { BreadcrumbNavigation } from "@/components/services/BreadcrumbNavigation";

export function GalleryHero() {
  return (
    <section
      aria-labelledby="gallery-hero-heading"
      className="hero-ivory-glow relative isolate overflow-hidden border-b border-gold-500/30 py-10 sm:py-14 lg:py-16"
    >
      <CornerRibbonOrnament
        corner="top-left"
        className="absolute -left-2 -top-2 h-14 w-22 opacity-85 sm:h-20 sm:w-32"
      />
      <CornerRibbonOrnament
        corner="top-right"
        className="absolute -right-2 -top-2 h-14 w-22 opacity-85 sm:h-20 sm:w-32"
      />
      <MandalaMedallion className="animate-mandala-slow pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 text-gold-500/18 lg:h-80 lg:w-80" />
      <MandalaMedallion className="animate-ornament-drift pointer-events-none absolute -left-24 bottom-0 h-52 w-52 text-gold-600/15" />

      <Container className="relative z-10 text-center">
        <BreadcrumbNavigation
          items={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
          className="mb-5 flex justify-center"
        />

        <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
        <h1
          id="gallery-hero-heading"
          className="mt-2.5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.02em] text-maroon-800"
        >
          Every Design Tells a Beautiful Story
        </h1>

        <LotusDivider className="mx-auto my-3.5 h-5 w-48 text-gold-500" />

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base lg:text-[17px]">
          Explore a collection of intricate mehndi artistry, traditional patterns
          and beautiful bridal designs.
        </p>

        <div className="mt-5 inline-flex max-w-xl items-center gap-2 rounded-full border border-gold-500/45 bg-ivory-50/90 px-4 py-1.5 text-[11px] font-medium text-ink-700 shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-700" aria-hidden="true" />
          <span>
            Licensed illustrative photographs shown; verified studio portfolio work
            will replace placeholders before launch.
          </span>
        </div>
      </Container>
    </section>
  );
}
