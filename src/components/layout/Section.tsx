import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "ivory" | "ivory-muted" | "maroon" | "maroon-deep";
export type SectionSpacing = "sm" | "md" | "lg";

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  ivory: "bg-ivory-50 text-ink-900",
  "ivory-muted": "bg-ivory-100 text-ink-900",
  maroon: "bg-maroon-900 text-ivory-50",
  "maroon-deep": "bg-maroon-radial text-ivory-50",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-12 md:py-16 lg:py-20",
  md: "py-16 md:py-20 lg:py-24",
  lg: "py-20 md:py-28 lg:py-32",
};

interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  hairlineTop?: boolean;
  hairlineBottom?: boolean;
  className?: string;
}

export function Section({
  id,
  children,
  surface = "ivory",
  spacing = "md",
  hairlineTop = false,
  hairlineBottom = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-x-clip",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        className
      )}
    >
      {hairlineTop ? (
        <div aria-hidden="true" className="gold-hairline absolute inset-x-0 top-0 h-px" />
      ) : null}
      {children}
      {hairlineBottom ? (
        <div aria-hidden="true" className="gold-hairline absolute inset-x-0 bottom-0 h-px" />
      ) : null}
    </section>
  );
}
