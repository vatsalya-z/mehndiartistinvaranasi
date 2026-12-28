"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Container } from "@/components/layout/Container";
import { Navigation } from "@/components/layout/Navigation";
import {
  LotusDivider,
  LotusLogoMark,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { primaryNav } from "@/config/navigation";
import { trackEvent } from "@/lib/analytics/ga4";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const emptySubscribe = () => () => {};

export function Header() {
  const { openConsultation } = useConsultation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const triggerEl = triggerRef.current;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerEl?.focus();
    };
  }, [drawerOpen]);

  const mobileDrawer = (
    <AnimatePresence>
      {drawerOpen ? (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.22 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-maroon-950/70 backdrop-blur-xs"
          />
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile site navigation"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { x: "100%" }
            }
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : { type: "spring", stiffness: 360, damping: 34 }
            }
            className="bg-maroon-radial fixed inset-y-0 right-0 z-[110] flex h-[100dvh] w-[min(86vw,21.5rem)] flex-col overflow-y-auto overscroll-contain border-l-2 border-gold-400/50 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ivory-50 shadow-[var(--shadow-maroon-panel)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <LotusLogoMark className="h-9 w-9" />
                <span className="font-serif text-lg font-semibold leading-tight text-ivory-50">
                  Mehndi Artist
                  <span className="block text-sm font-normal text-gold-300">
                    in Varanasi
                  </span>
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/40 text-gold-300 transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <LotusDivider className="my-4 h-5 w-full text-gold-400/70" />

            <Navigation
              items={primaryNav}
              orientation="vertical"
              tone="maroon"
              ariaLabel="Mobile navigation"
              onNavigate={() => setDrawerOpen(false)}
              className="flex-1"
            />

            <div className="mt-6 border-t border-gold-300/25 pt-5">
              <button
                type="button"
                onClick={() => {
                  trackEvent("whatsapp_click", {
                    service_category: "General Enquiry",
                    source_location: "mobile_drawer",
                  });
                  setDrawerOpen(false);
                  openConsultation("Book on WhatsApp");
                }}
                className="gold-bevel-frame w-full rounded-full p-[1.5px]"
              >
                <span className="maroon-pill-gradient flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-whatsapp text-white">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>Book on WhatsApp</span>
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[40] w-full transition-all duration-300",
          scrolled
            ? "border-b border-gold-500/35 bg-ivory-50/95 shadow-[0_8px_24px_-16px_rgba(63,11,23,0.28)] backdrop-blur-md"
            : "border-b border-gold-500/15 bg-ivory-50/88 backdrop-blur-sm"
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-3 lg:h-[78px]">
            {/* Left: Royal lotus mark + stacked two-line serif wordmark matching reference */}
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:rounded-md"
            >
              <LotusLogoMark className="h-10 w-10 transition-transform duration-300 group-hover:scale-105 lg:h-11 lg:w-11" />
              <span className="flex flex-col font-serif leading-[1.04] tracking-[-0.01em]">
                <span className="text-[17px] font-bold text-maroon-800 lg:text-[20px]">
                  Mehndi Artist
                </span>
                <span className="text-[15.5px] font-semibold italic text-[#9B6A1F] lg:text-[18px]">
                  in Varanasi
                </span>
              </span>
            </Link>

            {/* Center: Desktop pill/dropdown nav */}
            <div className="hidden items-center lg:flex">
              <Navigation items={primaryNav} ariaLabel="Main navigation" />
            </div>

            {/* Right: Gold-bordered maroon WhatsApp booking pill */}
            <div className="hidden shrink-0 items-center lg:flex">
              <button
                type="button"
                onClick={() => {
                  trackEvent("whatsapp_click", {
                    service_category: "General Enquiry",
                    source_location: "desktop_header",
                  });
                  openConsultation("Book on WhatsApp");
                }}
                className="gold-bevel-frame group rounded-full p-[1.5px] shadow-[0_8px_20px_-8px_rgba(63,11,23,0.45)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="maroon-pill-gradient inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-[13px] font-semibold tracking-[0.01em] text-white">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-whatsapp text-white shadow-xs">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>Book on WhatsApp</span>
                </span>
              </button>
            </div>

            {/* Mobile: Crisp maroon hamburger trigger */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-maroon-800 transition-colors hover:bg-maroon-100/60 lg:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {isClient ? createPortal(mobileDrawer, document.body) : null}
    </>
  );
}
