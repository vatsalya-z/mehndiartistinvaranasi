"use client";

import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import {
  buildSimilarDesignMessage,
  type GalleryPortfolioItem,
} from "@/data/gallery";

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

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
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const item = items[activeIndex];
  const positionLabel = `Image ${activeIndex + 1} of ${items.length}`;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — ${positionLabel}`}
      className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-maroon-950/90 backdrop-blur-sm"
      />

      <div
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
        className="relative z-10 flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-gold-400/70 bg-ivory-50 shadow-[var(--shadow-maroon-panel)]"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between gap-3 border-b border-gold-500/30 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
              {positionLabel} &middot; {item.categoryLabel}
            </p>
            <h2 className="truncate font-serif text-lg font-bold text-maroon-900 sm:text-2xl">
              {item.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen lightbox"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon-900/25 text-maroon-900 transition-colors hover:bg-maroon-800 hover:text-gold-300"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main image stage */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-maroon-950/92 p-2 sm:min-h-[420px] sm:p-4">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/60 bg-maroon-950/75 text-gold-300 backdrop-blur-xs transition-colors hover:bg-gold-500 hover:text-maroon-950 sm:left-4"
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
            className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-300/60 bg-maroon-950/75 text-gold-300 backdrop-blur-xs transition-colors hover:bg-gold-500 hover:text-maroon-950 sm:right-4"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Caption, honest attribution & conversion actions */}
        <div className="border-t border-gold-500/30 bg-ivory-50 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs leading-relaxed text-ink-900 sm:text-sm">
                {item.caption}
              </p>
              <p className="mt-1 text-[11px] text-ink-500">
                {item.attribution}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <WhatsAppBookingButton
                serviceLabel={item.title}
                message={buildSimilarDesignMessage(item)}
                buttonText="Book Similar Design"
              />
              <Link
                href={item.relatedServicePath}
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-gold-500/65 bg-ivory-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-900 hover:bg-gold-100"
              >
                <span>View Service</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
