"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import {
  buildSimilarDesignMessage,
  type GalleryPortfolioItem,
} from "@/data/gallery";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const emptySubscribe = () => () => {};

interface GalleryLightboxProps {
  items: GalleryPortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (!isClient) return null;

  const item = activeIndex !== null ? items[activeIndex] : null;
  const positionLabel =
    activeIndex !== null ? `Image ${activeIndex + 1} of ${items.length}` : "";

  const overlay = (
    <AnimatePresence>
      {item && activeIndex !== null ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — ${positionLabel}`}
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0309]/92 backdrop-blur-sm"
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
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (delta > 45) onPrev();
              if (delta < -45) onNext();
            }}
            className="relative z-10 flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-[#D4AF6D]/75 bg-[#FFFBF4] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#C99A45]/30 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7129]">
                  {positionLabel} &middot; {item.categoryLabel}
                </p>
                <h2 className="truncate font-serif text-lg font-bold text-[#4A0D18] sm:text-2xl">
                  {item.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4A0D18]/25 text-[#4A0D18] transition-colors hover:bg-[#650D22] hover:text-gold-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Main image stage */}
            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#23040C]/95 p-2 sm:min-h-[420px] sm:p-4">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFB565]/70 bg-[#3B0613]/85 text-[#E5C78E] backdrop-blur-xs transition-colors hover:bg-[#C99A45] hover:text-[#23040C] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative h-[50svh] w-full sm:h-[58svh]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 96vw, 900px"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFB565]/70 bg-[#3B0613]/85 text-[#E5C78E] backdrop-blur-xs transition-colors hover:bg-[#C99A45] hover:text-[#23040C] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Caption, honest attribution & conversion actions */}
            <div className="border-t border-[#C99A45]/30 bg-[#FFFBF4] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs leading-relaxed text-[#3B2822] sm:text-sm">
                    {item.caption}
                  </p>
                  <p className="mt-1 text-[11px] text-[#6B5449]">
                    {item.attribution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <WhatsAppBookingButton
                    serviceLabel={item.title}
                    message={buildSimilarDesignMessage(item)}
                    buttonText="Book Similar Design"
                    sourceLocation="gallery_lightbox"
                  />
                  <Link
                    href={item.relatedServicePath}
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C99A45]/70 bg-ivory-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#4A0D18] hover:bg-[#F5E9D7]"
                  >
                    <span>View Service</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#9E7129]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return createPortal(overlay, document.body);
}
