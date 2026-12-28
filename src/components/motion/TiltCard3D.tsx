"use client";

import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface TiltCard3DProps {
  children: ReactNode;
  maxTilt?: number;
  baseRotateZ?: number;
  className?: string;
}

/**
 * Interactive 3D perspective card wrapper with subtle rotateX/rotateY tilt
 * and gold specular sheen. Automatically flat on reduced-motion & touch devices.
 */
export function TiltCard3D({
  children,
  maxTilt = 6,
  baseRotateZ = 0,
  className,
}: TiltCard3DProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string>(
    baseRotateZ !== 0 ? `rotate(${baseRotateZ}deg)` : ""
  );
  const [glare, setGlare] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;

      setTransform(
        `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px) scale(1.02)`
      );
      setGlare({ x: px * 100, y: py * 100, active: true });
    },
    [maxTilt, prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setTransform(baseRotateZ !== 0 ? `rotate(${baseRotateZ}deg)` : "");
    setGlare((prev) => ({ ...prev, active: false }));
  }, [baseRotateZ]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative transition-transform duration-300 ease-[var(--ease-luxury)] will-change-transform",
        className
      )}
    >
      {children}
      {!prefersReducedMotion && glare.active ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-40 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 240, 198, 0.55), transparent 60%)`,
          }}
        />
      ) : null}
    </div>
  );
}
