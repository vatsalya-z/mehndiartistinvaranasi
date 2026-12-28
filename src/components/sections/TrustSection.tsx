import { Gem, MapPin, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export interface TrustPillar {
  id: string;
  labelTop: string;
  labelBottom?: string;
  icon: "gem" | "users" | "shield" | "pin";
  /** Optional verified statistic — remains null until business verifies. */
  verifiedStatValue: number | null;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "artistry",
    labelTop: "Dedicated Bridal",
    labelBottom: "Artistry",
    icon: "gem",
    verifiedStatValue: null,
  },
  {
    id: "consultations",
    labelTop: "Bespoke Client",
    labelBottom: "Consultations",
    icon: "users",
    verifiedStatValue: null,
  },
  {
    id: "quality",
    labelTop: "Premium Quality",
    labelBottom: "Designs",
    icon: "shield",
    verifiedStatValue: null,
  },
  {
    id: "coverage",
    labelTop: "Trusted in Varanasi",
    icon: "pin",
    verifiedStatValue: null,
  },
];

function PillarIcon({ kind }: { kind: TrustPillar["icon"] }) {
  const cls = "h-6 w-6 shrink-0 text-gold-300 sm:h-8 sm:w-8";
  switch (kind) {
    case "gem":
      return <Gem className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "users":
      return <Users className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "pin":
      return <MapPin className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

/**
 * Full-width maroon & gold trust pill matching the approved visual reference.
 * Strictly displays honest qualitative commitments — zero invented numbers.
 */
export function TrustSection() {
  return (
    <section
      id="trust"
      aria-label="Why Choose Us"
      className="relative overflow-hidden bg-ivory-50 py-6 sm:py-8"
    >
      {/* Subtle sweeping maroon flank curves matching the reference ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-14 -translate-y-1/2 bg-gradient-to-r from-maroon-900 via-transparent to-maroon-900 opacity-85 sm:h-16 lg:opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[calc(50%-29px)] h-[1.5px] bg-gradient-to-r from-gold-300 via-transparent to-gold-300 sm:top-[calc(50%-33px)]"
      />

      <Container className="relative z-10">
        <Reveal>
          <div className="gold-bevel-frame rounded-2xl p-[1.5px] shadow-[0_14px_30px_-14px_rgba(41,6,14,0.55)] lg:rounded-full">
            <div className="bg-maroon-radial grid grid-cols-2 divide-gold-300/35 overflow-hidden rounded-[14.5px] lg:grid-cols-4 lg:divide-x lg:rounded-full">
              {TRUST_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className={`flex items-center justify-center gap-2.5 px-3 py-3.5 sm:gap-3.5 sm:px-6 sm:py-5 ${
                    idx < 2 ? "border-b border-gold-300/25 lg:border-b-0" : ""
                  } ${idx % 2 === 0 ? "border-r border-gold-300/25 lg:border-r-0" : ""}`}
                >
                  <PillarIcon kind={pillar.icon} />
                  <p className="font-serif text-[14px] font-semibold leading-[1.18] text-ivory-50 sm:text-[17px] xl:text-[19px]">
                    <span className="block">{pillar.labelTop}</span>
                    {pillar.labelBottom ? (
                      <span className="block text-gold-300/95">
                        {pillar.labelBottom}
                      </span>
                    ) : null}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
