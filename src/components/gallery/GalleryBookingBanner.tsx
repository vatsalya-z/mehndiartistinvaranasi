import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  FiligreeCorner,
  LotusDivider,
} from "@/components/ornaments/HennaOrnament";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";

export function GalleryBookingBanner() {
  return (
    <section
      aria-labelledby="gallery-cta-heading"
      className="bg-ivory-radial border-t border-gold-500/25 py-14 sm:py-18"
    >
      <Container size="narrow">
        <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] px-6 py-11 text-center sm:px-12 sm:py-14">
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

            <h2
              id="gallery-cta-heading"
              className="font-serif text-[clamp(1.8rem,3.6vw,2.65rem)] font-bold leading-tight text-maroon-800"
            >
              Inspired by a Design?
            </h2>
            <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-700 sm:text-base">
              Share your reference idea, occasion date, and Varanasi venue to
              discuss customized bridal, festive, or family mehndi options.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppBookingButton
                serviceLabel="Custom Mehndi Design"
                message="Namaste, I saw designs in your gallery and would like to enquire about a customized mehndi session in Varanasi."
                buttonText="Book Similar Design"
              />
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
              >
                <span>Explore All Services</span>
                <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-gold-500/20 pt-5 text-xs font-medium text-maroon-800">
              <Link href="/services/bridal-mehndi-design-varanasi" className="hover:text-gold-700 hover:underline">
                Bridal Mehndi
              </Link>
              <Link href="/services/arabic-mehndi-design-varanasi" className="hover:text-gold-700 hover:underline">
                Arabic Mehndi
              </Link>
              <Link href="/services/rajasthani-mehndi-design-varanasi" className="hover:text-gold-700 hover:underline">
                Rajasthani Mehndi
              </Link>
              <Link href="/services/karwa-chauth-mehndi-varanasi" className="hover:text-gold-700 hover:underline">
                Karwa Chauth Mehndi
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
