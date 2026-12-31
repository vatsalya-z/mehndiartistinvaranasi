"use client";

import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { businessContact } from "@/config/site";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  buildContactWhatsAppMessage,
  buildWhatsAppClickToChatUrl,
} from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";

/**
 * Luxury Royal Kashi sticky bottom navigation bar rendered exclusively on
 * mobile and tablet viewports (< lg) with 3 balanced conversion actions:
 * Call · WhatsApp · Book Now.
 *
 * Uses verified contact numbers when available and opens the accessible
 * consultation modal otherwise — never fabricates phone numbers.
 */
export function MobileStickyBottomBar() {
  const pathname = usePathname() ?? "/";
  const { openConsultation } = useConsultation();
  const message = buildContactWhatsAppMessage();
  const waUrl = buildWhatsAppClickToChatUrl(message);
  const verifiedPhone =
    businessContact.phone.verified && businessContact.phone.value
      ? businessContact.phone.value
      : null;

  const isBookingActive =
    pathname === "/book-bridal-mehndi" ||
    pathname.startsWith("/book-bridal-mehndi/");

  const handleCallTrack = () => {
    trackEvent("phone_click", {
      source_location: "mobile_sticky_bottom_bar",
    });
  };

  const handleWhatsAppTrack = () => {
    trackEvent("whatsapp_click", {
      service_category: "General Enquiry",
      source_location: "mobile_sticky_bottom_bar",
    });
  };

  const handleBookTrack = () => {
    trackEvent("bridal_booking_click", {
      source_location: "mobile_sticky_bottom_bar",
    });
  };

  const callBtnClass =
    "inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFB565]/65 bg-gradient-to-b from-[#661224] to-[#4A0817] px-2 text-[12.5px] font-semibold tracking-[0.01em] text-[#FFF7EB] shadow-[inset_0_1px_0_rgba(255,232,175,0.18)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D896] min-[390px]:text-[13px]";

  const whatsappBtnClass =
    "inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#6BE899]/55 bg-gradient-to-b from-[#25D366] to-[#1DA851] px-2 text-[12.5px] font-semibold tracking-[0.01em] text-white shadow-[0_6px_16px_-6px_rgba(37,211,102,0.55)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D896] min-[390px]:text-[13px]";

  const bookBtnClass = cn(
    "inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#F6DF9F] bg-gradient-to-b from-[#FFF9EB] via-[#F6E2BA] to-[#E5C17A] px-2 text-[12.5px] font-semibold tracking-[0.01em] text-[#3F0815] shadow-[0_6px_18px_-6px_rgba(229,193,122,0.48)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D896] min-[390px]:text-[13px]",
    isBookingActive && "ring-2 ring-[#FFF6D8]/70 ring-offset-1 ring-offset-[#3C0714]"
  );

  return (
    <nav
      aria-label="Quick booking actions"
      data-testid="mobile-sticky-bottom-bar"
      className="fixed inset-x-0 bottom-0 z-[45] border-t border-[#DFB565]/65 bg-gradient-to-b from-[#4E0B1A]/96 via-[#3C0714]/98 to-[#2B040E] pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_28px_-6px_rgba(24,2,8,0.52)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2 px-2.5 py-2">
        {/* 1. Call */}
        {verifiedPhone ? (
          <a
            href={`tel:${verifiedPhone.replace(/[^\d+]/g, "")}`}
            data-testid="mobile-bar-call"
            onClick={handleCallTrack}
            aria-label="Call Mehndi Artist in Varanasi"
            className={callBtnClass}
          >
            <Phone
              className="h-4 w-4 shrink-0 text-[#F4D489]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Call</span>
          </a>
        ) : (
          <button
            type="button"
            data-testid="mobile-bar-call"
            onClick={() => {
              handleCallTrack();
              openConsultation(
                "Call / Request a Callback",
                "Hello, I would like to call or request a callback regarding mehndi services and availability in Varanasi."
              );
            }}
            aria-label="Call or request a callback"
            className={callBtnClass}
          >
            <Phone
              className="h-4 w-4 shrink-0 text-[#F4D489]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Call</span>
          </button>
        )}

        {/* 2. WhatsApp */}
        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="mobile-bar-whatsapp"
            onClick={handleWhatsAppTrack}
            aria-label="Chat on WhatsApp"
            className={whatsappBtnClass}
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            data-testid="mobile-bar-whatsapp"
            onClick={() => {
              handleWhatsAppTrack();
              openConsultation("Book on WhatsApp", message);
            }}
            aria-label="Book on WhatsApp"
            className={whatsappBtnClass}
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>WhatsApp</span>
          </button>
        )}

        {/* 3. Book Now */}
        <Link
          href="/book-bridal-mehndi"
          data-testid="mobile-bar-book"
          aria-current={isBookingActive ? "page" : undefined}
          onClick={handleBookTrack}
          className={bookBtnClass}
        >
          <CalendarCheck
            className="h-4 w-4 shrink-0 text-[#651421]"
            strokeWidth={2.1}
            aria-hidden="true"
          />
          <span>Book Now</span>
        </Link>
      </div>
    </nav>
  );
}
