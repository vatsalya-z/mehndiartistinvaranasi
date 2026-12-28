import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { ServicePageData } from "@/data/services";

interface RelatedServicesProps {
  related: ServicePageData[];
  galleryCategory?: string;
}

export function RelatedServices({ related, galleryCategory }: RelatedServicesProps) {
  const galleryHref = galleryCategory ? `/gallery?category=${galleryCategory}` : "/gallery";
  return (
    <section
      aria-labelledby="related-services-heading"
      className="bg-ivory-50 py-14 sm:py-18"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
              Continue Exploring
            </p>
            <h2
              id="related-services-heading"
              className="mt-1 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-maroon-800"
            >
              Related Mehndi Services
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/60 bg-ivory-50 px-4 py-2 text-maroon-900 transition-colors hover:bg-gold-100"
            >
              All 10 Services
              <ArrowRight className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />
            </Link>
            <Link
              href={galleryHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-maroon-800/20 px-4 py-2 text-maroon-800 transition-colors hover:bg-maroon-100/50"
            >
              Gallery
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item, idx) => (
            <Reveal key={item.slug} delay={idx * 0.06}>
              <Link
                href={item.path}
                className="gold-bevel-frame group block h-full rounded-2xl p-[1.5px] shadow-[var(--shadow-ivory-card)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[14.5px] bg-ivory-50">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory-200">
                    <Image
                      src={item.heroImage.src}
                      alt={item.heroImage.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      style={{ objectPosition: item.heroImage.objectPosition ?? "center" }}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-maroon-900">
                      {item.name}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold uppercase tracking-[0.12em] text-maroon-800 group-hover:text-gold-700">
                      Explore Service
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
