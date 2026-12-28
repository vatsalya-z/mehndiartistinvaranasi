"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { motion as motionTokens } from "@/design-system/tokens";

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Refined vertical clip-path image reveal respecting reduced-motion settings.
 */
export function MaskReveal({ children, delay = 0.08, className }: MaskRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0% round 12px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: motionTokens.durations.slow,
        ease: motionTokens.easings.luxury,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
