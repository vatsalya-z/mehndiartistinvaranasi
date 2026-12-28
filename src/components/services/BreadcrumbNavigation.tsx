import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbNavigationProps {
  items: BreadcrumbItem[];
  tone?: "ivory" | "maroon";
  className?: string;
}

export function BreadcrumbNavigation({
  items,
  tone = "ivory",
  className,
}: BreadcrumbNavigationProps) {
  const isDark = tone === "maroon";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-[0.06em]",
          isDark ? "text-ivory-100/80" : "text-ink-500"
        )}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  className={cn("h-3.5 w-3.5 shrink-0", isDark ? "text-gold-300/70" : "text-gold-600/80")}
                  aria-hidden="true"
                />
              ) : null}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn("font-semibold", isDark ? "text-gold-300" : "text-maroon-800")}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors hover:underline",
                    isDark ? "hover:text-gold-300" : "hover:text-maroon-800"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
