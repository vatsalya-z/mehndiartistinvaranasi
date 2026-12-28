"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/cn";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
}

interface GalleryGridProps {
  items: GalleryItem[];
  categories?: string[];
  className?: string;
}

/**
 * Reusable responsive portfolio grid with accessible category filters and
 * keyboard-navigable lightbox modal (Escape, ArrowLeft, ArrowRight, focus restore).
 */
export function GalleryGrid({
  items,
  categories,
  className,
}: GalleryGridProps) {
  const derivedCategories = useMemo(() => {
    if (categories && categories.length > 0) {
      return ["All", ...categories.filter((c) => c !== "All")];
    }
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [categories, items]);

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <div className={className}>
      {derivedCategories.length > 2 ? (
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mb-8 flex flex-wrap items-center gap-2.5"
        >
          {derivedCategories.map((category) => {
            const pressed = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={pressed}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-200",
                  pressed
                    ? "border-maroon-900 bg-maroon-900 text-gold-300"
                    : "border-gold-500/40 bg-ivory-50 text-ink-700 hover:border-maroon-900/50 hover:text-maroon-900"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-[var(--radius-luxury)] border border-gold-500/30 bg-ivory-50 shadow-[var(--shadow-ivory-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-ivory-card-hover)]"
          >
            <button
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setSelectedIndex(idx);
              }}
              aria-label={`Inspect ${item.title}`}
              className="relative block w-full text-left focus-visible:outline-none"
            >
              <OptimizedImage
                src={item.src}
                alt={item.alt}
                aspectRatio="arch"
                sizesPreset="galleryCard"
                className="transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-[1.03]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/60 bg-maroon-950/75 text-gold-300 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
              {item.isPlaceholder ? (
                <span className="absolute bottom-3 left-3 rounded-full border border-gold-300/50 bg-maroon-950/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-300 backdrop-blur-xs">
                  Placeholder Artwork
                </span>
              ) : null}
            </button>
            <figcaption className="p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-700">
                {item.category}
              </p>
              <h3 className="mt-1 font-serif text-xl font-medium text-maroon-900">
                {item.title}
              </h3>
              {item.caption ? (
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {item.caption}
                </p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
        >
          <div
            aria-hidden="true"
            onClick={closeLightbox}
            className="fixed inset-0 bg-maroon-950/85 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[var(--radius-luxury)] border border-gold-400/45 bg-ivory-50 shadow-[var(--shadow-maroon-panel)]">
            <div className="flex items-center justify-between border-b border-gold-500/25 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                  {activeItem.category} &middot; {selectedIndex + 1} /{" "}
                  {filteredItems.length}
                </p>
                <p className="font-serif text-lg font-medium text-maroon-900">
                  {activeItem.title}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-900/25 text-maroon-900 transition-colors hover:bg-maroon-900 hover:text-gold-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mx-auto max-h-[65svh] overflow-hidden bg-ivory-200 p-4">
              <div className="mx-auto max-w-sm">
                <OptimizedImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  aspectRatio="arch"
                  sizesPreset="featureSplit"
                  containerClassName="rounded-lg border border-gold-500/30"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-gold-500/25 px-5 py-3.5">
              <button
                type="button"
                onClick={showPrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon-900/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-maroon-900 transition-colors hover:bg-maroon-900 hover:text-gold-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <p className="hidden text-center text-xs text-ink-500 sm:block">
                Use Arrow keys to navigate &middot; Esc to close
              </p>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon-900/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-maroon-900 transition-colors hover:bg-maroon-900 hover:text-gold-300"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
