"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CategoryFilterBar,
  type GalleryViewMode,
} from "@/components/gallery/CategoryFilterBar";
import { EditorialMasonryGrid } from "@/components/gallery/EditorialMasonryGrid";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import {
  isValidGalleryCategory,
  type GalleryCategorySlug,
  type GalleryPortfolioItem,
} from "@/data/gallery";
import { cn } from "@/lib/cn";

const PAGE_SIZE = 8;

interface GalleryExperienceProps {
  items: GalleryPortfolioItem[];
}

export function GalleryExperience({ items }: GalleryExperienceProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategorySlug>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<GalleryViewMode>("masonry");
  const [currentPage, setCurrentPage] = useState(1);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Sync optional `?category=` URL query param on client mount while keeping static build
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (isValidGalleryCategory(cat)) {
      queueMicrotask(() => setActiveCategory(cat));
    }
  }, []);

  const handleSelectCategory = useCallback((category: GalleryCategorySlug) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setLightboxIndex(null);
    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
    setLightboxIndex(null);
  }, []);

  const handleToggleVerifiedOnly = useCallback(() => {
    setVerifiedOnly((prev) => !prev);
    setCurrentPage(1);
    setLightboxIndex(null);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setVerifiedOnly(false);
    setCurrentPage(1);
    handleSelectCategory("all");
  }, [handleSelectCategory]);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const verMatch = !verifiedOnly || item.portfolioVerified;
      const searchMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q) ||
        item.alt.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return catMatch && verMatch && searchMatch;
    });
  }, [items, activeCategory, verifiedOnly, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStartIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = useMemo(
    () => filteredItems.slice(pageStartIndex, pageStartIndex + PAGE_SIZE),
    [filteredItems, pageStartIndex]
  );

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    setLightboxIndex(null);
    if (sectionRef.current) {
      const top = Math.max(0, sectionRef.current.offsetTop - 80);
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const handleOpenLightbox = useCallback(
    (localIndex: number, trigger: HTMLButtonElement) => {
      lastTriggerRef.current = trigger;
      setLightboxIndex(pageStartIndex + localIndex);
    },
    [pageStartIndex]
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Mehndi design gallery collection"
      className="bg-gradient-to-b from-[#FFF9F0] via-[#FFF6E9] to-[#FAF0E1] py-8 sm:py-11 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <CategoryFilterBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          verifiedOnly={verifiedOnly}
          onToggleVerifiedOnly={handleToggleVerifiedOnly}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          resultCount={filteredItems.length}
          totalCount={items.length}
        />

        <div className="mt-7">
          <EditorialMasonryGrid
            items={pageItems}
            viewMode={viewMode}
            savedIds={savedIds}
            verifiedOnly={verifiedOnly}
            searchQuery={searchQuery}
            onToggleSave={handleToggleSave}
            onOpenLightbox={handleOpenLightbox}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Accessible Pagination Controls */}
        {filteredItems.length > 0 && totalPages > 1 ? (
          <nav
            aria-label="Gallery pagination"
            className="mt-9 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(safePage - 1)}
              aria-label="Previous gallery page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC496] bg-[#FFFDF9] text-[#4A0D18] transition-colors hover:border-[#C99A45] hover:bg-[#F5E9D7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => {
              const pageNum = i + 1;
              const isCurrent = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={`Page ${pageNum}`}
                  className={cn(
                    "inline-flex h-9 min-w-[36px] items-center justify-center rounded-full border px-3 text-[13px] font-semibold transition-all",
                    isCurrent
                      ? "maroon-pill-gradient border-[#D4AF6D]/70 text-white shadow-xs"
                      : "border-[#DFC496] bg-[#FFFDF9] text-[#4A0D18] hover:border-[#C99A45] hover:bg-[#F5E9D7]"
                  )}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              aria-label="Next gallery page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC496] bg-[#FFFDF9] text-[#4A0D18] transition-colors hover:border-[#C99A45] hover:bg-[#F5E9D7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        ) : null}
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
