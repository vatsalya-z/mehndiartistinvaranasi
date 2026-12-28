"use client";

import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

type FaqTopic = "all" | "booking" | "care" | "styles" | "locations";

interface GeneralFaqItem {
  id: string;
  topic: Exclude<FaqTopic, "all">;
  question: string;
  answer: string;
}

const TOPICS: Array<{ slug: FaqTopic; label: string }> = [
  { slug: "all", label: "All Topics" },
  { slug: "booking", label: "Booking & Scheduling" },
  { slug: "styles", label: "Design Styles & Materials" },
  { slug: "care", label: "Preparation & Aftercare" },
  { slug: "locations", label: "Varanasi Home Visits" },
];

const GENERAL_FAQS: GeneralFaqItem[] = [
  {
    id: "gen-book-1",
    topic: "booking",
    question: "How far ahead should I enquire for bridal or festival dates?",
    answer:
      "Peak wedding seasons, Teej, and Karwa Chauth dates receive concentrated demand. Reaching out as soon as your event schedule is finalized helps confirm availability comfortably.",
  },
  {
    id: "gen-book-2",
    topic: "booking",
    question: "What details should I include when sending an enquiry?",
    answer:
      "Share your occasion date, preferred mehndi style (such as bridal, Arabic, or festive), Varanasi venue locality, estimated guest count if booking for family, and any outfit reference ideas.",
  },
  {
    id: "gen-book-3",
    topic: "booking",
    question: "Can I book mehndi for both the bride and family guests together?",
    answer:
      "Yes. Combining full bridal artistry with coordinated guest or family trails keeps the celebration cohesive and simplifies venue scheduling.",
  },
  {
    id: "gen-style-1",
    topic: "styles",
    question: "How do I choose between Arabic, Rajasthani, Gujarati, and Marwadi styles?",
    answer:
      "Arabic focuses on flowing floral outlines and open skin space. Rajasthani highlights architectural jaali and mirrored symmetry. Gujarati celebrates swirling paisleys, and Marwadi emphasizes dense traditional full coverage.",
  },
  {
    id: "gen-style-2",
    topic: "styles",
    question: "Are sparkle or glitter mehndi materials always available?",
    answer:
      "Specific shimmer materials, color highlights, and skin-sensitivity options are confirmed directly during your booking consultation before the appointment.",
  },
  {
    id: "gen-style-3",
    topic: "styles",
    question: "Are the photos shown in the gallery verified studio portfolio images?",
    answer:
      "Not yet—all current photos are clearly labeled licensed illustrative inspirations. Verified business-owned portfolio work will replace them before final studio launch.",
  },
  {
    id: "gen-care-1",
    topic: "care",
    question: "How should hands be prepared before a mehndi session?",
    answer:
      "Wash and dry hands thoroughly and avoid heavy lotions or oils right before application so henna sits cleanly on the skin surface.",
  },
  {
    id: "gen-care-2",
    topic: "care",
    question: "What seating setup helps during a long bridal sitting?",
    answer:
      "A firm chair or low diwan with back support, bright natural or warm overhead lighting, and a small table for resting elbows keeps long sessions relaxed.",
  },
  {
    id: "gen-loc-1",
    topic: "locations",
    question: "Which localities in Varanasi can I enquire about for home visits?",
    answer:
      "You can enquire for Varanasi city as well as Lanka, Assi, Bhelupur, Sigra, Mahmoorganj, Cantt, Durgakund, Sarnath, and Ramnagar. Exact travel confirmation happens per booking.",
  },
  {
    id: "gen-loc-2",
    topic: "locations",
    question: "Should I mention narrow lanes or ghat-side hotel access when enquiring?",
    answer:
      "Yes. Sharing landmarks, parking details, or early-morning arrival instructions ensures smooth planning for heritage ghat properties and central neighborhoods.",
  },
];

export function FaqDirectory() {
  const [topic, setTopic] = useState<FaqTopic>("all");
  const [openId, setOpenId] = useState<string | null>(GENERAL_FAQS[0]?.id ?? null);

  const visibleFaqs = useMemo(() => {
    if (topic === "all") return GENERAL_FAQS;
    return GENERAL_FAQS.filter((item) => item.topic === topic);
  }, [topic]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter FAQs by topic"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {TOPICS.map((t) => {
          const active = topic === t.slug;
          return (
            <button
              key={t.slug}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setTopic(t.slug);
                setOpenId(null);
              }}
              className={cn(
                "min-h-[42px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-colors",
                active
                  ? "maroon-pill-gradient border-gold-300/60 text-white"
                  : "border-gold-500/45 bg-ivory-50 text-ink-900 hover:bg-gold-100"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-3">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `dir-faq-panel-${faq.id}`;
          const btnId = `dir-faq-btn-${faq.id}`;

          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-gold-500/45 bg-ivory-50 shadow-xs"
            >
              <h2>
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
              </h2>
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
    </div>
  );
}
