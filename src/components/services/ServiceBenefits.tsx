import {
  Clock,
  Compass,
  Flower2,
  Gem,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { ServiceBenefit, ServicePageData } from "@/data/services";

function BenefitIcon({ kind }: { kind: ServiceBenefit["icon"] }) {
  const cls = "h-6 w-6 text-gold-300";
  switch (kind) {
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "flower":
      return <Flower2 className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "gem":
      return <Gem className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
  }
}

interface ServiceBenefitsProps {
  service: ServicePageData;
}

export function ServiceBenefits({ service }: ServiceBenefitsProps) {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="bg-maroon-radial relative overflow-hidden py-14 text-ivory-50 sm:py-18"
    >
      <div aria-hidden="true" className="gold-hairline absolute inset-x-0 top-0 h-px" />
      <div aria-hidden="true" className="gold-hairline absolute inset-x-0 bottom-0 h-px" />

      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="benefits-heading"
            className="font-serif text-[clamp(1.7rem,3.2vw,2.45rem)] font-bold text-ivory-50"
          >
            {service.benefitsHeading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.benefits.map((benefit, idx) => (
            <Reveal key={benefit.id} delay={idx * 0.06}>
              <div className="h-full rounded-2xl border border-gold-300/30 bg-maroon-950/45 p-6 backdrop-blur-xs">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/40 bg-maroon-800/80">
                  <BenefitIcon kind={benefit.icon} />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-gold-300">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-100/85">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
