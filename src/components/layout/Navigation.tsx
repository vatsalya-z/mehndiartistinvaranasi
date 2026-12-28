"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import { resolveNavHref, type NavItem } from "@/config/navigation";
import { serviceBlueprints } from "@/config/services";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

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
  const prefersReducedMotion = usePrefersReducedMotion();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const isDark = tone === "maroon";

  useEffect(() => {
    if (orientation === "vertical" || !openMenu) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [orientation, openMenu]);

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
    <nav ref={navRef} aria-label={ariaLabel} className={className}>
      <ul className="flex items-center gap-1 xl:gap-2.5">
        {items.map((item) => {
          const href = resolveNavHref(item);
          const isServiceItem = item.href === "/services";
          const isAreasItem = item.href === "/areas-we-serve";
          const isServiceSubRoute =
            isServiceItem &&
            (pathname === "/services" || pathname.startsWith("/services/"));
          const isAreasSubRoute =
            isAreasItem &&
            (pathname === "/areas-we-serve" || pathname.startsWith("/areas-we-serve/"));
          const isBlogSubRoute =
            item.href === "/blog" &&
            (pathname === "/blog" || pathname.startsWith("/blog/"));
          const isActive =
            (item.href === "/" && pathname === "/") ||
            (item.href !== "/" && pathname === item.href) ||
            Boolean(isServiceSubRoute) ||
            Boolean(isAreasSubRoute) ||
            Boolean(isBlogSubRoute);
          const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
          const isOpen = openMenu === item.label;

          // Build description map from nav dropdown for concise 1-line subtitles
          const descByHref = new Map<string, string>();
          if (item.dropdown) {
            for (const sub of item.dropdown) {
              if (sub.description) descByHref.set(sub.href, sub.description);
            }
          }

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => hasDropdown && setOpenMenu(item.label)}
              onMouseLeave={() => hasDropdown && setOpenMenu(null)}
            >
              {isActive ? (
                <div className="inline-flex items-center">
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpenMenu(null)}
                    className={cn(
                      "maroon-pill-gradient inline-flex items-center gap-1 rounded-full border border-gold-400/50 py-1.5 text-[13.5px] font-medium text-white shadow-[0_4px_14px_-4px_rgba(63,11,23,0.45)] transition-transform duration-200 hover:-translate-y-0.5",
                      hasDropdown ? "pl-5 pr-3.5" : "px-5"
                    )}
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    {hasDropdown ? (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} menu`}
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setOpenMenu((prev) =>
                            prev === item.label ? null : item.label
                          );
                        }}
                        className="inline-flex items-center justify-center rounded-full p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 text-gold-300 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                  </Link>
                </div>
              ) : (
                <div className="inline-flex items-center">
                  <Link
                    href={href}
                    onClick={() => setOpenMenu(null)}
                    className="group relative inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[13.5px] font-medium text-ink-900 transition-colors hover:text-maroon-800 xl:px-3"
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    {hasDropdown ? (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} menu`}
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setOpenMenu((prev) =>
                            prev === item.label ? null : item.label
                          );
                        }}
                        className="inline-flex items-center justify-center rounded-full p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 text-maroon-800/75 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-px origin-left scale-x-0 bg-gold-500 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </Link>
                </div>
              )}

              {/* HORIZONTAL 3D SERVICES MEGA-MENU (5 cols × 2 rows + Quick Booking Strip) */}
              <AnimatePresence>
                {hasDropdown && isServiceItem && isOpen ? (
                  <div
                    style={{ perspective: "1200px" }}
                    className="fixed left-1/2 top-[68px] z-50 w-[min(980px,calc(100vw-32px))] -translate-x-1/2 pt-4"
                  >
                    <motion.div
                      role="region"
                      aria-label="All 10 Mehndi Services menu"
                      data-testid="services-megamenu"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotateX: -14, y: -10, scale: 0.97 }
                      }
                      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotateX: -10, y: -6, scale: 0.98 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.14 }
                          : { type: "spring", stiffness: 320, damping: 28 }
                      }
                      style={{
                        transformOrigin: "top center",
                        transformStyle: "preserve-3d",
                      }}
                      className="gold-bevel-frame rounded-2xl p-[1.5px] shadow-[0_32px_68px_-16px_rgba(41,6,14,0.42)]"
                    >
                      <div className="rounded-[14.5px] bg-gradient-to-br from-[#FFFDF9] via-[#FAF0E2] to-[#F3E4CE] p-4 backdrop-blur-xl xl:p-5">
                        {/* Editorial Header Row */}
                        <div className="mb-3.5 flex items-center justify-between border-b border-gold-500/28 pb-2.5">
                          <div className="flex items-center gap-2">
                            <MiniLotusCrest className="h-3.5 w-6 text-gold-600" />
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-700">
                              Signature Mehndi Disciplines &middot; Varanasi
                            </span>
                          </div>
                          <Link
                            href="/services"
                            onClick={() => setOpenMenu(null)}
                            className="group inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon-800 transition-colors hover:text-gold-700"
                          >
                            <span>All 10 Mehndi Services</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>

                        {/* Horizontal 5-Column × 2-Row 3D Card Grid */}
                        <ul
                          className="grid grid-cols-5 gap-2.5"
                          style={{ perspective: "900px" }}
                        >
                          {serviceBlueprints.map((svc, idx) => {
                            const subtitle =
                              descByHref.get(svc.href) ?? svc.scopeSummary;
                            const numLabel = String(idx + 1).padStart(2, "0");

                            return (
                              <motion.li
                                key={svc.slug}
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, y: 8, rotateX: -8 }
                                }
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{
                                  duration: 0.28,
                                  delay: idx * 0.022,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                whileHover={
                                  prefersReducedMotion
                                    ? undefined
                                    : {
                                        y: -4,
                                        rotateX: 5,
                                        rotateY: -4,
                                        scale: 1.02,
                                      }
                                }
                                style={{ transformStyle: "preserve-3d" }}
                              >
                                <Link
                                  href={svc.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-gold-500/35 bg-ivory-50/92 p-1.5 shadow-[0_6px_16px_-10px_rgba(63,11,23,0.18)] transition-all duration-200 hover:border-gold-500 hover:bg-white hover:shadow-[0_14px_26px_-10px_rgba(63,11,23,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                                >
                                  <div className="relative h-[68px] w-full overflow-hidden rounded-lg bg-ivory-200">
                                    <Image
                                      src={svc.media.src}
                                      alt={svc.media.alt}
                                      fill
                                      sizes="180px"
                                      style={{
                                        objectPosition:
                                          svc.media.objectPosition ?? "center",
                                      }}
                                      className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-110"
                                    />
                                    <div
                                      aria-hidden="true"
                                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                      style={{
                                        background:
                                          "linear-gradient(125deg, rgba(255,252,240,0.34) 0%, transparent 50%)",
                                      }}
                                    />
                                    <span className="absolute right-1.5 top-1.5 rounded-full border border-gold-300/65 bg-maroon-950/82 px-1.5 py-0.5 font-serif text-[10px] font-bold leading-none text-gold-300">
                                      {numLabel}
                                    </span>
                                  </div>
                                  <div className="px-1.5 pb-1 pt-2">
                                    <span className="block truncate font-serif text-[13.5px] font-bold leading-tight text-maroon-900 group-hover:text-maroon-700 xl:text-[14px]">
                                      {svc.title}
                                    </span>
                                    <span className="mt-0.5 line-clamp-1 block text-[10.5px] leading-snug text-ink-500">
                                      {subtitle}
                                    </span>
                                  </div>
                                </Link>
                              </motion.li>
                            );
                          })}
                        </ul>

                        {/* Bottom Horizontal Quick-Booking Strip */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/30 pt-3.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                              href="/book-bridal-mehndi"
                              onClick={() => setOpenMenu(null)}
                              className="maroon-pill-gradient group inline-flex items-center gap-2 rounded-full border border-gold-300/60 px-4 py-2 text-[12px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(63,11,23,0.45)] transition-transform hover:-translate-y-0.5"
                            >
                              <Calendar
                                className="h-3.5 w-3.5 text-gold-300"
                                aria-hidden="true"
                              />
                              <span>Book Bridal Mehndi</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-gold-300 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                            <Link
                              href="/wedding-enquiry"
                              onClick={() => setOpenMenu(null)}
                              className="inline-flex items-center gap-2 rounded-full border border-gold-500/60 bg-ivory-50/92 px-4 py-2 text-[12px] font-semibold text-maroon-900 transition-colors hover:bg-gold-100"
                            >
                              <Users
                                className="h-3.5 w-3.5 text-gold-700"
                                aria-hidden="true"
                              />
                              <span>Wedding &amp; Group Enquiry</span>
                            </Link>
                          </div>

                          <Link
                            href="/services"
                            onClick={() => setOpenMenu(null)}
                            className="group inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-700 transition-colors hover:text-maroon-900"
                          >
                            <span>Explore All 10 Mehndi Styles</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ) : null}
              </AnimatePresence>

              {/* COMPACT HORIZONTAL 2-COLUMN 3D MENU FOR AREAS WE SERVE */}
              <AnimatePresence>
                {hasDropdown && isAreasItem && isOpen ? (
                  <div
                    style={{ perspective: "1000px" }}
                    className="absolute right-0 top-full z-50 w-[440px] pt-2.5"
                  >
                    <motion.div
                      role="region"
                      aria-label="Areas We Serve menu"
                      data-testid="areas-megamenu"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotateX: -12, y: -8, scale: 0.97 }
                      }
                      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, rotateX: -8, y: -5, scale: 0.98 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.14 }
                          : { type: "spring", stiffness: 320, damping: 28 }
                      }
                      style={{
                        transformOrigin: "top right",
                        transformStyle: "preserve-3d",
                      }}
                      className="gold-bevel-frame rounded-2xl p-[1.5px] shadow-[var(--shadow-maroon-panel)]"
                    >
                      <div className="rounded-[14.5px] bg-gradient-to-br from-[#FFFDF9] to-[#F5E7D2] p-3 backdrop-blur-md">
                        <ul className="grid grid-cols-2 gap-1.5">
                          {item.dropdown!.map((sub) => {
                            const isOverview = sub.href === "/areas-we-serve";
                            return (
                              <li
                                key={sub.label}
                                className={cn(
                                  isOverview &&
                                    "col-span-2 mb-1 border-b border-gold-500/25 pb-2"
                                )}
                              >
                                <Link
                                  href={sub.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="block rounded-xl border border-transparent px-3 py-2 transition-all hover:border-gold-500/45 hover:bg-ivory-50/95"
                                >
                                  <span className="block text-[13px] font-semibold text-maroon-900">
                                    {sub.label}
                                  </span>
                                  {sub.description ? (
                                    <span className="mt-0.5 block text-[10.5px] text-ink-500">
                                      {sub.description}
                                    </span>
                                  ) : null}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
