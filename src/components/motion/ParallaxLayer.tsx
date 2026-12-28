"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, runDesktopMotion } from "@/lib/motion/gsap";

interface ParallaxLayerProps {
  children: ReactNode;
  /** Subtle vertical scroll shift in percent (desktop + motion-allowed only). */
  offsetPercent?: number;
  className?: string;
}

/**
 * Lightweight GSAP ScrollTrigger parallax wrapper. Strictly disabled on mobile,
 * tablet, and when `prefers-reduced-motion: reduce` is active.
 */
export function ParallaxLayer({
  children,
  offsetPercent = 8,
  className,
}: ParallaxLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = containerRef.current;
    const target = targetRef.current;
    if (!scope || !target) return;

    return runDesktopMotion(scope, () => {
      gsap.fromTo(
        target,
        { yPercent: -offsetPercent * 0.5 },
        {
          yPercent: offsetPercent * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }, [offsetPercent]);

  return (
    <div ref={containerRef} className={className}>
      <div ref={targetRef}>{children}</div>
    </div>
  );
}
