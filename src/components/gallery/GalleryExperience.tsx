"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { CategoryFilterBar } from "@/components/gallery/CategoryFilterBar";
import { EditorialMasonryGrid } from "@/components/gallery/EditorialMasonryGrid";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import {
  isValidGalleryCategory,
  type GalleryCategorySlug,
  type GalleryPortfolioItem,
} from "@/data/gallery";

interface GalleryExperienceProps {
  items: GalleryPortfolioItem[];
}

export function GalleryExperience({ items }: GalleryExperienceProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategorySlug>("all");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Read optional `?category=` filter on client mount while keeping page static & SSR-crawlable
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (isValidGalleryCategory(cat)) {
      queueMicrotask(() => setActiveCategory(cat));
    }
  }, []);

  const handleSelectCategory = useCallback((category: GalleryCategorySlug) => {
    setActiveCategory(category);
    setLightboxIndex(null);
    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const handleResetFilters = useCallback(() => {
    setVerifiedOnly(false);
    handleSelectCategory("all");
  }, [handleSelectCategory]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const verMatch = !verifiedOnly || item.portfolioVerified;
      return catMatch && verMatch;
    });
  }, [items, activeCategory, verifiedOnly]);

  const handleOpenLightbox = useCallback(
    (index: number, trigger: HTMLButtonElement) => {
      lastTriggerRef.current = trigger;
      setLightboxIndex(index);
    },
    []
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
      aria-label="Mehndi design gallery collection"
      className="bg-ivory-50 py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <CategoryFilterBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          verifiedOnly={verifiedOnly}
          onToggleVerifiedOnly={() => {
            setVerifiedOnly((prev) => !prev);
            setLightboxIndex(null);
          }}
          resultCount={filteredItems.length}
          totalCount={items.length}
        />

        <div className="mt-8">
          <EditorialMasonryGrid
            items={filteredItems}
            onOpenLightbox={handleOpenLightbox}
            onResetFilters={handleResetFilters}
          />
        </div>
      </Container>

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
