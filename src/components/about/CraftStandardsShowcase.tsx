"use client";

import { motion } from "framer-motion";
import { Flower2, Leaf, Users } from "lucide-react";
import Image from "next/image";
import { KashiSkylineSketchSvg } from "@/components/about/AboutRoyalOrnaments";
import {
  MandalaMedallion,
  MiniLotusCrest,
} from "@/components/ornaments/HennaOrnament";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

const EDITORIAL_STANDARD_CARDS = [
  {
    id: "skin-conscious",
    title: "Skin-Conscious\nPreparation",
    description:
      "We use trusted, skin-friendly henna and follow careful preparation for a comfortable, lasting stain.",
    imageSrc: "/images/about/standard-henna-preparation.jpg",
    imageAlt:
      "Handcrafted brass-rimmed wooden bowl mounded with organic olive-green henna powder and fresh henna leaves",
    iconType: "leaf" as const,
  },
  {
    id: "artisanal-symmetry",
    title: "Artisanal Symmetry",
    description:
      "Every design is crafted with balance, detail, and a natural flow that enhances your look.",
    imageSrc: "/images/about/standard-mehndi-cones.jpg",
    imageAlt:
      "Three neatly hand-rolled golden-bronze traditional mehndi cones resting on an engraved antique brass tray",
    iconType: "flower" as const,
  },
  {
    id: "ensemble-harmony",
    title: "Personal Ensemble\nHarmony",
    description:
      "Motifs are thoughtfully adapted to your outfit, occasion, and overall wedding theme.",
    imageSrc: "/images/about/standard-banarasi-textile.jpg",
    imageAlt:
      "Deep crimson Banarasi silk bridal fabric showing intricate woven antique-gold zari floral and paisley embroidery",
    iconType: "lotus" as const,
  },
  {
    id: "consultative-planning",
    title: "Consultative\nEvent Planning",
    description:
      "We listen, understand your requirements, and guide you to the right design and service for your celebration.",
    imageSrc: "/images/about/standard-ceremonial-planning.jpg",
    imageAlt:
      "Ornate antique brass Mughal lantern glowing warmly beside a lit brass diya in a calm ceremonial setting",
    iconType: "users" as const,
  },
] as const;

function StandardMedallion({
  type,
}: {
  type: "leaf" | "flower" | "lotus" | "users";
}) {
  return (
    <span className="maroon-pill-gradient relative z-20 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-gold-300/85 text-gold-300 shadow-[0_8px_18px_-4px_rgba(63,11,23,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11 lg:h-12 lg:w-12">
      {type === "leaf" ? (
        <Leaf
          className="h-[18px] w-[18px] lg:h-5 lg:w-5"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      ) : type === "flower" ? (
        <Flower2
          className="h-[18px] w-[18px] lg:h-5 lg:w-5"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      ) : type === "users" ? (
        <Users
          className="h-[18px] w-[18px] lg:h-5 lg:w-5"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      ) : (
        <MiniLotusCrest className="h-4 w-6 text-gold-300 lg:h-[18px] lg:w-7" />
      )}
    </span>
  );
}

/**
 * Editorial Craft Standards Showcase ("Our Approach — Four Quiet Standards").
 * Shared luxury editorial card layout across mobile (1-column) and desktop (2×2 grid):
 * dedicated photography, curved gold right contours, deep burgundy circular icon
 * medallions, mandala corner lace, Varanasi skyline sketch, and seamless curved
 * burgundy-gold wave transition.
 */
