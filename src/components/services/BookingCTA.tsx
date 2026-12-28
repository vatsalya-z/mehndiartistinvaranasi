import { Calendar } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  FiligreeCorner,
  LotusDivider,
} from "@/components/ornaments/HennaOrnament";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import type { ServicePageData } from "@/data/services";

interface BookingCTAProps {
  service: ServicePageData;
}

export function BookingCTA({ service }: BookingCTAProps) {
  return (
    <section
      aria-labelledby="service-cta-heading"
      className="bg-ivory-radial py-14 sm:py-18"
    >
      <Container size="narrow">
        <Reveal>
          <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] px-6 py-12 text-center sm:px-12 sm:py-14">
              <FiligreeCorner
                position="top-left"
                className="absolute left-3.5 top-3.5 h-6 w-6 text-gold-600/80"
              />
              <FiligreeCorner
                position="top-right"
                className="absolute right-3.5 top-3.5 h-6 w-6 text-gold-600/80"
              />
              <FiligreeCorner
                position="bottom-left"
                className="absolute bottom-3.5 left-3.5 h-6 w-6 text-gold-600/80"
              />
              <FiligreeCorner
                position="bottom-right"
                className="absolute bottom-3.5 right-3.5 h-6 w-6 text-gold-600/80"
              />

              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                {service.name} &middot; Varanasi
              </p>
              <h2
                id="service-cta-heading"
                className="mt-2 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-tight text-maroon-800"
              >
                Let&apos;s Create Beautiful Mehndi Memories
              </h2>
              <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-700 sm:text-base">
                Share your wedding or celebration date, preferred coverage, and
                Varanasi venue area to enquire about {service.name.toLowerCase()}.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <WhatsAppBookingButton
                  serviceLabel={service.name}
                  sourceLocation={`service_cta_${service.slug}`}
                  message={service.whatsappMessage}
                />
                <Link
                  href={
                    service.slug === "bridal-mehndi-design-varanasi"
                      ? "/book-bridal-mehndi"
                      : service.slug === "wedding-mehndi-varanasi"
                        ? "/wedding-enquiry"
                        : "/contact"
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-7 py-2.5 text-sm font-semibold text-maroon-900 transition-colors hover:bg-gold-100"
                >
                  <Calendar className="h-4 w-4 text-gold-700" aria-hidden="true" />
                  <span>
                    {service.slug === "bridal-mehndi-design-varanasi"
                      ? "Book Bridal Mehndi"
                      : service.slug === "wedding-mehndi-varanasi"
                        ? "Wedding Group Enquiry"
                        : "Contact Us"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
