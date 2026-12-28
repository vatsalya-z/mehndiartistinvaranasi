"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import type { ServicePageData } from "@/data/services";
import { cn } from "@/lib/cn";

interface ServiceFAQsProps {
  service: ServicePageData;
}

/**
 * Accessible FAQ accordion presenting helpful direct AEO/GEO answers.
 * Intentionally does NOT emit FAQPage JSON-LD per current Google eligibility rules.
 */
export function ServiceFAQs({ service }: ServiceFAQsProps) {
  const [openId, setOpenId] = useState<string | null>(service.faqs[0]?.id ?? null);

  return (
    <section
      aria-labelledby="service-faqs-heading"
      className="bg-ivory-radial border-t border-gold-500/25 py-14 sm:py-18"
    >
      <Container size="narrow">
        <div className="mb-8 text-center">
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <h2
            id="service-faqs-heading"
            className="mt-2 font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold text-maroon-800"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-ink-700">
            Helpful planning details for {service.name.toLowerCase()} enquiries in Varanasi.
          </p>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const btnId = `faq-btn-${faq.id}`;

            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-gold-500/45 bg-ivory-50 shadow-xs"
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-gold-100/50 sm:px-6"
                  >
                    <span className="font-serif text-lg font-bold leading-snug text-maroon-900 sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-gold-700 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="border-t border-gold-500/20 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-ink-700 sm:px-6 sm:text-[15px]"
                  >
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
