import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MandalaMedallion } from "@/components/ornaments/HennaOrnament";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";

/**
 * Horizontal luxury booking CTA banner matching `media_1798447645270_a2edf49c.jpg`.
 */
export function GalleryBookingBanner() {
  return (
    <section
      aria-labelledby="gallery-cta-heading"
      className="bg-gradient-to-b from-[#FAF0E1] to-[#FFF7EA] pb-14 pt-4 sm:pb-18"
    >
      <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="gold-bevel-frame rounded-[26px] p-[2px] shadow-[0_18px_38px_-18px_rgba(63,11,23,0.24)]">
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FFFDF9] via-[#FAF0E1] to-[#F5E6D1] px-6 py-7 sm:px-8 sm:py-8 lg:px-10">
            <MandalaMedallion className="pointer-events-none absolute -left-16 top-1/2 h-52 w-52 -translate-y-1/2 text-[#C99A45]/22" />

            <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
              {/* Left: Organic Henna Bowl Medallion */}
              <div className="relative hidden h-[106px] w-[148px] shrink-0 overflow-hidden rounded-2xl border border-[#DFC291] bg-ivory-200 shadow-sm md:block">
                <Image
                  src="/images/about/standard-henna-preparation.jpg"
                  alt="Brass-rimmed bowl mounded with organic green henna powder and fresh leaves"
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </div>

              {/* Center: Heading & Supporting Copy */}
              <div className="min-w-0 flex-1 md:border-r md:border-[#C99A45]/30 md:pr-8">
                <h2
                  id="gallery-cta-heading"
                  className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-tight text-[#4A0D18]"
                >
                  Inspired by a Design?
                </h2>
                <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-[#493326] sm:text-[14.5px]">
                  Share your reference ideas, occasion details, and Varanasi
                  venue to discuss customized bridal, festive, or family mehndi
                  options.
                </p>
              </div>

              {/* Right: Action Buttons */}
              <div className="flex w-full max-w-[260px] shrink-0 flex-col gap-2.5 md:w-[240px]">
                <WhatsAppBookingButton
                  serviceLabel="Custom Mehndi Design"
                  message="Namaste, I saw designs in your gallery and would like to enquire about a customized mehndi session in Varanasi."
                  buttonText="Book Similar Design"
                  sourceLocation="gallery_bottom_banner"
                  className="w-full"
                />
                <Link
                  href="/services"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#C99A45]/80 bg-[#FFFDF9] px-5 py-2.5 text-[13.5px] font-semibold text-[#4A0D18] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5E9D7]"
                >
                  <span>Explore All Services</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#9E7129] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
