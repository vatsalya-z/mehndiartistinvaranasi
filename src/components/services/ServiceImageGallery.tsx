"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import type { ServicePageData } from "@/data/services";
import { cn } from "@/lib/cn";
import { isSvgSource } from "@/lib/media/image";

interface ServiceImageGalleryProps {
  service: ServicePageData;
}

export function ServiceImageGallery({ service }: ServiceImageGalleryProps) {
  const items = service.gallery;
  const layout = service.theme.galleryLayout;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((p) => (p === null ? null : (p - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setSelectedIndex((p) => (p === null ? null : (p + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedIndex, close, prev, next]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] ?? null : null;

  return (
    <section
      aria-labelledby="service-gallery-heading"
      className="bg-ivory-50 py-14 sm:py-18 lg:py-20"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <h2
            id="service-gallery-heading"
            className="mt-2 font-serif text-[clamp(1.7rem,3.2vw,2.45rem)] font-bold text-maroon-800"
          >
            {service.galleryHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
            {service.galleryIntro}
          </p>
        </div>

        <MaskReveal className="mt-10">
          <div
            className={cn(
              "grid gap-5",
              layout === "featured-lead"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-12"
                : "grid-cols-1 md:grid-cols-3"
            )}
          >
            {items.map((item, idx) => {
              const svg = isSvgSource(item.src);
              const isLead = layout === "featured-lead" && idx === 0;
              const isMasonryTall = layout === "editorial-masonry" && idx === 1;

              return (
                <figure
                  key={item.id}
                  className={cn(
                    "group overflow-hidden rounded-2xl border border-gold-500/45 bg-ivory-50 shadow-[var(--shadow-ivory-card)] transition-transform duration-300 hover:-translate-y-1",
                    layout === "featured-lead" &&
                      (isLead ? "md:col-span-2 lg:col-span-6" : "lg:col-span-3")
                  )}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setSelectedIndex(idx);
                    }}
                    aria-label={`Inspect ${item.title}`}
                    className="relative block w-full text-left focus-visible:outline-none"
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-ivory-200",
                        isLead
                          ? "aspect-[4/3]"
                          : isMasonryTall
                            ? "aspect-[4/4.2] md:aspect-[3/3.6]"
                            : "aspect-[4/3.6]"
                      )}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        unoptimized={svg || undefined}
                        sizes={
                          isLead
                            ? "(max-width: 1024px) 100vw, 50vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        style={{ objectPosition: item.objectPosition ?? "center" }}
                        className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/65 bg-maroon-950/75 text-gold-300 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full border border-gold-300/50 bg-maroon-950/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-300">
                      {item.isPlaceholderSlot ? "Portfolio Slot" : "Illustrative"}
                    </span>
                  </button>
                  <figcaption className="p-4 sm:p-5">
                    <h3 className="font-serif text-lg font-bold text-maroon-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-700">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </MaskReveal>
      </Container>

      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={close}
            className="fixed inset-0 bg-maroon-950/85 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-gold-400/70 bg-ivory-50 shadow-[var(--shadow-maroon-panel)]">
            <div className="flex items-center justify-between border-b border-gold-400/35 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  {selectedIndex + 1} / {items.length} &middot; {activeItem.creditLabel}
                </p>
                <p className="font-serif text-lg font-semibold text-maroon-900">
                  {activeItem.title}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-900/25 text-maroon-900 hover:bg-maroon-800 hover:text-gold-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full bg-ivory-200">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                unoptimized={isSvgSource(activeItem.src) || undefined}
                sizes="(max-width: 768px) 95vw, 680px"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between border-t border-gold-400/35 px-5 py-3">
              <button
                type="button"
                onClick={prev}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-gold-500/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-900 hover:bg-maroon-800 hover:text-gold-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <p className="hidden text-xs text-ink-500 sm:block">
                {activeItem.caption}
              </p>
              <button
                type="button"
                onClick={next}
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
