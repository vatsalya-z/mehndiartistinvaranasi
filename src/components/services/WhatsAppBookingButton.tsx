"use client";

import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { trackEvent } from "@/lib/analytics/ga4";
import { buildWhatsAppClickToChatUrl } from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";

interface WhatsAppBookingButtonProps {
  serviceLabel: string;
  message: string;
  buttonText?: string;
  sourceLocation?: string;
  variant?: "maroon-gold" | "ivory-gold";
  className?: string;
}

/**
 * Contextual WhatsApp CTA. Opens `https://wa.me/...` directly once a verified
 * WhatsApp number is configured; otherwise opens the accessible consultation
 * modal displaying the prepared contextual message (zero invented numbers).
 * Opening WhatsApp initiates an enquiry — it does not confirm a booking.
 */
export function WhatsAppBookingButton({
  serviceLabel,
  message,
  buttonText = "Book on WhatsApp",
  sourceLocation = "whatsapp_button",
  variant = "maroon-gold",
  className,
}: WhatsAppBookingButtonProps) {
  const { openConsultation } = useConsultation();
  const waUrl = buildWhatsAppClickToChatUrl(message);

  const handleTrack = () => {
    trackEvent("whatsapp_click", {
      service_category: serviceLabel,
      source_location: sourceLocation,
    });
  };

  const innerClasses = cn(
    "inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-[13.5px] font-semibold tracking-[0.01em] transition-colors",
    variant === "maroon-gold"
      ? "maroon-pill-gradient text-white"
      : "bg-ivory-50 text-maroon-900 hover:bg-gold-100"
  );

  const badge = (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
      <WhatsAppIcon className="h-3.5 w-3.5" />
    </span>
  );

  if (waUrl) {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrack}
        className={cn(
          "gold-bevel-frame inline-block rounded-full p-[1.5px] shadow-[0_8px_20px_-8px_rgba(63,11,23,0.42)] transition-transform duration-200 hover:-translate-y-0.5",
          className
        )}
      >
        <span className={innerClasses}>
          {badge}
          <span>{buttonText}</span>
        </span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        handleTrack();
        openConsultation(`${serviceLabel} Enquiry`, message);
      }}
      className={cn(
        "gold-bevel-frame inline-block rounded-full p-[1.5px] shadow-[0_8px_20px_-8px_rgba(63,11,23,0.42)] transition-transform duration-200 hover:-translate-y-0.5",
        className
      )}
    >
      <span className={innerClasses}>
        {badge}
        <span>{buttonText}</span>
      </span>
    </button>
  );
}
