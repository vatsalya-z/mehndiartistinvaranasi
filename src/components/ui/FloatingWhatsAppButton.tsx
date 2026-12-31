"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { businessContact } from "@/config/site";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  buildContactWhatsAppMessage,
  buildWhatsAppClickToChatUrl,
} from "@/lib/booking/whatsapp";

/**
 * Fixed global bottom-right quick-contact stack (WhatsApp + Call) shown
 * across all pages and viewports. Uses verified contact details when present
 * and gracefully opens the accessible consultation modal otherwise.
 */
export function FloatingWhatsAppButton() {
  const { openConsultation } = useConsultation();
  const message = buildContactWhatsAppMessage();
  const waUrl = buildWhatsAppClickToChatUrl(message);
  const verifiedPhone =
    businessContact.phone.verified && businessContact.phone.value
      ? businessContact.phone.value
      : null;

  const handleWhatsAppTrack = () => {
    trackEvent("whatsapp_click", {
      service_category: "General Enquiry",
      source_location: "floating_whatsapp_fab",
    });
  };

  const handleCallTrack = () => {
    trackEvent("phone_click", {
      source_location: "floating_call_fab",
    });
  };

  const whatsappBtnClass =
    "inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-[0_8px_22px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:h-[52px] sm:w-[52px]";

  const callBtnClass =
    "inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#E5C78E] bg-gradient-to-b from-[#6C1425] to-[#4A0817] text-ivory-50 shadow-[0_10px_22px_-6px_rgba(63,11,23,0.6)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:h-[52px] sm:w-[52px]";

  return (
    <div
      role="group"
      aria-label="Quick contact options"
      className="fixed bottom-4 right-3.5 z-[45] hidden flex-col items-center gap-2.5 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-5 sm:gap-3 lg:flex"
    >
      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppTrack}
          aria-label="Chat on WhatsApp to enquire about mehndi booking"
          className={whatsappBtnClass}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-[26px] sm:w-[26px]" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            handleWhatsAppTrack();
            openConsultation("WhatsApp Booking Shortcut", message);
          }}
          aria-label="Open WhatsApp booking enquiry"
          className={whatsappBtnClass}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-[26px] sm:w-[26px]" />
        </button>
      )}

      {verifiedPhone ? (
        <a
          href={`tel:${verifiedPhone.replace(/[^\d+]/g, "")}`}
          onClick={handleCallTrack}
          aria-label="Call Mehndi Artist in Varanasi"
          className={callBtnClass}
        >
          <Phone
            className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            handleCallTrack();
            openConsultation(
              "Call / Request a Callback",
              "Hello, I would like to call or request a callback regarding mehndi services and availability in Varanasi."
            );
          }}
          aria-label="Call or request a callback for mehndi booking"
          className={callBtnClass}
        >
          <Phone
            className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}
