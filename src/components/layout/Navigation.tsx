"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { resolveNavHref, type NavItem } from "@/config/navigation";
import { cn } from "@/lib/cn";

interface NavigationProps {
  items: NavItem[];
  orientation?: "horizontal" | "vertical";
  tone?: "ivory" | "maroon";
  onNavigate?: () => void;
  ariaLabel?: string;
  className?: string;
}

export function Navigation({
  items,
  orientation = "horizontal",
  tone = "ivory",
  onNavigate,
  ariaLabel = "Primary navigation",
  className,
}: NavigationProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const isDark = tone === "maroon";

  if (orientation === "vertical") {
    return (
      <nav aria-label={ariaLabel} className={className}>
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const href = resolveNavHref(item);
            const isExpanded = openMenu === item.label;
            const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);

            return (
              <li key={item.label}>
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={href}
                    onClick={onNavigate}
                    className={cn(
                      "flex min-h-[44px] flex-1 items-center rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors",
                      isDark
                        ? "text-ivory-50 hover:bg-white/10 hover:text-gold-300"
                        : "text-maroon-900 hover:bg-maroon-100/60"
                    )}
                  >
                    {item.label}
                  </Link>
                  {hasDropdown ? (
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isExpanded ? null : item.label)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${item.label} submenu`}
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors",
                        isDark
                          ? "text-gold-300 hover:bg-white/10"
                          : "text-maroon-800 hover:bg-maroon-100/60"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                </div>

                {hasDropdown && isExpanded ? (
                  <ul className="mb-2 ml-4 mt-1 space-y-0.5 border-l border-gold-300/35 pl-3">
                    {item.dropdown!.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          onClick={() => {
                            setOpenMenu(null);
                            onNavigate?.();
                          }}
                          className={cn(
                            "flex min-h-[40px] items-center rounded-md px-2.5 text-sm transition-colors",
                            isDark
                              ? "text-ivory-100/80 hover:text-gold-300"
                              : "text-ink-700 hover:text-maroon-800"
                          )}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="flex items-center gap-1.5 xl:gap-3">
        {items.map((item) => {
          const href = resolveNavHref(item);
          const isServiceSubRoute =
            item.href === "/services" &&
            (pathname === "/services" || pathname.startsWith("/services/"));
          const isActive =
            (item.href === "/" && pathname === "/") ||
            (item.href !== "/" && pathname === item.href) ||
            Boolean(isServiceSubRoute);
          const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
          const isOpen = openMenu === item.label;

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => hasDropdown && setOpenMenu(item.label)}
              onMouseLeave={() => hasDropdown && setOpenMenu(null)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpenMenu(null);
              }}
            >
              {isActive ? (
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpenMenu(null)}
                  className="maroon-pill-gradient inline-flex items-center gap-1 rounded-full border border-gold-400/50 px-5 py-1.5 text-[13.5px] font-medium text-white shadow-[0_4px_14px_-4px_rgba(63,11,23,0.45)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>{item.label}</span>
                  {hasDropdown ? (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-gold-300 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              ) : (
                <div className="inline-flex items-center">
                  <Link
                    href={href}
                    onClick={() => setOpenMenu(null)}
                    aria-expanded={hasDropdown ? isOpen : undefined}
                    className="group relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink-900 transition-colors hover:text-maroon-800 xl:px-3.5"
                  >
                    <span>{item.label}</span>
                    {hasDropdown ? (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 text-maroon-800/75 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </Link>
                </div>
              )}

              {hasDropdown && isOpen ? (
                <div className="absolute left-0 top-full z-50 w-64 pt-2.5">
                  <div className="overflow-hidden rounded-xl border border-gold-400/55 bg-ivory-50/98 p-2 shadow-[var(--shadow-maroon-panel)] backdrop-blur-md">
                    <ul className="space-y-0.5">
                      {item.dropdown!.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-lg px-3 py-2 transition-colors hover:bg-gold-100/80"
                          >
                            <span className="block text-[13px] font-semibold text-maroon-900">
                              {sub.label}
                            </span>
                            {sub.description ? (
                              <span className="mt-0.5 block text-[11px] text-ink-500">
                                {sub.description}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
