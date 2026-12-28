"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Idempotently registers GSAP ScrollTrigger on the client only.
 */
export function registerGsap(): typeof gsap {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

/**
 * Runs GSAP animations only on desktop viewports when reduced motion is off.
 * Returns a cleanup callback suitable for useEffect.
 */
export function runDesktopMotion(
  scope: Element | null,
  setup: (context: gsap.Context) => void
): () => void {
  if (typeof window === "undefined" || !scope) {
    return () => {};
  }

  registerGsap();
  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    },
    () => {
      const ctx = gsap.context((self) => setup(self), scope);
      return () => ctx.revert();
    }
  );

  return () => mm.revert();
}

export { gsap, ScrollTrigger };
