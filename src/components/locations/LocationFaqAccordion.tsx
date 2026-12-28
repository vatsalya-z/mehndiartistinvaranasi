"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import type { LocationFaqItem } from "@/data/locations";
import { cn } from "@/lib/cn";

interface LocationFaqAccordionProps {
  items: LocationFaqItem[];
  idPrefix: string;
}

export function LocationFaqAccordion({
  items,
  idPrefix,
}: LocationFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${idPrefix}-faq-trigger-${idx}`;
        const panelId = `${idPrefix}-faq-panel-${idx}`;

        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-xl border border-[#DFC291] bg-gradient-to-b from-[#FFFDF9] to-[#F8EEDF] shadow-[0_8px_20px_-14px_rgba(63,11,23,0.18)]"
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left font-serif text-[18px] font-semibold leading-snug text-[#4A0D18] transition-colors hover:bg-[#F7EBDD]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C99A45]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C99A45]/60 text-[#9E7129] transition-colors",
                    isOpen && "bg-[#650D22] text-[#F5D692]"
                  )}
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="border-t border-[#C99A45]/25 px-5 py-4 text-sm leading-relaxed text-[#493326]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
