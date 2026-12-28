"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Container } from "@/components/layout/Container";
import { GalleryArchBackdrop } from "@/components/ornaments/GalleryArchBackdrop";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { getFeaturedGalleryItems } from "@/data/gallery";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const featuredItems = getFeaturedGalleryItems();
const ITEM_COUNT = featuredItems.length;

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Interactive 3D Half Front-Circle (convex semicircular arc) swipe gallery.
 * - Swipe / drag LEFT moves cards left along the arc (advances to next item).
 * - Swipe / drag RIGHT moves cards right along the arc (returns to previous item).
 * - Clicking a side card brings it to the front center; clicking the front card
 *   opens the accessible fullscreen lightbox modal.
 */
export function GalleryPreviewSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1024);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);
  const pointerMovedRef = useRef(false);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = () => {
      const nextWidth = el.clientWidth;
      if (nextWidth > 0) setStageWidth(nextWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;

  const cardWidth = isMobile
    ? Math.min(Math.round(stageWidth * 0.46), 182)
    : isTablet
      ? 220
      : 256;
  const cardHeight = Math.round(cardWidth * (isMobile ? 0.84 : 0.8));
  const radiusX = isMobile
    ? stageWidth * 0.43
    : isTablet
      ? stageWidth * 0.42
      : Math.min(stageWidth * 0.44, 490);
  const arcDropY = isMobile ? 34 : isTablet ? 44 : 62;
  const depthZ = isMobile ? 135 : isTablet ? 165 : 225;
  const stepDeg = isMobile ? 28 : isTablet ? 31 : 26;
  const visibleRange = isMobile ? 2.55 : isTablet ? 2.45 : 3.25;
  const dragStepPx = isMobile ? 115 : 175;
  const stageHeight = cardHeight + arcDropY + (isMobile ? 44 : 64);

  const moveCardsLeft = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % ITEM_COUNT);
  }, []);

  const moveCardsRight = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + ITEM_COUNT) % ITEM_COUNT);
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartXRef.current = event.clientX;
    pointerMovedRef.current = false;
    setIsDragging(true);
    setDragX(0);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = event.clientX - pointerStartXRef.current;
    if (Math.abs(dx) >= 8 && !pointerMovedRef.current) {
      pointerMovedRef.current = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    setDragX(dx);
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = event.clientX - pointerStartXRef.current;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragX(0);

    // Swipe LEFT (dx <= -40) -> cards move LEFT (advance index)
    if (dx <= -40) {
      moveCardsLeft();
    } else if (dx >= 40) {
      // Swipe RIGHT (dx >= 40) -> cards move RIGHT (previous index)
      moveCardsRight();
    }
  };

  const handleCarouselKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (lightboxIndex !== null) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCardsLeft();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCardsRight();
    }
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + ITEM_COUNT) % ITEM_COUNT
    );
  }, []);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % ITEM_COUNT
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevImage();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        nextImage();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [lightboxIndex, closeLightbox, prevImage, nextImage]);

  const activeCard = featuredItems[activeIndex] ?? featuredItems[0];
  const lightboxItem =
    lightboxIndex !== null ? featuredItems[lightboxIndex] ?? null : null;
  const dragProgress = clamp(dragX / dragStepPx, -1.35, 1.35);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="gallery-golden-hour-bg relative overflow-x-clip pb-14 pt-6 sm:pb-16 sm:pt-8"
    >
      <GalleryArchBackdrop />
      <Container className="relative z-10">
        {/* Centered reference heading flanked by gold hairlines & mini lotus crest */}
        <div className="mb-4 flex flex-col items-center px-5 sm:mb-6 sm:px-0">
          <MiniLotusCrest className="h-4 w-7 text-gold-600" />
          <div className="mt-1 flex w-full max-w-3xl items-center gap-4">
            <span aria-hidden="true" className="gold-hairline-left h-[1.5px] flex-1" />
            <h2
              id="gallery-heading"
              className="min-w-0 text-center font-serif text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-none text-maroon-800"
            >
              Our Mehndi Gallery
            </h2>
            <span aria-hidden="true" className="gold-hairline-right h-[1.5px] flex-1" />
          </div>
        </div>

        {/* Interactive 3D Half Front-Circle Carousel Region */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured Mehndi Designs half-circle gallery"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          className="relative rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
        >
          {/* Decorative antique-gold semicircular arc behind cards */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-6 h-[78%] w-full text-gold-500/35"
          >
            <path
              d="M30 205 Q600 -30 1170 205"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 7"
            />
            <path
              d="M110 212 Q600 10 1090 212"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.65"
            />
          </svg>

          {/* Swipe / Drag Stage */}
          <div
            ref={stageRef}
            data-testid="gallery-arc-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{
              height: `${stageHeight}px`,
              perspective: "1200px",
              touchAction: "pan-y",
            }}
            className={cn(
              "relative mx-auto flex w-full select-none items-start justify-center overflow-x-clip pt-4 sm:pt-6",
              isDragging ? "cursor-grabbing" : "cursor-grab"
            )}
          >
            {featuredItems.map((item, idx) => {
              const rawOffset = getCircularOffset(idx, activeIndex, ITEM_COUNT);
              const pos = rawOffset + dragProgress;
              const absPos = Math.abs(pos);
              const isCenter = idx === activeIndex && !isDragging;
              const theta = (pos * stepDeg * Math.PI) / 180;

              const x = Math.sin(theta) * radiusX;
              const y = (1 - Math.cos(theta)) * arcDropY;
              const z = (Math.cos(theta) - 1) * depthZ;
              const rotateY = -pos * (isMobile ? 22 : 24);
              const rotateZ = pos * 3.5;
              const scale = 0.72 + 0.28 * Math.max(0, Math.cos(theta));
              const opacity =
                absPos > visibleRange ? 0 : Math.max(0.28, Math.cos(theta * 0.88));
              const zIndex = 30 - Math.round(absPos * 6);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  data-testid={`gallery-arc-card-${idx}`}
                  data-active={idx === activeIndex ? "true" : "false"}
                  aria-label={
                    idx === activeIndex
                      ? `Open ${item.title} in fullscreen lightbox`
                      : `Rotate ${item.title} to center`
                  }
                  onClick={(e) => {
                    if (pointerMovedRef.current) {
                      pointerMovedRef.current = false;
                      return;
                    }
                    if (idx === activeIndex) {
                      lastTriggerRef.current = e.currentTarget;
                      setLightboxIndex(idx);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  initial={false}
                  animate={{
                    x,
                    y,
                    z,
                    rotateY,
                    rotateZ,
                    scale,
                    opacity,
                  }}
                  transition={
                    isDragging
                      ? { duration: 0 }
                      : prefersReducedMotion
                        ? { duration: 0.2 }
                        : {
                            type: "spring",
                            stiffness: 230,
                            damping: 26,
                            mass: 0.85,
                          }
                  }
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    zIndex,
                    pointerEvents: absPos > visibleRange - 0.15 ? "none" : "auto",
                    transformStyle: "preserve-3d",
                  }}
                  className={cn(
                    "group absolute top-4 overflow-hidden rounded-2xl border-2 bg-ivory-200 transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:top-6",
                    isCenter
                      ? "border-[#CFA256] shadow-[0_22px_40px_-14px_rgba(63,11,23,0.45)] ring-1 ring-gold-300/70"
                      : "border-gold-400/65 shadow-[0_14px_26px_-14px_rgba(63,11,23,0.34)]"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    draggable={false}
                    loading="eager"
                    sizes="(max-width: 640px) 220px, 280px"
                    style={{ objectPosition: item.objectPosition ?? "center" }}
                    className="pointer-events-none object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                  />

                  {/* Subtle bottom gradient caption on center card */}
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-950/85 via-maroon-950/35 to-transparent px-3 pb-2.5 pt-7 text-left transition-opacity duration-300",
                      idx === activeIndex ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                      {item.categoryLabel}
                    </p>
                    <p className="truncate font-serif text-sm font-semibold text-ivory-50">
                      {item.title}
                    </p>
                  </div>

                  {/* Expand icon hint on hover for center card */}
                  {idx === activeIndex ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/80 bg-maroon-950/75 text-gold-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  ) : null}
                </motion.button>
              );
            })}
          </div>

          {/* Active Card Controls Bar */}
          <div className="mt-1 flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-2.5 px-4 sm:gap-5 sm:px-0">
              <button
                type="button"
                onClick={moveCardsRight}
                aria-label="Move cards right (previous design)"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/75 bg-ivory-50 text-maroon-900 shadow-xs transition-colors hover:bg-maroon-800 hover:text-gold-300"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                aria-live="polite"
                className="min-w-[165px] text-center sm:min-w-[260px]"
              >
                <p
                  data-testid="gallery-arc-status"
                  className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-700"
                >
                  {activeIndex + 1} / {ITEM_COUNT} &middot;{" "}
                  {activeCard.categoryLabel}
                </p>
                <p className="mt-0.5 truncate font-serif text-base font-bold text-maroon-900 sm:text-lg">
                  {activeCard.title}
                </p>
              </div>

              <button
                type="button"
                onClick={moveCardsLeft}
                aria-label="Move cards left (next design)"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/75 bg-ivory-50 text-maroon-900 shadow-xs transition-colors hover:bg-maroon-800 hover:text-gold-300"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Indicator Dots */}
            <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Choose featured design">
              {featuredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeIndex
                      ? "w-6 bg-maroon-800"
                      : "w-2 bg-gold-500/45 hover:bg-gold-600/80"
                  )}
                />
              ))}
            </div>

            <p className="text-[11px] font-medium tracking-[0.08em] text-ink-500">
              Swipe or drag left / right &middot; Tap center card to zoom
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-4">
          <p className="text-[11px] text-ink-500">
            Illustrative licensed mehndi photography shown for preview; verified
            studio portfolio images will replace placeholders before launch.
          </p>
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-maroon-800 transition-colors hover:text-gold-700"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} gallery preview`}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={closeLightbox}
            className="fixed inset-0 bg-maroon-950/85 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-gold-400/70 bg-ivory-50 shadow-[var(--shadow-maroon-panel)]">
            <div className="flex items-center justify-between border-b border-gold-400/35 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  {lightboxItem.categoryLabel} &middot; {lightboxIndex + 1} /{" "}
                  {ITEM_COUNT}
                </p>
                <p className="font-serif text-lg font-semibold text-maroon-900">
                  {lightboxItem.title}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-900/25 text-maroon-900 transition-colors hover:bg-maroon-800 hover:text-gold-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-ivory-200">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                sizes="(max-width: 768px) 95vw, 680px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-gold-400/35 px-5 py-3">
              <button
                type="button"
                onClick={prevImage}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold-500/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-900 hover:bg-maroon-800 hover:text-gold-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <span className="hidden text-[11px] text-ink-500 sm:inline">
                {lightboxItem.attribution}
              </span>
              <button
                type="button"
                onClick={nextImage}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold-500/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-900 hover:bg-maroon-800 hover:text-gold-300"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
