import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";
import type { ServicePageData } from "@/data/services";

interface DesignVariationsProps {
  service: ServicePageData;
}

export function DesignVariations({ service }: DesignVariationsProps) {
  const layout = service.theme.variationLayout;

  return (
    <section
      id="designs"
      aria-labelledby="designs-heading"
      className="bg-ivory-radial border-y border-gold-500/25 py-14 sm:py-18 lg:py-20"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <MiniLotusCrest className="mx-auto h-4 w-7 text-gold-600" />
          <div className="mt-1 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="gold-hairline-left hidden h-[1.5px] flex-1 sm:block" />
            <h2
              id="designs-heading"
              className="min-w-0 font-serif text-[clamp(1.6rem,3.2vw,2.45rem)] font-bold leading-tight text-maroon-800 sm:max-w-[75%]"
            >
              {service.variationsHeading}
            </h2>
            <span aria-hidden="true" className="gold-hairline-right hidden h-[1.5px] flex-1 sm:block" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-[15.5px]">
            {service.variationsIntro}
          </p>
        </Reveal>

        {layout === "editorial-list" ? (
          <div className="mx-auto mt-10 max-w-4xl divide-y divide-gold-500/35 rounded-2xl border border-gold-500/45 bg-ivory-50/90 px-6 py-2 shadow-[var(--shadow-ivory-card)] sm:px-8">
            {service.variations.map((variation, idx) => (
              <Reveal key={variation.id} delay={idx * 0.05}>
                <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-2xl font-bold leading-none text-gold-600">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-maroon-800 sm:text-2xl">
                        {variation.title}
                      </h3>
                      <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-700">
                        {variation.description}
                      </p>
                    </div>
                  </div>
                  <span className="ml-10 inline-flex shrink-0 self-start rounded-full border border-gold-500/50 bg-gold-100/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-700 sm:ml-0">
                    {variation.detailTag}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        ) : layout === "arched-cards" ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.variations.map((variation, idx) => (
              <Reveal key={variation.id} delay={(idx % 3) * 0.07}>
                <TiltCard3D maxTilt={4.5} className="h-full">
                  <div className="gold-bevel-frame h-full rounded-t-[48px] rounded-b-2xl p-[1.5px] shadow-[var(--shadow-ivory-card)]">
                    <div className="flex h-full flex-col items-center rounded-t-[46px] rounded-b-[14.5px] bg-gradient-to-b from-[#fffbf3] to-[#f7ebdd] px-6 pb-7 pt-8 text-center">
                      <MiniLotusCrest className="h-4 w-7 text-gold-600" />
                      <span className="mt-2.5 rounded-full border border-maroon-800/15 bg-maroon-100/60 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-maroon-800">
                        {variation.detailTag}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-maroon-900">
                        {variation.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-700">
                        {variation.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.variations.map((variation, idx) => (
              <Reveal key={variation.id} delay={(idx % 3) * 0.07}>
                <TiltCard3D maxTilt={4.5} className="h-full">
                  <div className="h-full rounded-2xl border border-gold-500/45 bg-ivory-50 p-6 shadow-[var(--shadow-ivory-card)] transition-colors hover:border-maroon-800/40">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                        Style 0{idx + 1}
                      </span>
                      <span className="rounded-full border border-gold-500/40 bg-gold-100/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-maroon-900">
                        {variation.detailTag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-maroon-800">
                      {variation.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">
                      {variation.description}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
