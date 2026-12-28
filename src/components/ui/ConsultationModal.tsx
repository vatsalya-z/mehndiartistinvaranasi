"use client";

import { Calendar, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  FiligreeCorner,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import { businessContact, siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics/ga4";

interface ConsultationModalProps {
  open: boolean;
  contextLabel: string;
  prefilledMessage?: string | null;
  onClose: () => void;
}

/**
 * Accessible luxury booking & WhatsApp notice modal.
 * Never fabricates phone numbers, WhatsApp links, or business emails.
 */
export function ConsultationModal({
  open,
  contextLabel,
  prefilledMessage,
  onClose,
}: ConsultationModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const hasVerifiedPhone =
    businessContact.phone.verified && Boolean(businessContact.phone.value);
  const hasVerifiedWhatsApp =
    businessContact.whatsapp.verified && Boolean(businessContact.whatsapp.value);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-maroon-950/70 backdrop-blur-xs"
      />
      <div className="bg-ivory-radial relative z-10 w-full max-w-md overflow-hidden rounded-2xl border-2 border-gold-400/80 p-6 text-center shadow-[var(--shadow-maroon-panel)] sm:p-8">
        <FiligreeCorner
          position="top-left"
          className="absolute left-2.5 top-2.5 h-6 w-6 text-gold-600/75"
        />
        <FiligreeCorner
          position="top-right"
          className="absolute right-2.5 top-2.5 h-6 w-6 text-gold-600/75"
        />
        <FiligreeCorner
          position="bottom-left"
          className="absolute bottom-2.5 left-2.5 h-6 w-6 text-gold-600/75"
        />
        <FiligreeCorner
          position="bottom-right"
          className="absolute bottom-2.5 right-2.5 h-6 w-6 text-gold-600/75"
        />

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 bg-ivory-50 text-maroon-900 transition-colors hover:bg-maroon-800 hover:text-gold-300"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <BrandLogo variant="light" className="mx-auto h-[84px] w-auto" />
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
          {contextLabel}
        </p>
        <h2
          id="consultation-modal-title"
          className="mt-2 font-serif text-2xl font-semibold text-maroon-800 sm:text-3xl"
        >
          {siteConfig.brandName}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          Direct WhatsApp chat and date reservation links activate as soon as
          verified studio contact details are connected.
        </p>

        {prefilledMessage ? (
          <div className="mt-4 rounded-xl border border-gold-500/30 bg-ivory-50/90 p-3 text-left text-xs text-ink-700">
            <p className="font-semibold uppercase tracking-[0.14em] text-gold-700">
              Prepared Enquiry Message
            </p>
            <p className="mt-1 italic leading-relaxed text-ink-900">
              &ldquo;{prefilledMessage}&rdquo;
            </p>
          </div>
        ) : null}

        <div className="mt-4 rounded-xl border border-gold-500/35 bg-ivory-50/90 p-4 text-left text-xs text-ink-700">
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-semibold text-maroon-800">
                Verification Status
              </p>
              <p>
                WhatsApp:{" "}
                <span className="font-medium text-ink-900">
                  {hasVerifiedWhatsApp
                    ? businessContact.whatsapp.value
                    : "Pending verified number"}
                </span>
              </p>
              <p>
                Phone:{" "}
                <span className="font-medium text-ink-900">
                  {hasVerifiedPhone
                    ? businessContact.phone.value
                    : "Pending verified number"}
                </span>
              </p>
              <p>
                Service Region: Varanasi, Uttar Pradesh (exact localities confirmed at booking)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/book-bridal-mehndi"
            onClick={() => {
              trackEvent("bridal_booking_click", {
                source_location: "consultation_modal",
              });
              onClose();
            }}
            className="maroon-pill-gradient inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            <Calendar className="h-4 w-4 text-gold-300" aria-hidden="true" />
            <span>Open Bridal Enquiry</span>
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-5 py-2.5 text-sm font-medium text-maroon-900 transition-colors hover:bg-gold-100"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
            <span>Contact Form</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
