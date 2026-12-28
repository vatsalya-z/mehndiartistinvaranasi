"use client";

import { ShieldCheck } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  type GalleryCategorySlug,
} from "@/data/gallery";
import { cn } from "@/lib/cn";

interface CategoryFilterBarProps {
  activeCategory: GalleryCategorySlug;
  onSelectCategory: (category: GalleryCategorySlug) => void;
  verifiedOnly: boolean;
  onToggleVerifiedOnly: () => void;
  resultCount: number;
  totalCount: number;
}

export function CategoryFilterBar({
  activeCategory,
  onSelectCategory,
  verifiedOnly,
  onToggleVerifiedOnly,
  resultCount,
  totalCount,
}: CategoryFilterBarProps) {
  return (
    <div className="space-y-4">
      {/* Category tabs: horizontally scrollable on mobile, wrapping centered on desktop */}
      <div
        role="group"
        aria-label="Filter gallery by mehndi category"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category.slug)}
              className={cn(
                "min-h-[42px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                isActive
                  ? "maroon-pill-gradient border-gold-300/60 text-white shadow-[0_6px_16px_-6px_rgba(63,11,23,0.45)]"
                  : "border-gold-500/45 bg-ivory-50 text-ink-900 hover:border-maroon-800/45 hover:bg-gold-100/70 hover:text-maroon-800"
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Status row: live count + authentic verified-only toggle */}
      <div className="flex flex-col items-center justify-between gap-3 border-b border-gold-500/25 pb-4 text-xs sm:flex-row">
        <p aria-live="polite" className="text-ink-700">
          Showing{" "}
          <span className="font-semibold text-maroon-800">{resultCount}</span>{" "}
          of {totalCount} {totalCount === 1 ? "design" : "designs"}
          {verifiedOnly ? " (Verified Studio Portfolio only)" : " (Illustrative inspirations)"}
        </p>

        <button
          type="button"
          aria-pressed={verifiedOnly}
          onClick={onToggleVerifiedOnly}
          className={cn(
            "inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 font-semibold tracking-[0.04em] transition-colors",
            verifiedOnly
              ? "border-maroon-800 bg-maroon-800 text-gold-300"
              : "border-gold-500/50 bg-ivory-50 text-maroon-900 hover:bg-gold-100"
          )}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verified Studio Only</span>
        </button>
      </div>
    </div>
  );
}
