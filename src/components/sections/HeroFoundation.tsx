"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AmbientGoldBackdrop } from "@/components/ornaments/AmbientGoldBackdrop";
import { LotusDivider } from "@/components/ornaments/HennaOrnament";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cinematicReveal, staggerContainer } from "@/lib/motion/presets";

interface HeroFoundationProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  footnote?: string;
}

/**
 * Reusable luxury hero section with progressive-enhancement desktop 3D backdrop,
 * SVG henna ornaments fallback on mobile, and accessible semantic heading hierarchy.
 */
export function HeroFoundation({
  eyebrow,
  title,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  footnote,
}: HeroFoundationProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-ivory-radial relative isolate flex min-h-[78svh] items-center overflow-hidden border-b border-gold-500/25 py-20 md:min-h-[82svh] md:py-28"
    >
      <AmbientGoldBackdrop />

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={cinematicReveal}>
            <Badge tone="maroon">{eyebrow}</Badge>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={cinematicReveal}
            className="mt-7 font-serif text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-maroon-900"
          >
            {title}
          </motion.h1>

          <motion.div variants={cinematicReveal} className="my-6 w-56">
            <LotusDivider className="h-6 w-full text-gold-600" />
          </motion.div>

          <motion.p
            variants={cinematicReveal}
            className="max-w-2xl text-base leading-relaxed text-ink-700 sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            variants={cinematicReveal}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Button
              href={primaryCtaHref}
              variant="primary"
              size="lg"
              leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
            >
              {primaryCtaLabel}
            </Button>
            <Button
              href={secondaryCtaHref}
              variant="outline"
              size="lg"
              rightIcon={<ArrowDownRight className="h-4 w-4" aria-hidden="true" />}
            >
              {secondaryCtaLabel}
            </Button>
          </motion.div>

          {footnote ? (
            <motion.p
              variants={cinematicReveal}
              className="mt-8 text-xs uppercase tracking-[0.16em] text-gold-700"
            >
              {footnote}
            </motion.p>
          ) : null}
        </motion.div>
      </Container>
    </section>
  );
}
