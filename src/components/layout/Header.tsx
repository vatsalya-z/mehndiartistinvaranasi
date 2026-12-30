"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/layout/Container";
import { Navigation } from "@/components/layout/Navigation";
import { RoyalMobileDrawer } from "@/components/layout/RoyalMobileDrawer";
import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { primaryNav } from "@/config/navigation";
import { trackEvent } from "@/lib/analytics/ga4";
import { cn } from "@/lib/cn";

const emptySubscribe = () => () => {};

export function Header() {
  const { openConsultation } = useConsultation();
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
    <RoyalMobileDrawer
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      drawerRef={drawerRef}
      closeButtonRef={closeButtonRef}
    />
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
            {/* Left: Official Approved Mehndi Artist in Varanasi Brand Logo */}
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center py-1 focus-visible:rounded-md"
            >
              <BrandLogo
                variant="mobile"
                priority
                className="h-[52px] w-auto sm:hidden"
              />
              <BrandLogo
                variant="light"
                priority
                className="hidden h-[58px] w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:block lg:h-[66px]"
              />
              <span className="sr-only">Mehndi Artist in Varanasi</span>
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
