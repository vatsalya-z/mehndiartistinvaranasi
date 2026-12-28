import { CalendarHeart } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { ServicePageData } from "@/data/services";

interface OccasionSectionProps {
  service: ServicePageData;
}

export function OccasionSection({ service }: OccasionSectionProps) {
  return (
    <section
      aria-labelledby="occasions-heading"
      className="bg-ivory-50 py-14 sm:py-18"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="occasions-heading"
            className="font-serif text-[clamp(1.7rem,3.2vw,2.45rem)] font-bold text-maroon-800"
          >
            {service.occasionsHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-700 sm:text-[15.5px]">
            {service.occasionsIntro}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {service.occasions.map((occasion, idx) => (
            <Reveal key={occasion.id} delay={idx * 0.08}>
              <div className="h-full rounded-2xl border border-gold-500/40 bg-ivory-100/75 p-6">
                <CalendarHeart
                  className="h-6 w-6 text-gold-700"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-serif text-xl font-bold text-maroon-900">
                  {occasion.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  {occasion.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
