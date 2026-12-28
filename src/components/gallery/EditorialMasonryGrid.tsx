"use client";

import { Expand, ImageOff, Sparkles } from "lucide-react";
import Image from "next/image";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import {
  buildSimilarDesignMessage,
  type GalleryPortfolioItem,
} from "@/data/gallery";
import { BLUR_DATA_URL } from "@/lib/media/image";

interface EditorialMasonryGridProps {
  items: GalleryPortfolioItem[];
  onOpenLightbox: (index: number, trigger: HTMLButtonElement) => void;
  onResetFilters: () => void;
}

export function EditorialMasonryGrid({
  items,
  onOpenLightbox,
  onResetFilters,
}: EditorialMasonryGridProps) {
  const { openConsultation } = useConsultation();

  if (items.length === 0) {
    return (
      <div className="mx-auto my-12 max-w-xl rounded-2xl border border-gold-500/50 bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] px-6 py-12 text-center shadow-[var(--shadow-ivory-card)] sm:px-10">
        <ImageOff className="mx-auto h-9 w-9 text-gold-600" strokeWidth={1.6} aria-hidden="true" />
        <h2 className="mt-4 font-serif text-2xl font-bold text-maroon-800">
          No Matching Designs Yet
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          Verified studio-owned portfolio photographs have not been uploaded yet.
          Switch back to all designs to browse our licensed illustrative
          inspiration collection.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onResetFilters}
            className="maroon-pill-gradient inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold-300/55 px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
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
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-500/65 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
          >
            <Sparkles className="h-4 w-4 text-gold-700" aria-hidden="true" />
            <span>Request Photos</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-5 min-[420px]:columns-2 lg:columns-3">
      {items.map((item, idx) => (
        <figure
          key={item.id}
          className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-gold-500/45 bg-ivory-50 shadow-[var(--shadow-ivory-card)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-[var(--shadow-ivory-card-hover)]"
        >
          <button
            type="button"
            onClick={(e) => onOpenLightbox(idx, e.currentTarget)}
            aria-label={`Open ${item.title} in fullscreen viewer`}
            className="group relative block w-full overflow-hidden bg-ivory-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={item.width}
              height={item.height}
              priority={idx < 3}
              loading={idx < 3 ? undefined : "lazy"}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              sizes="(max-width: 419px) 100vw, (max-width: 1023px) 50vw, 33vw"
              style={{ objectPosition: item.objectPosition ?? "center" }}
              className="h-auto w-full object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-[1.04]"
            />

            <span
              aria-hidden="true"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/70 bg-maroon-950/75 text-gold-300 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Expand className="h-4 w-4" />
            </span>

            <span className="absolute bottom-3 left-3 rounded-full border border-gold-300/50 bg-maroon-950/82 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-300 backdrop-blur-xs">
              {item.portfolioVerified ? "Studio Portfolio" : "Illustrative"}
            </span>
          </button>

          <figcaption className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                {item.categoryLabel}
              </p>
              <span className="text-[10px] font-medium text-ink-500">
                {item.id}
              </span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-bold leading-snug text-maroon-900">
              {item.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-[13px]">
              {item.caption}
            </p>
            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-gold-500/20 pt-3">
              <button
                type="button"
                onClick={() =>
                  openConsultation(
                    `Enquiry: ${item.title}`,
                    buildSimilarDesignMessage(item)
                  )
                }
                className="text-xs font-semibold uppercase tracking-[0.12em] text-maroon-800 transition-colors hover:text-gold-700"
              >
                Book Similar
              </button>
              <span className="text-[10.5px] text-ink-500">
                {item.portfolioVerified ? "Verified work" : "Licensed photo"}
              </span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
