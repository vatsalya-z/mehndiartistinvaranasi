"use client";

import { motion } from "framer-motion";
import { Heart, ImageOff, Sparkles, ZoomIn } from "lucide-react";
import Image from "next/image";
import type { GalleryViewMode } from "@/components/gallery/CategoryFilterBar";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import {
  buildSimilarDesignMessage,
  type GalleryPortfolioItem,
} from "@/data/gallery";
import { cn } from "@/lib/cn";
import { BLUR_DATA_URL } from "@/lib/media/image";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface EditorialMasonryGridProps {
  items: GalleryPortfolioItem[];
  viewMode: GalleryViewMode;
  savedIds: Set<string>;
  verifiedOnly: boolean;
  searchQuery: string;
  onToggleSave: (id: string) => void;
  onOpenLightbox: (localIndex: number, trigger: HTMLButtonElement) => void;
  onResetFilters: () => void;
}

export function EditorialMasonryGrid({
  items,
  viewMode,
  savedIds,
  verifiedOnly,
  searchQuery,
  onToggleSave,
  onOpenLightbox,
  onResetFilters,
}: EditorialMasonryGridProps) {
  const { openConsultation } = useConsultation();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (items.length === 0) {
    return (
      <div className="mx-auto my-10 max-w-xl rounded-2xl border border-[#DFC496] bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] px-6 py-12 text-center shadow-[0_14px_30px_-16px_rgba(63,11,23,0.18)] sm:px-10">
        <ImageOff
          className="mx-auto h-9 w-9 text-[#B88635]"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <h2 className="mt-4 font-serif text-2xl font-bold text-[#4A0D18]">
          No Matching Designs Found
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#493326]">
          {verifiedOnly
            ? "Verified studio-owned portfolio photographs have not been uploaded yet. Turn off Verified Studio Only to browse our licensed illustrative inspiration collection."
            : `No designs matched "${searchQuery.trim()}". Try clearing the search or choosing another category.`}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onResetFilters}
            className="maroon-pill-gradient inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D4AF6D]/70 px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            View All Designs
          </button>
          <button
            type="button"
            onClick={() =>
              openConsultation(
                "Request Studio Portfolio",
                "Namaste, could you share recent bridal or festive mehndi photographs from your Varanasi work?"
              )
            }
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C99A45]/75 bg-[#FFFBF4] px-6 py-2.5 text-sm font-semibold text-[#4A0D18] hover:bg-[#F5E9D7]"
          >
            <Sparkles className="h-4 w-4 text-[#9E7129]" aria-hidden="true" />
            <span>Request Photos</span>
          </button>
        </div>
      </div>
    );
  }

  /* ===================== EDITORIAL DETAIL LIST VIEW ===================== */
  if (viewMode === "list") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item, idx) => {
          const isSaved = savedIds.has(item.id);
          return (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#DFC291] bg-[#FFFDF9] shadow-[0_10px_24px_-14px_rgba(63,11,23,0.18)] transition-all hover:border-[#C99A45] sm:flex-row"
            >
              <button
                type="button"
                onClick={(e) => onOpenLightbox(idx, e.currentTarget)}
                aria-label={`Open ${item.title} in fullscreen viewer`}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-ivory-200 sm:aspect-auto sm:w-[190px]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  style={{ objectPosition: item.objectPosition ?? "center" }}
                  className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                />
              </button>

              <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#4B0818] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory-50">
                      {item.categoryLabel}
                    </span>
                    <button
                      type="button"
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                      onClick={() => onToggleSave(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFC496] bg-[#FFFBF4] text-[#650D22] transition-colors hover:bg-[#F5E9D7]"
                    >
                      <Heart
                        className={cn("h-4 w-4", isSaved && "fill-[#650D22]")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-[#4A0D18]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#493326]">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#C99A45]/20 pt-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation(
                        `Enquiry: ${item.title}`,
                        buildSimilarDesignMessage(item)
                      )
                    }
                    className="text-xs font-bold uppercase tracking-[0.12em] text-[#650D22] transition-colors hover:text-[#9E7129]"
                  >
                    Book Similar
                  </button>
                  <span className="text-[10.5px] text-[#6B5449]">
                    {item.portfolioVerified ? "Verified studio work" : "Illustrative preview"}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    );
  }

  /* ===================== BALANCED 4-COLUMN EDITORIAL MASONRY WALL ===================== */
  const useEditorialBento = items.length === 8;

  // Exact 8-card Page 1 bento placements: each of the 4 columns sums to exactly 6 rows (zero gaps!)
  const BENTO_SLOT_CLASSES: Record<string, string> = {
    "MV-GAL-01": "lg:col-start-1 lg:row-start-1 lg:row-span-3",
    "MV-GAL-02": "lg:col-start-1 lg:row-start-4 lg:row-span-3",
    "MV-GAL-05": "lg:col-start-2 lg:row-start-1 lg:row-span-6",
    "MV-GAL-03": "lg:col-start-3 lg:row-start-1 lg:row-span-2",
    "MV-GAL-04": "lg:col-start-3 lg:row-start-3 lg:row-span-2",
    "MV-GAL-06": "lg:col-start-3 lg:row-start-5 lg:row-span-2",
    "MV-GAL-07": "lg:col-start-4 lg:row-start-1 lg:row-span-3",
    "MV-GAL-08": "lg:col-start-4 lg:row-start-4 lg:row-span-3",
  };

  return (
    <div
      className={cn(
        "grid gap-2.5 sm:gap-4",
        useEditorialBento
          ? "grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(6,84px)] xl:grid-rows-[repeat(6,94px)]"
          : "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      )}
    >
      {items.map((item, idx) => {
        const isSaved = savedIds.has(item.id);
        const bentoClass = useEditorialBento ? BENTO_SLOT_CLASSES[item.id] : undefined;
        return (
          <motion.figure
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "group relative overflow-hidden rounded-xl border-[1.5px] border-[#DFC291] bg-ivory-100 shadow-[0_12px_26px_-14px_rgba(63,11,23,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A45] hover:shadow-[0_20px_38px_-14px_rgba(63,11,23,0.3)] sm:rounded-2xl",
              useEditorialBento
                ? cn("aspect-[4/4.2] sm:aspect-[4/3.2] lg:aspect-auto lg:h-full", bentoClass)
                : "aspect-[4/4.2] sm:aspect-[4/3.2]"
            )}
          >
            <button
              type="button"
              onClick={(e) => onOpenLightbox(idx, e.currentTarget)}
              aria-label={`Open ${item.title} in fullscreen viewer`}
              className="relative block h-full w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C99A45]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                priority={idx < 4}
                loading={idx < 4 ? undefined : "lazy"}
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                sizes="(max-width: 1023px) 50vw, 25vw"
                style={{ objectPosition: item.objectPosition ?? "center" }}
                className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-[1.04]"
              />

              {/* Subtle bottom dark vignette so category pill reads crisply */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#24030B]/70 via-[#24030B]/25 to-transparent"
              />

              {/* Bottom-Left Deep Burgundy Category Pill */}
              <span className="absolute bottom-2 left-2 max-w-[calc(100%-3rem)] truncate rounded-full border border-[#DFB565]/60 bg-[#4B0818]/92 px-2 py-0.5 text-[10px] font-medium tracking-[0.01em] text-ivory-50 shadow-xs backdrop-blur-xs sm:bottom-3 sm:left-3 sm:max-w-[68%] sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[0.02em]">
                {item.categoryLabel}
              </span>

              {/* Bottom-Right Zoom Control Badge */}
              <span
                aria-hidden="true"
                className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB565]/75 bg-[#3B0613]/85 text-ivory-50 shadow-xs backdrop-blur-xs transition-transform duration-200 group-hover:scale-108 group-hover:bg-[#650D22] sm:bottom-2.5 sm:right-2.5 sm:h-8 sm:w-8"
              >
                <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </button>

            {/* Top-Right Save / Favorite Heart Toggle */}
            <button
              type="button"
              aria-pressed={isSaved}
              aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(item.id);
              }}
              className="absolute right-2 top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB565]/70 bg-[#3B0613]/72 text-ivory-50 backdrop-blur-xs transition-all duration-200 hover:scale-108 hover:bg-[#650D22] sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
            >
              <Heart
                className={cn(
                  "h-3.5 w-3.5 transition-colors sm:h-4 sm:w-4",
                  isSaved ? "fill-[#E8C073] text-[#E8C073]" : "text-ivory-50"
                )}
                aria-hidden="true"
              />
            </button>

            <figcaption className="sr-only">
              {item.title} — {item.caption} ({item.attribution})
            </figcaption>
          </motion.figure>
        );
      })}
    </div>
  );
}
