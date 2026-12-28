"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  type GalleryCategorySlug,
} from "@/data/gallery";
import { cn } from "@/lib/cn";

export type GalleryViewMode = "masonry" | "list";

interface CategoryFilterBarProps {
  activeCategory: GalleryCategorySlug;
  onSelectCategory: (category: GalleryCategorySlug) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  verifiedOnly: boolean;
  onToggleVerifiedOnly: () => void;
  viewMode: GalleryViewMode;
  onChangeViewMode: (mode: GalleryViewMode) => void;
  resultCount: number;
  totalCount: number;
}

export function CategoryFilterBar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  verifiedOnly,
  onToggleVerifiedOnly,
  viewMode,
  onChangeViewMode,
  resultCount,
  totalCount,
}: CategoryFilterBarProps) {
  return (
    <div className="space-y-5">
      {/* Top Controls Bar: Search Input + Verified Studio Switch + View Mode Toggle */}
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Functional Search Input */}
        <div className="relative flex-1 md:max-w-[560px]">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5449]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search designs (e.g. bridal, arabic, jaali, floral...)"
            aria-label="Search mehndi designs"
            className="min-h-[46px] w-full rounded-full border border-[#DFC496] bg-[#FFFDF9] pl-11 pr-10 text-[13.5px] text-[#3B2822] shadow-[0_6px_18px_-12px_rgba(63,11,23,0.16)] placeholder:text-[#806C60] focus:border-[#C99A45] focus:outline-2 focus:outline-offset-0 focus:outline-[#E5C78E]/60"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#6B5449] transition-colors hover:bg-[#F5E9D7] hover:text-[#4A0D18]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Right Controls: Verified Switch + Masonry/List Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          <button
            type="button"
            role="switch"
            aria-checked={verifiedOnly}
            onClick={onToggleVerifiedOnly}
            className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-[#DFC496] bg-[#FFFDF9] px-4 py-1.5 text-[12.5px] font-semibold text-[#3B2822] shadow-xs transition-colors hover:border-[#C99A45]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-200",
                verifiedOnly
                  ? "border-[#650D22] bg-[#650D22]"
                  : "border-[#D4B88A] bg-[#F2E5D2]"
              )}
            >
              <span
                className={cn(
                  "h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform duration-200",
                  verifiedOnly ? "translate-x-[18px]" : "translate-x-[2px]"
                )}
              />
            </span>
            <span className="whitespace-nowrap">Verified Studio Only</span>
          </button>

          {/* Segmented View Switcher */}
          <div
            role="group"
            aria-label="Gallery view layout"
            className="inline-flex items-center rounded-full border border-[#DFC496] bg-[#FFFDF9] p-1 shadow-xs"
          >
            <button
              type="button"
              aria-label="Masonry grid view"
              aria-pressed={viewMode === "masonry"}
              onClick={() => onChangeViewMode("masonry")}
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                viewMode === "masonry"
                  ? "bg-[#650D22] text-ivory-50"
                  : "text-[#6B5449] hover:text-[#4A0D18]"
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Editorial list view"
              aria-pressed={viewMode === "list"}
              onClick={() => onChangeViewMode("list")}
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                viewMode === "list"
                  ? "bg-[#650D22] text-ivory-50"
                  : "text-[#6B5449] hover:text-[#4A0D18]"
              )}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* 11 Category Filter Pills: horizontal scroll on mobile, balanced centered 2 rows on desktop */}
      <div
        role="group"
        aria-label="Filter gallery by mehndi category"
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-auto sm:max-w-[1040px] sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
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
                "min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-[12.5px] font-semibold tracking-[0.02em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A45]",
                isActive
                  ? "maroon-pill-gradient border-[#D4AF6D]/75 text-white shadow-[0_6px_16px_-6px_rgba(63,11,23,0.48)]"
                  : "border-[#DFC496] bg-[#FFFDF9] text-[#4A0D18] hover:border-[#C99A45] hover:bg-[#F5E9D7]"
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Live Region Status & Honest Disclosure */}
      <p
        aria-live="polite"
        className="text-center text-[11.5px] text-[#6B5449]"
      >
        Showing <span className="font-semibold text-[#4A0D18]">{resultCount}</span>{" "}
        of {totalCount} {totalCount === 1 ? "design" : "designs"}
        {verifiedOnly
          ? " — Verified Studio Portfolio only"
          : " — Licensed illustrative inspirations (verified studio photos will replace placeholders before launch)"}
      </p>
    </div>
  );
}
