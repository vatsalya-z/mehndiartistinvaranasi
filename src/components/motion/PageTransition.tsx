"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { motion as motionTokens } from "@/design-system/tokens";

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Subtle, non-blocking page entrance transition.
 * Never introduces a blank screen delay or breaks SSR/SEO rendering.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0.96, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: motionTokens.durations.base,
        ease: motionTokens.easings.luxury,
      }}
    >
      {children}
    </motion.div>
  );
}
