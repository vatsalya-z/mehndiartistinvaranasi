"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Flame,
  Flower2,
  Gem,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  LotusDivider,
  MiniLotusCrest,
  RosePetalSvg,
} from "@/components/ornaments/HennaOrnament";
import { mediaAssets } from "@/config/media";
import { heroFeaturedServices } from "@/config/services";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const COVERFLOW_COUNT = heroFeaturedServices.length;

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

const CATEGORY_QUICK_LINKS = [
  { label: "Bridal", index: 0, icon: Gem },
  { label: "Family", index: 1, icon: Users },
  { label: "Engagement", index: 2, icon: CalendarHeart },
  { label: "Festival", index: 3, icon: Flame },
  { label: "Arabic", index: 4, icon: Flower2 },
] as const;

/**
 * Mobile-only (< 640px) luxury 3D Coverflow Services carousel matching the
 * approved Indian bridal reference. Reuses `heroFeaturedServices` with zero
 * duplicated service data and keeps desktop/tablet layouts untouched.
 */
export function MobileServicesCoverflow() {
  const router = useRouter();
  const prefersReducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [stageWidth, setStageWidth] = useState(390);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);
  const pointerMovedRef = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cardWidth = Math.min(Math.round(stageWidth * 0.56), 232);
  const cardHeight = Math.round(cardWidth * 1.34);
  const stageHeight = cardHeight + 44;
  const dragStepPx = 125;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % COVERFLOW_COUNT);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + COVERFLOW_COUNT) % COVERFLOW_COUNT);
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

    if (dx <= -38) {
      goNext();
    } else if (dx >= 38) {
      goPrev();
    }
  };

  const handleCarouselKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const dragProgress = clamp(dragX / dragStepPx, -1.25, 1.25);
  const activeService = heroFeaturedServices[activeIndex] ?? heroFeaturedServices[0];

  return (
    <div className="relative overflow-x-clip bg-gradient-to-b from-[#FFF8EE] via-[#FBF1E3] to-[#F3E4CE] pb-14 pt-9">
      {/* Subtle carved antique-gold top-left corner filigree */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute left-0 top-0 h-24 w-24 text-gold-500/55"
      >
        <path
          d="M0 0 H108 Q68 18 42 42 Q18 68 0 108 Z"
          fill="#F5E5C7"
          fillOpacity="0.45"
        />
        <path
          d="M0 78 C24 68 48 48 78 0"
          stroke="#B88B4A"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        <path
          d="M0 58 C18 50 38 36 58 0"
          stroke="#8E6624"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <path
          d="M14 14 C22 28 28 36 42 42 C28 38 18 32 14 14 Z"
          fill="#C49A55"
          fillOpacity="0.4"
        />
        <circle cx="24" cy="24" r="2.2" fill="#8E6624" fillOpacity="0.6" />
        <circle cx="42" cy="14" r="1.6" fill="#B88B4A" fillOpacity="0.65" />
        <circle cx="14" cy="42" r="1.6" fill="#B88B4A" fillOpacity="0.65" />
      </svg>

      {/* Subtle Varanasi Ghats architectural watermark (right edge behind heading) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-4 h-36 w-[56%] overflow-hidden"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 85% at 78% 42%, black 22%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 92% 85% at 78% 42%, black 22%, transparent 82%)",
        }}
      >
        <Image
          src={mediaAssets.varanasiGhats.src}
          alt=""
          fill
          sizes="60vw"
          style={{ objectPosition: "center 52%" }}
          className="object-cover opacity-[0.22] mix-blend-multiply sepia-[0.35]"
        />
      </div>

      {/* Subtle lightweight floating rose petals */}
      <RosePetalSvg
        variant={0}
        className={cn(
          "pointer-events-none absolute left-6 top-16 h-6 w-6 opacity-85",
          !prefersReducedMotion && "animate-petal-a"
        )}
      />
      <RosePetalSvg
        variant={1}
        className={cn(
          "pointer-events-none absolute right-4 top-28 h-5 w-5 opacity-80",
          !prefersReducedMotion && "animate-petal-b"
        )}
      />
      <RosePetalSvg
        variant={0}
        className={cn(
          "pointer-events-none absolute left-3 top-[168px] h-4 w-4 opacity-70",
          !prefersReducedMotion && "animate-petal-b"
        )}
      />
      <RosePetalSvg
        variant={1}
        className={cn(
          "pointer-events-none absolute bottom-10 right-5 h-5 w-5 opacity-75",
          !prefersReducedMotion && "animate-petal-a"
        )}
      />

      {/* Decorative Editorial Heading */}
      <div className="relative z-10 px-5 text-center">
        <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
        <div className="mx-auto mt-1.5 flex max-w-[300px] items-center justify-center gap-2.5">
          <span aria-hidden="true" className="gold-hairline-left h-px flex-1" />
          <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-700">
            Our Signature Services
          </p>
          <span aria-hidden="true" className="gold-hairline-right h-px flex-1" />
        </div>

        <h2 className="mt-2 font-serif leading-[1.06] tracking-[-0.01em]">
          <span className="block text-[clamp(2rem,8.4vw,2.55rem)] font-bold text-maroon-800">
            Explore Our
          </span>
          <em className="block text-[clamp(2rem,8.4vw,2.55rem)] font-semibold italic text-[#9A6B27]">
            Mehndi Services
          </em>
        </h2>

        <LotusDivider className="mx-auto my-2.5 h-4 w-44 text-gold-500" />
        <p className="mx-auto max-w-[310px] text-[13px] leading-[1.55] text-ink-700">
          A wide range of mehndi styles for every occasion, tradition and
          celebration in Varanasi.
        </p>
      </div>

      {/* 3D Perspective Coverflow Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature Mehndi Services 3D Coverflow"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        className="relative z-10 mt-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
      >
        <div
          ref={stageRef}
          data-testid="mobile-services-coverflow-stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{
            height: `${stageHeight}px`,
            perspective: "1100px",
            touchAction: "pan-y",
          }}
          className={cn(
            "relative mx-auto flex w-full select-none items-center justify-center overflow-x-clip",
            isDragging ? "cursor-grabbing" : "cursor-grab"
          )}
        >
          {/* Soft grounded elliptical studio shadow beneath active card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-1/2 h-8 w-[64%] -translate-x-1/2 rounded-full blur-md"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(63, 11, 23, 0.24) 0%, rgba(142, 102, 36, 0.14) 45%, transparent 74%)",
            }}
          />

          {heroFeaturedServices.map((service, idx) => {
            const rawOffset = getCircularOffset(idx, activeIndex, COVERFLOW_COUNT);
            const pos = rawOffset + dragProgress;
            const absPos = Math.abs(pos);
            const sign = pos < 0 ? -1 : 1;
            const isCenter = idx === activeIndex;

            // Smooth piecewise coverflow geometry for center, ±1, and ±2 cards
            let x = 0;
            let z = 40;
            let rotateY = 0;
            let scale = 1;
            let opacity = 1;

            if (absPos <= 1) {
              x = sign * absPos * Math.round(cardWidth * 0.65);
              z = 40 - absPos * 135;
              rotateY = -sign * absPos * 34;
              scale = 1 - absPos * 0.22;
              opacity = 1 - absPos * 0.06;
            } else if (absPos <= 2) {
              const t = absPos - 1;
              x = sign * (Math.round(cardWidth * 0.65) + t * Math.round(cardWidth * 0.41));
              z = -95 - t * 90;
              rotateY = -sign * (34 + t * 10);
              scale = 0.78 - t * 0.18;
              opacity = 0.94 - t * 0.46;
            } else {
              x = sign * Math.round(cardWidth * 1.18);
              z = -220;
              rotateY = -sign * 48;
              scale = 0.52;
              opacity = 0;
            }

            const zIndex = 30 - Math.round(absPos * 10);
            const imgParallaxX =
              isCenter && !prefersReducedMotion ? -dragProgress * 10 : 0;

            return (
              <motion.button
                key={service.slug}
                type="button"
                data-testid={`mobile-service-card-${idx}`}
                data-active={isCenter ? "true" : "false"}
                aria-label={
                  isCenter
                    ? `Explore ${service.title}`
                    : `Show ${service.title} in center`
                }
                onClick={() => {
                  if (pointerMovedRef.current) {
                    pointerMovedRef.current = false;
                    return;
                  }
                  if (isCenter) {
                    router.push(service.href);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                initial={false}
                animate={{
                  x,
                  z,
                  rotateY,
                  scale,
                  opacity: absPos > 2.35 ? 0 : opacity,
                }}
                transition={
                  isDragging
                    ? { duration: 0 }
                    : prefersReducedMotion
                      ? { duration: 0.18 }
                      : {
                          type: "spring",
                          stiffness: 250,
                          damping: 27,
                          mass: 0.85,
                        }
                }
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  zIndex,
                  pointerEvents: absPos > 2.25 ? "none" : "auto",
                  transformStyle: "preserve-3d",
                }}
                className={cn(
                  "gold-bevel-frame group absolute rounded-[22px] p-[2.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                  isCenter
                    ? "shadow-[0_24px_42px_-12px_rgba(63,11,23,0.42),0_10px_22px_-10px_rgba(142,102,36,0.28)]"
                    : "shadow-[0_16px_28px_-14px_rgba(63,11,23,0.3)]"
                )}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[19.5px] border border-ivory-50/75 bg-ivory-100">
                  {/* Real Service Photo filling upper ~72% */}
                  <div
                    className="relative h-[74%] w-full overflow-hidden bg-ivory-200"
                    style={{
                      transform:
                        imgParallaxX !== 0
                          ? `translate3d(${imgParallaxX.toFixed(1)}px, 0, 0) scale(1.06)`
                          : undefined,
                      transition: isDragging ? "none" : "transform 300ms ease-out",
                    }}
                  >
                    <Image
                      src={service.media.src}
                      alt={service.media.alt}
                      fill
                      draggable={false}
                      loading={idx < 3 ? "eager" : "lazy"}
                      sizes="240px"
                      style={{
                        objectPosition: service.media.objectPosition ?? "center",
                      }}
                      className="pointer-events-none object-cover"
                    />
                    {/* Gentle champagne-gold specular sheen on active card */}
                    {isCenter ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(125deg, rgba(255, 250, 235, 0.32) 0%, rgba(255, 250, 235, 0.06) 28%, transparent 48%)",
                        }}
                      />
                    ) : null}
                  </div>

                  {/* Arched warm-cream bottom dome plaque matching luxury reference */}
                  <div
                    className={cn(
                      "absolute inset-x-0 bottom-0 flex h-[40%] flex-col items-center justify-center border-t border-[#D8B574]/85 bg-gradient-to-b from-[#FFF9EE] to-[#F3E3CA] px-3 pt-2 text-center shadow-[0_-6px_16px_-10px_rgba(92,62,28,0.22)]",
                      "rounded-t-[100%_42px]"
                    )}
                  >
                    <MiniLotusCrest className="h-3.5 w-6 text-gold-600" />
                    <div className="mt-1 flex items-center justify-center gap-2">
                      <h3
                        className={cn(
                          "whitespace-pre-line font-serif font-bold leading-[1.08] text-[#4A0D18]",
                          isCenter ? "text-[18px]" : "text-[14.5px]"
                        )}
                      >
                        {service.shortTitle}
                      </h3>
                      {isCenter ? (
                        <span
                          aria-hidden="true"
                          className="maroon-pill-gradient inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-300/80 text-ivory-50 shadow-[0_6px_14px_-4px_rgba(63,11,23,0.45)]"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Screen-reader status announcement */}
        <p
          data-testid="mobile-services-status"
          aria-live="polite"
          className="sr-only"
        >
          {activeIndex + 1} of {COVERFLOW_COUNT}: {activeService.title}
        </p>

        {/* Flanking Prev/Next Controls + Pagination Dots */}
        <div className="mt-1 flex items-center justify-between px-8">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous mehndi service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/75 bg-ivory-50/95 text-maroon-900 shadow-[0_6px_16px_-6px_rgba(63,11,23,0.2)] transition-colors active:bg-maroon-800 active:text-gold-300"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Select featured mehndi service"
            className="flex items-center justify-center gap-1.5"
          >
            {heroFeaturedServices.map((svc, idx) => (
              <button
                key={svc.slug}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${svc.title}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === activeIndex
                    ? "w-5 bg-maroon-800"
                    : "w-2 bg-gold-500/45"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next mehndi service"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/75 bg-ivory-50/95 text-maroon-900 shadow-[0_6px_16px_-6px_rgba(63,11,23,0.2)] transition-colors active:bg-maroon-800 active:text-gold-300"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact Scrollable Horizontal Category Strip */}
      <div className="relative z-10 mt-5 px-4">
        <div
          role="group"
          aria-label="Jump to service category"
          className="mx-auto flex max-w-[400px] items-stretch overflow-x-auto rounded-2xl border border-[#DFC7A2] bg-[#FFFBF4]/92 px-1 py-2 shadow-[0_10px_24px_-14px_rgba(92,62,28,0.24)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_QUICK_LINKS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeIndex === item.index;
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(item.index)}
                className={cn(
                  "relative flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-500",
                  item.label === "Engagement" ? "min-w-[78px] flex-[1.25]" : "min-w-[62px] flex-1",
                  idx > 0 && "before:absolute before:inset-y-1.5 before:left-0 before:w-px before:bg-gold-500/30",
                  isSelected
                    ? "bg-maroon-100/80 text-maroon-900"
                    : "text-ink-700 hover:text-maroon-900"
                )}
              >
                <Icon
                  className={cn(
                    "h-[18px] w-[18px]",
                    isSelected ? "text-maroon-800" : "text-gold-600"
                  )}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap text-[10px] font-semibold tracking-normal min-[390px]:text-[10.5px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary View All 10 Mehndi Styles CTA -> /services */}
      <div className="relative z-10 mt-5 px-5 text-center">
        <Link
          href="/services"
          className="gold-bevel-frame inline-flex w-full max-w-[310px] rounded-full p-[1.5px] shadow-[0_12px_26px_-10px_rgba(63,11,23,0.46)] transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          <span className="maroon-pill-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-[14px] font-semibold tracking-[0.01em] text-ivory-50">
            <span>View All 10 Mehndi Styles</span>
            <ArrowRight className="h-4 w-4 text-gold-300" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Bottom ornamental burgundy & gold wave framing into Gallery */}
      <svg
        aria-hidden="true"
        viewBox="0 0 430 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full"
      >
        <path
          d="M0 10 C82 32, 146 6, 215 6 C284 6, 348 32, 430 10 L430 44 L0 44 Z"
          fill="#4E0E19"
        />
        <path
          d="M0 10 C82 32, 146 6, 215 6 C284 6, 348 32, 430 10"
          fill="none"
          stroke="#D8B574"
          strokeWidth="1.8"
        />
        {/* Subtle centered gold lotus filigree */}
        <g transform="translate(215 36)" stroke="#E5C78E" strokeWidth="1" fill="none" opacity="0.72">
          <path d="M0 -18 C5 -12 5 -5 0 0 C-5 -5 -5 -12 0 -18 Z" />
          <path d="M-12 -14 C-5 -10 -2 -5 -1 0 C-8 -1 -12 -7 -12 -14 Z" />
          <path d="M12 -14 C5 -10 2 -5 1 0 C8 -1 12 -7 12 -14 Z" />
          <path d="M-24 -8 C-15 -7 -8 -3 -2 0 C-11 2 -19 0 -24 -8 Z" />
          <path d="M24 -8 C15 -7 8 -3 2 0 C11 2 19 0 24 -8 Z" />
        </g>
      </svg>
    </div>
  );
}