export function CraftStandardsShowcase() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="craft-standards-heading"
      className="relative isolate overflow-hidden border-t border-gold-500/30 bg-gradient-to-b from-[#FFFBF4] via-[#FAF0E2] to-[#F4E6D2] pt-12 pb-0 sm:pt-14 lg:pt-20"
    >
      {/* Delicate pale champagne-gold corner mandala lace */}
      <MandalaMedallion className="pointer-events-none absolute -left-16 -top-14 h-44 w-44 text-gold-500/24 sm:h-56 sm:w-56 lg:-left-20 lg:-top-16 lg:h-72 lg:w-72 lg:text-gold-500/20" />
      <MandalaMedallion className="pointer-events-none absolute -right-16 -top-14 h-44 w-44 text-gold-500/24 sm:h-56 sm:w-56 lg:-right-20 lg:-top-16 lg:h-72 lg:w-72 lg:text-gold-500/20" />

      {/* Centered Section Header */}
      <div className="relative z-10 px-4 text-center sm:px-6">
        <MiniLotusCrest className="mx-auto h-4 w-7 text-[#B88B4A] lg:h-5 lg:w-8" />
        <div className="mx-auto mt-1.5 flex max-w-[260px] items-center justify-center gap-2.5 lg:max-w-[300px]">
          <span aria-hidden="true" className="gold-hairline-left h-px flex-1" />
          <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8E6624] sm:text-[10.5px] lg:text-[11px]">
            Our Approach
          </p>
          <span aria-hidden="true" className="gold-hairline-right h-px flex-1" />
        </div>

        <h2
          id="craft-standards-heading"
          className="mt-2 font-serif leading-[1.06] tracking-[-0.015em]"
        >
          <span className="block text-[clamp(1.85rem,7.8vw,2.55rem)] font-bold text-[#580E1B] lg:text-[clamp(2.35rem,3.6vw,3.1rem)]">
            Four Quiet Standards
          </span>
          <em className="block text-[clamp(1.75rem,7.3vw,2.4rem)] font-medium italic text-[#9E7129] lg:text-[clamp(2.2rem,3.3vw,2.9rem)]">
            Behind Every Line
          </em>
        </h2>

        <p className="mx-auto mt-2.5 max-w-[330px] text-[12.5px] leading-[1.58] text-[#4E3931] sm:max-w-md sm:text-[13.5px] lg:mt-3.5 lg:max-w-xl lg:text-[15px]">
          The thoughtful commitments that shape our mehndi work, preparation,
          and client experience in Varanasi.
        </p>
      </div>

      {/* 4 Luxury Horizontal Editorial Feature Cards (1-col mobile / 2×2 desktop) */}
      <div className="relative z-10 mx-auto mt-7 grid max-w-[540px] grid-cols-1 gap-4 px-4 sm:px-6 lg:mt-11 lg:max-w-[1160px] lg:grid-cols-2 lg:gap-6 lg:px-8 xl:gap-7">
        {EDITORIAL_STANDARD_CARDS.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.52,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative rounded-[20px] border border-[#DFC69F] bg-[#FFFBF4]/95 p-[4px] shadow-[0_14px_30px_-14px_rgba(63,11,23,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A263] hover:shadow-[0_22px_42px_-16px_rgba(63,11,23,0.26)] active:scale-[0.99] sm:p-[5px] lg:rounded-[22px]"
          >
            {/* Inner thin gold outline frame */}
            <div className="relative flex h-full min-h-[124px] items-stretch overflow-hidden rounded-[15.5px] border border-[#D8B67A]/65 bg-gradient-to-r from-[#FFFDF9] via-[#FAF0E2] to-[#F7E9D6] sm:min-h-[140px] lg:min-h-[178px] lg:rounded-[17px] xl:min-h-[190px]">
              {/* Left Photographic Visual Panel with arched gold right contour */}
              <div className="relative w-[34%] min-w-[104px] shrink-0 overflow-hidden sm:w-[36%] lg:w-[38%]">
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full overflow-hidden rounded-r-[26px] border-r-[1.5px] border-[#C9A263]/85 bg-ivory-200 shadow-[4px_0_14px_-6px_rgba(63,11,23,0.24)] lg:rounded-r-[32px]"
                >
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 38vw, (max-width: 1024px) 210px, 240px"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-luxury)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(125deg, rgba(255, 250, 232, 0.22) 0%, transparent 45%)",
                    }}
                  />
                </motion.div>
              </div>

              {/* Center Bridging Medallion on Delicate Vertical Gold Hairline */}
              <div className="relative flex items-center justify-center px-1.5 sm:px-2.5 lg:px-3.5">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-2.5 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-500/40 to-transparent"
                />
                <StandardMedallion type={card.iconType} />
              </div>

              {/* Right Editorial Content */}
              <div className="flex min-w-0 flex-1 flex-col justify-center py-3 pr-3.5 pl-1 text-left sm:py-4 sm:pr-5 lg:py-5 lg:pr-6 lg:pl-1.5">
                <h3 className="whitespace-pre-line font-serif text-[17.5px] font-bold leading-[1.12] text-[#4A0D18] min-[390px]:text-[18.5px] sm:text-[21px] lg:text-[23px] xl:text-[25px]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[11.5px] leading-[1.48] text-[#4E3931] min-[390px]:text-[12px] sm:text-[13px] lg:mt-2 lg:text-[14px] lg:leading-[1.55] xl:text-[14.5px]">
                  {card.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Varanasi Ghats Architectural Sketch + Seamless Curved Burgundy-Gold Wave */}
      <div className="relative mt-6 h-32 w-full overflow-hidden sm:h-36 lg:mt-8 lg:h-[195px] xl:h-[210px]">
        <KashiSkylineSketchSvg className="pointer-events-none absolute bottom-3 left-0 h-auto w-[235px] opacity-55 sm:w-[275px] lg:bottom-4 lg:left-6 lg:w-[355px] lg:opacity-50 xl:left-10 xl:w-[390px]" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 68"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-11 w-full sm:h-12 lg:h-14"
        >
          <path
            d="M0 40 Q360 66 720 34 Q1080 2 1440 30 L1440 68 L0 68 Z"
            fill="#4E0E19"
          />
          <path
            d="M0 40 Q360 66 720 34 Q1080 2 1440 30"
            fill="none"
            stroke="#D9B166"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </section>
  );
}
