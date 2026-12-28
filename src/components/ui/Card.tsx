"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { FiligreeCorner } from "@/components/ornaments/HennaOrnament";
import { cn } from "@/lib/cn";
import { luxuryCardHover } from "@/lib/motion/presets";

export type CardVariant = "ivory" | "elevated" | "maroon";

const VARIANT_CLASSES: Record<CardVariant, string> = {
  ivory:
    "bg-ivory-50/90 border border-gold-500/30 text-ink-900 shadow-[var(--shadow-ivory-card)]",
  elevated:
    "bg-ivory-50 border border-gold-500/40 text-ink-900 shadow-[var(--shadow-ivory-card)] hover:shadow-[var(--shadow-ivory-card-hover)]",
  maroon:
    "bg-maroon-radial border border-gold-400/35 text-ivory-50 shadow-[var(--shadow-maroon-panel)]",
};

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  withFiligree?: boolean;
  interactive?: boolean;
  className?: string;
}

export function Card({
  children,
  variant = "ivory",
  withFiligree = false,
  interactive = true,
  className,
}: CardProps) {
  const cornerColor = variant === "maroon" ? "text-gold-300/75" : "text-gold-600/65";

  return (
    <motion.div
      whileHover={interactive ? luxuryCardHover : undefined}
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-luxury)] p-6 sm:p-7 transition-shadow duration-300",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {withFiligree ? (
        <>
          <FiligreeCorner
            position="top-left"
            className={cn("absolute left-2.5 top-2.5 h-6 w-6", cornerColor)}
          />
          <FiligreeCorner
            position="top-right"
            className={cn("absolute right-2.5 top-2.5 h-6 w-6", cornerColor)}
          />
          <FiligreeCorner
            position="bottom-left"
            className={cn("absolute bottom-2.5 left-2.5 h-6 w-6", cornerColor)}
          />
          <FiligreeCorner
            position="bottom-right"
            className={cn("absolute bottom-2.5 right-2.5 h-6 w-6", cornerColor)}
          />
        </>
      ) : null}
      {children}
    </motion.div>
  );
}
