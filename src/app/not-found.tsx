import { ArrowLeft, BookOpen, Calendar, Images, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { LotusDivider, MandalaMedallion } from "@/components/ornaments/HennaOrnament";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const RECOVERY_LINKS = [
  { href: "/services", label: "All 10 Mehndi Services", icon: Sparkles },
  { href: "/gallery", label: "Design Gallery", icon: Images },
  { href: "/areas-we-serve", label: "Varanasi Locations", icon: MapPin },
  { href: "/blog", label: "Mehndi Journal & Guides", icon: BookOpen },
  { href: "/book-bridal-mehndi", label: "Book Bridal Mehndi", icon: Calendar },
];

export default function NotFound() {
  return (
    <Section surface="ivory" spacing="lg" className="relative overflow-hidden">
      <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 text-gold-500/15" />
      <Container size="narrow" className="relative z-10 text-center">
        <Badge tone="maroon">404 · Page Not Found</Badge>
        <h1 className="mt-6 font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-tight text-maroon-900">
          This Page Could Not Be Found
        </h1>
        <LotusDivider className="mx-auto my-6 h-6 w-56 text-gold-600" />
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
          The page you requested may have moved or is no longer available.
          Explore our bridal mehndi services, design gallery, Varanasi service
          areas, or planning guides below.
        </p>
        <div className="mt-8">
          <Button
            href="/"
            variant="primary"
            size="lg"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
          >
            Back to Home
          </Button>
        </div>
        <nav
          aria-label="Helpful recovery links"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {RECOVERY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DFC291] bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold text-maroon-900 transition-colors hover:border-[#650D22] hover:bg-[#650D22] hover:text-ivory-50"
              >
                <Icon className="h-3.5 w-3.5 text-[#B2812E]" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </Container>
    </Section>
  );
}
