import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { FiligreeCorner, MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import type { ServicePageData } from "@/data/services";

interface ServiceIntroductionProps {
  service: ServicePageData;
}

export function ServiceIntroduction({ service }: ServiceIntroductionProps) {
  const { introduction } = service;

  return (
    <section
      aria-labelledby="service-intro-heading"
      className="bg-ivory-50 py-14 sm:py-18 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2">
              <MiniLotusCrest className="h-4 w-7 text-gold-600" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                Style Overview
              </span>
            </div>

            <h2
              id="service-intro-heading"
              className="mt-3 font-serif text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight text-maroon-800"
            >
              {introduction.heading}
            </h2>

            {/* Direct AEO/GEO-friendly concise answer */}
            <p className="mt-4 rounded-xl border-l-4 border-gold-500 bg-ivory-100/90 px-5 py-4 text-sm font-medium leading-relaxed text-maroon-900 sm:text-[15.5px]">
              {introduction.directAnswer}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-[1.75] text-ink-700 sm:text-[15.5px]">
              {introduction.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="gold-bevel-frame rounded-2xl p-[1.5px] shadow-[var(--shadow-ivory-card)]">
              <div className="relative rounded-[14.5px] bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] p-6 sm:p-7">
                <FiligreeCorner
                  position="top-left"
                  className="absolute left-2.5 top-2.5 h-5 w-5 text-gold-600/75"
                />
                <FiligreeCorner
                  position="top-right"
                  className="absolute right-2.5 top-2.5 h-5 w-5 text-gold-600/75"
                />
                <h3 className="font-serif text-2xl font-bold text-maroon-800">
                  At a Glance
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold-700">
                  {service.theme.accentLabel}
                </p>

                <dl className="mt-5 divide-y divide-gold-500/25">
                  {introduction.highlights.map((item) => (
                    <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-serif text-lg font-semibold text-maroon-900">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
