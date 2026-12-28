"use client";

import { Calendar } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  FiligreeCorner,
  LotusDivider,
  MandalaMedallion,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { trackEvent } from "@/lib/analytics/ga4";

/**
 * Warm ivory luxury final booking section matching Phase 2 Section 11.
 */
export function FinalCtaSection() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="booking-cta"
      aria-labelledby="booking-cta-heading"
      className="bg-ivory-radial relative overflow-hidden py-14 sm:py-18 lg:py-22"
    >
      <MandalaMedallion className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 text-gold-500/20 sm:-left-24 sm:h-72 sm:w-72" />
      <MandalaMedallion className="pointer-events-none absolute -right-16 top-1/2 h-44 w-44 -translate-y-1/2 text-gold-500/20 sm:-right-24 sm:h-72 sm:w-72" />

      <Container size="narrow" className="relative z-10">
        <Reveal>
          <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] px-6 py-12 text-center sm:px-12 sm:py-16">
              <FiligreeCorner
                position="top-left"
                className="absolute left-4 top-4 h-7 w-7 text-gold-600/80"
              />
              <FiligreeCorner
                position="top-right"
                className="absolute right-4 top-4 h-7 w-7 text-gold-600/80"
              />
              <FiligreeCorner
                position="bottom-left"
                className="absolute bottom-4 left-4 h-7 w-7 text-gold-600/80"
              />
              <FiligreeCorner
                position="bottom-right"
                className="absolute bottom-4 right-4 h-7 w-7 text-gold-600/80"
              />

              <h2
                id="booking-cta-heading"
                className="font-serif text-[clamp(1.85rem,4vw,3rem)] font-bold leading-tight text-maroon-800"
              >
                Make Your Special Day More Beautiful
              </h2>

              <LotusDivider className="mx-auto my-4 h-5 w-52 text-gold-500" />

              <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-900 sm:text-base">
                Let&apos;s create beautiful mehndi memories for your special
                occasion.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/book-bridal-mehndi"
                  onClick={() =>
                    trackEvent("bridal_booking_click", {
                      source_location: "homepage_final_cta",
                    })
                  }
                  className="maroon-pill-gradient inline-flex min-h-[46px] w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(63,11,23,0.5)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto sm:max-w-none"
                >
                  <Calendar className="h-4 w-4 text-gold-300" aria-hidden="true" />
                  <span>Book Your Mehndi Artist</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent("whatsapp_click", {
                      service_category: "General Enquiry",
                      source_location: "homepage_final_cta",
                    });
                    openConsultation("Chat on WhatsApp");
                  }}
                  className="gold-bevel-frame w-full max-w-[260px] rounded-full p-[1.5px] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto sm:max-w-none"
                >
                  <span className="inline-flex min-h-[43px] w-full items-center justify-center gap-2.5 rounded-full bg-ivory-50 px-7 py-2.5 text-sm font-semibold text-maroon-900">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-whatsapp text-white">
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>Chat on WhatsApp</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
