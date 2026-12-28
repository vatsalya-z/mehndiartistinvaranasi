import { MessageSquareQuote } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import {
  FiligreeCorner,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";

export interface VerifiedTestimonial {
  id: string;
  customerName: string;
  occasion: string;
  content: string;
  sourceLabel?: string;
}

/**
 * Populated ONLY with verified real customer reviews supplied by the business.
 * Remains intentionally empty in Phase 2 — zero fabricated reviews or ratings.
 */
const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-ivory-50 py-14 sm:py-16"
    >
      <Container>
        <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center">
          <MiniLotusCrest className="h-4 w-7 text-gold-600" />
          <div className="mt-1 flex w-full items-center gap-4">
            <span aria-hidden="true" className="gold-hairline-left h-[1.5px] flex-1" />
            <h2
              id="testimonials-heading"
              className="text-center font-serif text-[clamp(1.45rem,5.2vw,2.35rem)] font-bold leading-tight text-maroon-800 sm:shrink-0"
            >
              Client Stories &amp; Reviews
            </h2>
            <span aria-hidden="true" className="gold-hairline-right h-[1.5px] flex-1" />
          </div>
        </div>

        <Reveal>
          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {VERIFIED_TESTIMONIALS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-gold-500/45 bg-ivory-50 p-6 shadow-[var(--shadow-ivory-card)]"
                >
                  <p className="text-sm leading-relaxed text-ink-900">
                    &ldquo;{review.content}&rdquo;
                  </p>
                  <p className="mt-4 font-serif text-lg font-bold text-maroon-800">
                    {review.customerName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-gold-700">
                    {review.occasion}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-gold-500/50 bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] px-6 py-10 text-center shadow-[var(--shadow-ivory-card)] sm:px-10">
              <FiligreeCorner
                position="top-left"
                className="absolute left-3 top-3 h-6 w-6 text-gold-600/70"
              />
              <FiligreeCorner
                position="top-right"
                className="absolute right-3 top-3 h-6 w-6 text-gold-600/70"
              />
              <FiligreeCorner
                position="bottom-left"
                className="absolute bottom-3 left-3 h-6 w-6 text-gold-600/70"
              />
              <FiligreeCorner
                position="bottom-right"
                className="absolute bottom-3 right-3 h-6 w-6 text-gold-600/70"
              />

              <MessageSquareQuote
                className="mx-auto h-8 w-8 text-gold-600"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-maroon-800">
                Verified Reviews Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-700">
                We publish only genuine bride and family testimonials verified by
                the studio. Real client stories will appear here once supplied.
              </p>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
