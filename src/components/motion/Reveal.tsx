"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";
import { cinematicReveal, fadeUp } from "@/lib/motion/presets";

interface RevealProps {
  children: ReactNode;
  variant?: "fadeUp" | "cinematic";
  delay?: number;
  className?: string;
}

const VARIANT_MAP: Record<"fadeUp" | "cinematic", Variants> = {
  fadeUp,
  cinematic: cinematicReveal,
};

/**
 * Viewport-triggered reveal wrapper honoring `prefers-reduced-motion`.
 * Under reduced motion, renders immediately visible with zero fade delay.
 */
export function Reveal({
  children,
  variant = "fadeUp",
  delay = 0,
  className,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const selected = VARIANT_MAP[variant];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={selected}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
