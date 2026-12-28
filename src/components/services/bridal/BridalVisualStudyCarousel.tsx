"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { galleryItems, getGalleryCategoryForService } from "@/data/gallery";
import type { ServicePageData } from "@/data/services";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const emptySubscribe = () => () => {};

interface VisualStudyItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  creditLabel: string;
  objectPosition?: string;
}

const BRIDAL_STUDY_ITEMS: VisualStudyItem[] = [
  {
    id: "vs-1",
    title: "Symmetrical Bridal Palm Framing",
    caption: "Balanced full-palm coverage styled beside heirloom gold bangles and silk.",
    src: "/images/gallery/wedding/wedding-dual-palm-silk-mehndi.webp",
    alt: "Illustrative photograph of symmetrical wedding mehndi palms on silk",
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 3.0)",
    objectPosition: "center",
  },
  {
    id: "vs-2",
    title: "Crimson Bridal Hand & Haath Phool",
    caption: "Intricate bridal hand composition harmonized with red silk lehenga embroidery.",
    src: "/images/gallery/bridal/bridal-crimson-lehenga-mehndi-hands.webp",
    alt: "Illustrative close-up of Indian bridal mehndi hands resting on crimson silk",
    creditLabel: "Illustrative · Unsplash License",
    objectPosition: "center 40%",
  },
  {
    id: "vs-3",
    title: "Full-Arm Rajasthani Jaali Study",
    caption: "Architectural latticework and heritage cuff borders spanning wrist to forearm.",
    src: "/images/gallery/rajasthani/rajasthani-full-arm-jaali-mehndi.webp",
    alt: "Illustrative full-arm traditional Rajasthani mehndi with jaali and lotus motifs",
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  {
    id: "vs-4",
    title: "Macro Paisley & Bangle Contrast",
    caption: "Fine curved contours and knuckle borders highlighted by red bridal bangles.",
    src: "/images/gallery/gujarati/gujarati-close-up-bridal-bangle-mehndi.webp",
    alt: "Illustrative close-up of bridal mehndi hand with red bangles and gold rings",
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
  {
    id: "vs-5",
    title: "Dense Full-Coverage Marwadi Palms",
    caption: "Deep traditional stain alternating intricate borders and stained fingertips.",
    src: "/images/gallery/marwadi/marwadi-dense-full-coverage-palms.webp",
    alt: "Illustrative rich dark full-coverage Marwadi henna palms",
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center 45%",
  },
  {
    id: "vs-6",
    title: "Geometric Back-Hand Jaali Detail",
    caption: "Structured dot-grid latticework suited for back-hand bridal framing.",
    src: "/images/gallery/traditional/traditional-geometric-back-hand-jaali.webp",
    alt: "Illustrative geometric lattice jaali mehndi across back of hand",
    creditLabel: "Illustrative · Wikimedia Commons (CC BY-SA 4.0)",
    objectPosition: "center",
  },
];

function buildVisualStudyItems(service: ServicePageData): VisualStudyItem[] {
  if (service.slug === "bridal-mehndi-design-varanasi") {
    return BRIDAL_STUDY_ITEMS;
  }

  const category = getGalleryCategoryForService(service.slug);
  const items: VisualStudyItem[] = [];
  const seen = new Set<string>();
  const addUnique = (entry: VisualStudyItem) => {
    if (!entry.src || seen.has(entry.src)) return;
    seen.add(entry.src);
    items.push(entry);
  };

  for (const g of service.gallery) {
    if (!g.isPlaceholderSlot) {
      addUnique({
        id: g.id,
        title: g.title,
        caption: g.caption,
        src: g.src,
        alt: g.alt,
        creditLabel: g.creditLabel,
        objectPosition: g.objectPosition,
      });
    }
  }

  for (const gi of galleryItems.filter((i) => i.category === category)) {
    addUnique({
      id: gi.id,
      title: gi.title,
      caption: gi.caption,
      src: gi.image,
      alt: gi.alt,
      creditLabel: gi.attribution,
      objectPosition: gi.objectPosition,
    });
  }

  for (const gi of galleryItems) {
    if (items.length >= 6) break;
    addUnique({
      id: gi.id,
      title: gi.title,
      caption: gi.caption,
      src: gi.image,
      alt: gi.alt,
      creditLabel: gi.attribution,
      objectPosition: gi.objectPosition,
    });
  }

  return items.slice(0, 6);
}

interface BridalVisualStudyCarouselProps {
  service: ServicePageData;
}

/**
 * Interactive 3-up Visual Study carousel for ALL 10 service pages with partial
 * side previews on mobile & desktop, touch swipe/drag, keyboard navigation,
 * pagination dots, and portaled fullscreen Lightbox.
 */
export function BridalVisualStudyCarousel({
  service,
}: BridalVisualStudyCarouselProps) {
  const isBridal = service.slug === "bridal-mehndi-design-varanasi";
  const items = useMemo(() => buildVisualStudyItems(service), [service]);
  const [activeIndex, setActiveIndex] = useState(isBridal ? 1 : 0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const count = items.length;
  const safeIndex = activeIndex % count;
  const goNext = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % count),
    [count]
  );
  const goPrev = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + count) % count),
    [count]
  );

  const prevIndex = (safeIndex - 1 + count) % count;
  const nextIndex = (safeIndex + 1) % count;
  const current = items[safeIndex] ?? items[0];
  const prevItem = items[prevIndex] ?? items[0];
  const nextItem = items[nextIndex] ?? items[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        goNext();
      } else if (event.key === "ArrowLeft") {
        goPrev();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goNext, goPrev]);

  const handleKeyDownCarousel = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const lightbox = (
    <AnimatePresence>
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visual study lightbox: ${current.title}`}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 bg-[#1B0309]/90 backdrop-blur-sm"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D4AF6D]/70 bg-[#2C050F] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#C99A45]/25 px-5 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C78E]">
                  Study {safeIndex + 1} of {count} &middot; Illustrative Preview
                </p>
                <h4 className="font-serif text-lg font-bold text-ivory-50">
                  {current.title}
                </h4>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6D]/50 text-[#E5C78E] transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black/40">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 880px"
                className="object-contain"
              />
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous study image"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF6D]/70 bg-[#3B0613]/85 text-[#E5C78E] transition-transform hover:scale-105"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next study image"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF6D]/70 bg-[#3B0613]/85 text-[#E5C78E] transition-transform hover:scale-105"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C99A45]/25 px-5 py-3 text-xs text-ivory-100/85">
              <span>{current.caption}</span>
              <span className="text-[#E5C78E]/90">{current.creditLabel}</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div
      className="flex flex-col items-center text-center"
      onKeyDown={handleKeyDownCarousel}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={`${service.name} Visual Study carousel`}
    >
      <MiniLotusCrest className="mx-auto mb-1.5 h-4 w-7 text-[#C99A45] lg:hidden" />
      <h2 className="font-serif text-[clamp(1.55rem,2.4vw,2rem)] font-bold leading-tight text-[#4A0D18]">
        {service.galleryHeading}
      </h2>
      <p className="mt-1 max-w-md text-[12.5px] leading-snug text-[#493326]">
        A closer look at illustrative {service.name.toLowerCase()} detailing,
        from fine motifs to full coverage.
      </p>

      {/* 3-Up Featured Image Row with Circular Gold Controls */}
      <div className="relative mt-5 flex w-full items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous ${service.shortName} study`}
          className="absolute left-1.5 top-1/2 z-20 inline-flex h-9 w-9 shrink-0 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A45]/75 bg-[#FFFBF4]/95 text-[#4A0D18] shadow-md transition-all hover:scale-105 hover:border-[#4A0D18] hover:bg-[#F5E9D7] sm:static sm:translate-y-0 sm:shadow-xs"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden py-1 sm:gap-3">
          {/* Left Preview Card */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`View ${prevItem.title}`}
            className="relative block aspect-[3/4] w-[19%] shrink-0 overflow-hidden rounded-xl border border-[#D4AF6D]/70 bg-ivory-200 opacity-75 shadow-xs transition-all hover:opacity-100 sm:aspect-[4/3.1] sm:w-[24%] sm:opacity-80"
          >
            <Image
              src={prevItem.src}
              alt={prevItem.alt}
              fill
              sizes="(max-width: 640px) 22vw, 150px"
              style={{ objectPosition: prevItem.objectPosition ?? "center" }}
              className="object-cover"
            />
          </button>

          {/* Center Featured Card (click opens Lightbox) */}
          <motion.button
            type="button"
            key={current.id}
            onClick={() => setLightboxOpen(true)}
            drag={prefersReducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) goNext();
              else if (info.offset.x > 50) goPrev();
            }}
            initial={
              prefersReducedMotion ? { opacity: 0.4 } : { opacity: 0.4, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Open fullscreen preview of ${current.title}`}
            className="gold-bevel-frame group relative aspect-[4/3.8] w-[62%] max-w-[330px] shrink-0 overflow-hidden rounded-2xl p-[2px] shadow-[0_14px_30px_-14px_rgba(63,11,23,0.34)] sm:aspect-[16/10.5] sm:w-[48%]"
          >
            <span className="relative block h-full w-full overflow-hidden rounded-[14px] border border-ivory-50/70 bg-ivory-200">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 640px) 62vw, 310px"
                style={{ objectPosition: current.objectPosition ?? "center" }}
                className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-[#3B0613]/0 transition-colors duration-200 group-hover:bg-[#3B0613]/25"
              >
                <span className="inline-flex h-10 w-10 scale-90 items-center justify-center rounded-full border border-[#E8C073]/80 bg-[#3B0613]/75 text-[#E8C073] opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </span>
          </motion.button>

          {/* Right Preview Card */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`View ${nextItem.title}`}
            className="relative block aspect-[3/4] w-[19%] shrink-0 overflow-hidden rounded-xl border border-[#D4AF6D]/70 bg-ivory-200 opacity-75 shadow-xs transition-all hover:opacity-100 sm:aspect-[4/3.1] sm:w-[24%] sm:opacity-80"
          >
            <Image
              src={nextItem.src}
              alt={nextItem.alt}
              fill
              sizes="(max-width: 640px) 22vw, 150px"
              style={{ objectPosition: nextItem.objectPosition ?? "center" }}
              className="object-cover"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={`Next ${service.shortName} study`}
          className="absolute right-1.5 top-1/2 z-20 inline-flex h-9 w-9 shrink-0 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A45]/75 bg-[#FFFBF4]/95 text-[#4A0D18] shadow-md transition-all hover:scale-105 hover:border-[#4A0D18] hover:bg-[#F5E9D7] sm:static sm:translate-y-0 sm:shadow-xs"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Pagination Dots & Active Label */}
      <div className="mt-3.5 flex items-center justify-center gap-2">
        {items.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show study ${idx + 1}: ${item.title}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "h-2 rounded-full transition-all duration-200",
                isActive
                  ? "w-5 bg-[#650D22]"
                  : "w-2 bg-[#C99A45]/45 hover:bg-[#C99A45]"
              )}
            />
          );
        })}
      </div>
      <p
        data-testid="visual-study-caption"
        className="mt-1.5 text-[11px] text-[#6B5449]"
      >
        {safeIndex + 1} / {count} &middot; {current.title} (Illustrative Preview)
      </p>

      {isClient ? createPortal(lightbox, document.body) : null}
    </div>
  );
}
