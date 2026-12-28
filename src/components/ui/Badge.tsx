import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "maroon" | "gold" | "ivory";

const TONE_CLASSES: Record<BadgeTone, string> = {
  maroon: "border-maroon-900/20 bg-maroon-100/70 text-maroon-900",
  gold: "border-gold-500/45 bg-gold-100/80 text-gold-700",
  ivory: "border-gold-300/40 bg-ivory-50/10 text-gold-300",
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  withDiamond?: boolean;
  className?: string;
}

export function Badge({
  children,
  tone = "gold",
  withDiamond = true,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]",
        TONE_CLASSES[tone],
        className
      )}
    >
      {withDiamond ? (
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rotate-45 bg-current opacity-85"
        />
      ) : null}
      {children}
    </span>
  );
}
