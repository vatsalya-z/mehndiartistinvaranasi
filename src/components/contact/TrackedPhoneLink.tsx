"use client";

import { trackEvent } from "@/lib/analytics/ga4";

interface TrackedPhoneLinkProps {
  phone: string;
  sourceLocation?: string;
  className?: string;
}

export function TrackedPhoneLink({
  phone,
  sourceLocation = "contact_page",
  className,
}: TrackedPhoneLinkProps) {
  const telDigits = phone.replace(/[^\d+]/g, "");
  return (
    <a
      href={`tel:${telDigits}`}
      onClick={() =>
        trackEvent("phone_click", {
          source_location: sourceLocation,
        })
      }
      className={className}
    >
      {phone}
    </a>
  );
}
