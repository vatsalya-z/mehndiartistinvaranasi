import { ArrowRight, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  CornerRibbonOrnament,
  FiligreeCorner,
  LotusDivider,
} from "@/components/ornaments/HennaOrnament";
import { WhatsAppBookingButton } from "@/components/services/WhatsAppBookingButton";
import {
  ENQUIRY_RECEIPT_COOKIE,
  verifyEnquiryReceipt,
} from "@/lib/booking/security";
import type { EnquiryType } from "@/lib/booking/types";
import { buildThankYouWhatsAppMessage } from "@/lib/booking/whatsapp";
import { createPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Enquiry Confirmation",
  description: "Confirmation status for your mehndi enquiry submission.",
  path: "/thank-you",
  noIndex: true,
});

function formatTypeLabel(type: EnquiryType): string {
  switch (type) {
    case "bridal":
      return "Bridal Mehndi Enquiry";
    case "wedding_group":
      return "Wedding & Group Mehndi Enquiry";
    default:
      return "General Contact Enquiry";
  }
}

export default async function ThankYouPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENQUIRY_RECEIPT_COOKIE)?.value;
  const receipt = verifyEnquiryReceipt(token);

  return (
    <section
      aria-labelledby="thank-you-heading"
      className="hero-ivory-glow relative isolate overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <CornerRibbonOrnament
        corner="top-left"
        className="absolute -left-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32"
      />
      <CornerRibbonOrnament
        corner="top-right"
        className="absolute -right-2 -top-2 h-14 w-22 opacity-90 sm:h-20 sm:w-32"
      />

      <Container size="narrow" className="relative z-10">
        <div className="gold-bevel-frame rounded-3xl p-[2px] shadow-[var(--shadow-ivory-card-hover)]">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fffbf4] to-[#f7ebdd] px-6 py-10 text-center sm:px-12 sm:py-14">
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

            {receipt ? (
              <>
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-400 bg-maroon-800 text-gold-300 shadow-md">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Enquiry Received
                </p>

                <h1
                  id="thank-you-heading"
                  className="mt-2 font-serif text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-tight text-maroon-800"
                >
                  Thank You for Your Enquiry!
                </h1>

                <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />

                <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-800 sm:text-base">
                  Your enquiry has been received. The team will contact you to
                  discuss your requirements and booking availability.
                </p>

                <div className="mx-auto mt-7 max-w-md rounded-2xl border border-gold-500/45 bg-ivory-50 p-5 text-left shadow-xs">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                    Enquiry Reference ID
                  </p>
                  <p
                    data-testid="enquiry-reference-code"
                    className="mt-1 font-serif text-2xl font-bold tracking-wide text-maroon-900"
                  >
                    {receipt.ref}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-gold-500/25 pt-3 text-xs text-ink-800 sm:text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-maroon-900">Type</dt>
                      <dd className="text-right">
                        {formatTypeLabel(receipt.type)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-maroon-900">Service</dt>
                      <dd className="text-right">{receipt.service}</dd>
                    </div>
                    {receipt.date ? (
                      <div className="flex justify-between gap-3">
                        <dt className="font-semibold text-maroon-900">
                          Requested Date
                        </dt>
                        <dd className="text-right">{receipt.date}</dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-3">
                      <dt className="font-semibold text-maroon-900">
                        Reference Image
                      </dt>
                      <dd className="text-right">
                        {receipt.hasImage ? "Attached privately" : "None"}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mx-auto mt-5 flex max-w-md items-start gap-2.5 rounded-xl border border-gold-500/35 bg-ivory-100/80 px-4 py-3 text-left text-xs leading-relaxed text-ink-700">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                    aria-hidden="true"
                  />
                  <p>
                    Please note: your event date is{" "}
                    <strong className="text-maroon-900">not yet reserved</strong>.
                    Availability and booking confirmation are finalized only
                    after direct confirmation with the studio.
                  </p>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                  <WhatsAppBookingButton
                    serviceLabel={`Enquiry ${receipt.ref}`}
                    sourceLocation="thank_you_page"
                    buttonText="Chat on WhatsApp"
                    message={buildThankYouWhatsAppMessage(receipt.ref)}
                  />
                  <Link
                    href="/gallery"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-500/70 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 transition-colors hover:bg-gold-100"
                  >
                    <span>Explore Mehndi Gallery</span>
                    <ArrowRight className="h-4 w-4 text-gold-700" aria-hidden="true" />
                  </Link>
                </div>
              </>
            ) : (
              <>
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-400 bg-ivory-100 text-maroon-800">
                  <Info className="h-7 w-7" aria-hidden="true" />
                </span>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Confirmation Unavailable
                </p>

                <h1
                  id="thank-you-heading"
                  className="mt-2 font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight text-maroon-800"
                >
                  No Recent Enquiry Found
                </h1>

                <LotusDivider className="mx-auto my-4 h-5 w-48 text-gold-500" />

                <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-700 sm:text-base">
                  For your privacy, confirmation summaries are shown only right
                  after submitting an enquiry and never via public URL links.
                  Please submit a new enquiry below to receive a reference ID.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href="/book-bridal-mehndi"
                    className="maroon-pill-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-gold-300/60 px-7 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>Book Bridal Mehndi</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/wedding-enquiry"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold-500/70 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
                  >
                    Wedding Enquiry
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold-500/50 bg-ivory-50 px-6 py-2.5 text-sm font-semibold text-maroon-900 hover:bg-gold-100"
                  >
                    Contact Us
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
