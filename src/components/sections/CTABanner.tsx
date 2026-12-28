import { ArrowRight, Sparkles } from "lucide-react";
import { FiligreeCorner, LotusDivider } from "@/components/ornaments/HennaOrnament";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface CTABannerProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  statusNote?: string;
  className?: string;
}

export function CTABanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  statusNote,
  className,
}: CTABannerProps) {
  return (
    <div
      className={cn(
        "bg-maroon-radial relative overflow-hidden rounded-[var(--radius-luxury)] border border-gold-400/40 px-6 py-14 text-center text-ivory-50 shadow-[var(--shadow-maroon-panel)] sm:px-12 md:py-18",
        className
      )}
    >
      <FiligreeCorner
        position="top-left"
        className="absolute left-3.5 top-3.5 h-8 w-8 text-gold-300/80"
      />
      <FiligreeCorner
        position="top-right"
        className="absolute right-3.5 top-3.5 h-8 w-8 text-gold-300/80"
      />
      <FiligreeCorner
        position="bottom-left"
        className="absolute bottom-3.5 left-3.5 h-8 w-8 text-gold-300/80"
      />
      <FiligreeCorner
        position="bottom-right"
        className="absolute bottom-3.5 right-3.5 h-8 w-8 text-gold-300/80"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <Badge tone="ivory">{eyebrow}</Badge>
        <h2 className="mt-6 font-serif text-[clamp(1.875rem,3.6vw,3rem)] font-medium leading-tight text-ivory-50">
          {title}
        </h2>
        <LotusDivider className="mx-auto my-5 h-6 w-56 text-gold-300/80" />
        <p className="text-sm leading-relaxed text-ivory-100/85 sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button
            href={primaryHref}
            variant="gold"
            size="lg"
            leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
          >
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button
              href={secondaryHref}
              variant="ivory"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {secondaryLabel}
            </Button>
          ) : null}
        </div>

        {statusNote ? (
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-gold-300/80">
            {statusNote}
          </p>
        ) : null}
      </div>
    </div>
  );
}
