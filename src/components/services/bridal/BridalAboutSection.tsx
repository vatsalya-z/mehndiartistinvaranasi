import { Calendar, Clock, Layers, MapPin } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import {
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import type { ServicePageData } from "@/data/services";

interface BridalAboutSectionProps {
  service: ServicePageData;
}

const BRIDAL_AT_A_GLANCE_ITEMS = [
  {
    label: "Ideal For",
    value: "Brides, pre-wedding events & special ceremonies",
    icon: Calendar,
  },
  {
    label: "Popular Styles",
    value: "Traditional, Arabic, Rajasthani & Designer",
    icon: Layers,
  },
  {
    label: "Design Duration",
    value: "Based on design complexity & coverage",
    icon: Clock,
  },
  {
    label: "Service Location",
    value: "Varanasi & nearby areas (on prior booking)",
    icon: MapPin,
  },
] as const;

const HIGHLIGHT_ICONS = [Calendar, Layers, Clock, MapPin] as const;

/**
 * Splits a section heading so the trailing Varanasi phrase or final 2 words italicize in gold.
 */
function splitAboutHeading(heading: string): { main: string; accent: string } {
  const markers = ["Varanasi Weddings?", "in Varanasi?", "for Varanasi", "Varanasi"];
  for (const marker of markers) {
    const idx = heading.indexOf(marker);
    if (idx > 0) {
      return {
        main: heading.slice(0, idx).trimEnd(),
        accent: heading.slice(idx),
      };
    }
  }
  const words = heading.trim().split(/\s+/);
  if (words.length <= 2) return { main: "", accent: heading };
  return {
    main: words.slice(0, -2).join(" "),
    accent: words.slice(-2).join(" "),
  };
}

/**
 * Pointed Mughal / ogee arch silhouette path in `viewBox="0 0 260 286"` for
 * the authentic luxury editorial portrait frame.
 */
const OGEE_ARCH_PATH =
  "M 8 278 L 8 118 C 8 68, 62 42, 130 8 C 198 42, 252 68, 252 118 L 252 278 Q 252 282 248 282 L 12 282 Q 8 282 8 278 Z";

/**
 * Unified 3-column editorial "About" section for ALL 10 mehndi service pages.
 * - Pointed Mughal/ogee arch portrait + overlapping Varanasi ghats mini-card + lotus lace.
 * - Verified heading, gold-bar lead quote, body copy, and optional `materialNote` transparency box.
 * - Framed "At a Glance" info card separated by diamond-tipped gold rule on `lg+`.
 */
export function BridalAboutSection({ service }: BridalAboutSectionProps) {
  const isBridal = service.slug === "bridal-mehndi-design-varanasi";
  const firstRealGallery = service.gallery.find((g) => !g.isPlaceholderSlot);

  const portraitSrc = isBridal
    ? "/images/gallery/bridal/indian-bride-raised-mehndi-portrait.webp"
    : (firstRealGallery?.src ?? service.heroImage.src);
  const portraitAlt = isBridal
    ? "Illustrative portrait of an Indian bride adorned with red dupatta and gold jewellery displaying bridal mehndi"
    : (firstRealGallery?.alt ?? service.heroImage.alt);
  const portraitPos = isBridal
    ? "50% 20%"
    : (firstRealGallery?.objectPosition ??
      service.heroImage.objectPosition ??
      "center");

  const { main: headingMain, accent: headingAccent } = splitAboutHeading(
    service.introduction.heading
  );

  const glanceItems = isBridal
    ? BRIDAL_AT_A_GLANCE_ITEMS
    : service.introduction.highlights.map((h, idx) => ({
        label: h.label,
        value: h.value,
        icon: HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length],
      }));

  const eyebrowLabel = `About Our ${service.name}`;

  return (
    <section
      aria-labelledby="service-about-heading"
      className="relative isolate overflow-hidden border-b border-[#C99A45]/25 bg-gradient-to-b from-[#FFF9F0] via-[#FFF6E9] to-[#F7EBD9] py-10 sm:py-12 lg:py-14"
    >
      {/* Subtle pale gold corner mandala lace */}
      <MandalaMedallion className="pointer-events-none absolute -left-24 top-1/2 h-60 w-60 -translate-y-1/2 text-[#C99A45]/18 lg:h-72 lg:w-72" />
      <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 h-60 w-60 -translate-y-1/2 text-[#C99A45]/18 lg:h-72 lg:w-72" />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-7 xl:gap-10">
          {/* Pointed Mughal Arch Portrait + Overlapping Varanasi Ghats Mini-Card */}
          <Reveal className="order-2 lg:order-1 lg:col-span-3">
            <div className="relative mx-auto w-full max-w-[290px] pb-5 pr-6 lg:max-w-none lg:pb-5 lg:pr-8">
              {/* Delicate floral mandala lace behind upper-right arch edge */}
              <MandalaMedallion className="pointer-events-none absolute -right-3 top-2 h-24 w-24 text-[#C99A45]/35" />

              {/* Pointed Ogee/Mughal Arch Frame */}
              <div className="relative aspect-[260/286] w-full drop-shadow-[0_18px_28px_rgba(63,11,23,0.22)]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 286"
                  className="h-full w-full"
                >
                  <defs>
                    <clipPath id={`arch-clip-${service.slug}`}>
                      <path d={OGEE_ARCH_PATH} />
                    </clipPath>
                    <linearGradient
                      id={`arch-rim-${service.slug}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#E6C278" />
                      <stop offset="50%" stopColor="#B88735" />
                      <stop offset="100%" stopColor="#E6C278" />
                    </linearGradient>
                  </defs>
                  {/* Warm ivory mat base */}
                  <path d={OGEE_ARCH_PATH} fill="#F5E9D7" />
                  <image
                    href={portraitSrc}
                    x="0"
                    y="0"
                    width="260"
                    height="286"
                    preserveAspectRatio={
                      portraitPos.includes("20%") ? "xMidYMin slice" : "xMidYMid slice"
                    }
                    clipPath={`url(#arch-clip-${service.slug})`}
                  />
                  {/* Double gold arch contour rim */}
                  <path
                    d={OGEE_ARCH_PATH}
                    fill="none"
                    stroke={`url(#arch-rim-${service.slug})`}
                    strokeWidth="4"
                  />
                  <path
                    d={OGEE_ARCH_PATH}
                    fill="none"
                    stroke="#FFF9F0"
                    strokeWidth="1.2"
                    opacity="0.85"
                    transform="translate(260,286) scale(0.955) translate(-260,-286)"
                  />
                </svg>
                <span className="sr-only">{portraitAlt}</span>
              </div>

              {/* Overlapping Varanasi Ghats Golden-Hour Mini-Card */}
              <div className="gold-bevel-frame absolute bottom-0 right-0 z-10 w-[124px] rounded-xl p-[2px] shadow-[0_14px_28px_-10px_rgba(63,11,23,0.34)] xl:w-[136px]">
                <div className="relative aspect-[4/2.8] overflow-hidden rounded-[10px] border border-ivory-50/80 bg-ivory-200">
                  <Image
                    src="/images/illustrative/varanasi-ghats.jpg"
                    alt="Golden hour view of Varanasi ghats along the Ganges"
                    fill
                    sizes="140px"
                    className="object-cover object-[center_55%]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy (1st on mobile, CENTER on lg+) */}
          <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-5 lg:pr-4">
            {/* Mobile-only centered lotus + hairline eyebrow */}
            <div className="mb-2.5 text-center lg:hidden">
              <MiniLotusCrest className="mx-auto h-4 w-7 text-[#C99A45]" />
              <div className="mx-auto mt-1.5 flex max-w-[310px] items-center justify-center gap-2.5">
                <span aria-hidden="true" className="gold-hairline-left h-px flex-1" />
                <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8E6624]">
                  {eyebrowLabel}
                </p>
                <span aria-hidden="true" className="gold-hairline-right h-px flex-1" />
              </div>
            </div>

            {/* Desktop left-aligned eyebrow */}
            <p className="hidden text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E6624] lg:block">
              {eyebrowLabel}
            </p>
            <h2
              id="service-about-heading"
              className="mt-1.5 font-serif text-[clamp(1.75rem,2.7vw,2.3rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#4A0D18]"
            >
              {headingMain ? `${headingMain} ` : null}
              <em className="font-semibold italic text-[#9E7129]">
                {headingAccent}
              </em>
            </h2>

            <blockquote className="mt-4 border-l-[3px] border-[#C99A45] pl-4 font-serif text-[16.5px] font-medium italic leading-[1.45] text-[#4A0D18] sm:text-[17.5px] xl:text-[18.5px]">
              &ldquo;{service.introduction.directAnswer}&rdquo;
            </blockquote>

            <p className="mt-3.5 text-[13.5px] leading-[1.64] text-[#493326] xl:text-[14px]">
              {service.introduction.paragraphs[0]}
            </p>

            {/* Optional transparency note (e.g. Sparkle Mehndi materials confirmation) */}
            {service.materialNote ? (
              <div className="mt-4 rounded-xl border border-[#D4AF6D]/75 bg-[#FFFBF4]/95 px-4 py-3 text-[12.5px] leading-relaxed text-[#493326] shadow-xs">
                <strong className="font-semibold text-[#650D22]">
                  Materials &amp; Confirmation Note:{" "}
                </strong>
                {service.materialNote}
              </div>
            ) : null}
          </Reveal>

          {/* Framed "At a Glance" Card (3rd on mobile, RIGHT on lg+) */}
          <Reveal delay={0.14} className="relative order-3 lg:order-3 lg:col-span-4 lg:pl-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-6 left-0 hidden w-3 flex-col items-center lg:flex"
            >
              <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
              <span className="w-px flex-1 bg-gradient-to-b from-[#C99A45]/70 via-[#C99A45]/40 to-[#C99A45]/70" />
              <span className="h-2 w-2 rotate-45 bg-[#C99A45]" />
            </div>

            <div className="rounded-2xl border border-[#DFC496] bg-[#FFFBF4]/95 p-5 shadow-[0_14px_30px_-16px_rgba(63,11,23,0.18)] ring-1 ring-inset ring-[#E9D4AF]/60 xl:p-6">
              <h3 className="border-b border-[#C99A45]/28 pb-2.5 font-serif text-[21px] font-bold text-[#4A0D18]">
                At a Glance
              </h3>
              <ul className="mt-3.5 space-y-3">
                {glanceItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/40 bg-[#FAF0DE] text-[#9E7129]">
                        <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-bold leading-snug text-[#4A0D18]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-snug text-[#5C4438]">
                          {item.value}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
