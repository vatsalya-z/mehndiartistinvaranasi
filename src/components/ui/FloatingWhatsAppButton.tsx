"use client";

import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  buildContactWhatsAppMessage,
  buildWhatsAppClickToChatUrl,
} from "@/lib/booking/whatsapp";

/**
 * Fixed mobile WhatsApp shortcut matching the bottom-right FAB in the
 * approved mobile reference layout.
 */
export function FloatingWhatsAppButton() {
  const { openConsultation } = useConsultation();
  const message = buildContactWhatsAppMessage();
  const waUrl = buildWhatsAppClickToChatUrl(message);

  const handleTrack = () => {
    trackEvent("whatsapp_click", {
      service_category: "General Enquiry",
      source_location: "mobile_floating_fab",
    });
  };

  if (waUrl) {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrack}
        aria-label="Chat on WhatsApp to enquire about mehndi booking"
        className="fixed bottom-4 right-4 z-[45] inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-[0_8px_22px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 lg:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        handleTrack();
        openConsultation("WhatsApp Booking Shortcut", message);
      }}
      aria-label="Open WhatsApp booking enquiry"
      className="fixed bottom-4 right-4 z-[45] inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-[0_8px_22px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 lg:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </button>
  );
}
