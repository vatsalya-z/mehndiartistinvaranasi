import type { Variants } from "framer-motion";
import { motion as motionTokens } from "@/design-system/tokens";

/**
 * Shared Framer Motion variants aligned to luxury bridal timing tokens.
 */
export const cinematicReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: motionTokens.durations.cinematic,
      ease: motionTokens.easings.luxury,
    },
  },
};

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.durations.slow,
      ease: motionTokens.easings.luxury,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: motionTokens.stagger.base,
      delayChildren: 0.08,
    },
  },
};

export const luxuryCardHover = {
  y: -4,
  transition: {
    duration: motionTokens.durations.fast,
    ease: motionTokens.easings.luxury,
  },
};
