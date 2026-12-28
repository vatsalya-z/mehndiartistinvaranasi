"use client";

import { RosePetalSvg } from "@/components/ornaments/HennaOrnament";
import { cn } from "@/lib/cn";

interface FloatingPetalSpec {
  id: string;
  className: string;
  variant: 0 | 1 | 2;
  animation: "animate-petal-a" | "animate-petal-b";
  delay: string;
  desktopOnly?: boolean;
}

const DEFAULT_PETALS: FloatingPetalSpec[] = [
  {
    id: "p1",
    className: "left-[2%] top-[28%] h-7 w-7 opacity-90",
    variant: 0,
    animation: "animate-petal-a",
    delay: "0s",
    desktopOnly: true,
  },
  {
    id: "p2",
    className: "left-[3.5%] bottom-[22%] h-6 w-6 opacity-85",
    variant: 1,
    animation: "animate-petal-b",
    delay: "1.2s",
    desktopOnly: true,
  },
  {
    id: "p3",
    className: "left-[45%] top-[9%] h-5 w-5 sm:h-6 sm:w-6 opacity-85",
    variant: 2,
    animation: "animate-petal-a",
    delay: "2.1s",
  },
  {
    id: "p4",
    className: "left-[51%] bottom-[28%] h-6 w-6 opacity-85",
    variant: 0,
    animation: "animate-petal-b",
    delay: "0.7s",
    desktopOnly: true,
  },
  {
    id: "p5",
    className: "right-[2.5%] bottom-[20%] h-6 w-6 opacity-90",
    variant: 1,
    animation: "animate-petal-a",
    delay: "1.8s",
    desktopOnly: true,
  },
];

interface FloatingPetalsProps {
  className?: string;
  petals?: FloatingPetalSpec[];
}

/**
 * Controlled GPU-only floating crimson rose petals positioned exclusively in
 * open margins so petals never obscure headline or subtitle typography.
 */
export function FloatingPetals({
  className,
  petals = DEFAULT_PETALS,
}: FloatingPetalsProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className={cn(
            "absolute will-change-transform",
            petal.animation,
            petal.desktopOnly && "hidden lg:block",
            petal.className
          )}
          style={{ animationDelay: petal.delay }}
        >
          <RosePetalSvg variant={petal.variant} className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}
