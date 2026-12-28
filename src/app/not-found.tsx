import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { LotusDivider, MandalaMedallion } from "@/components/ornaments/HennaOrnament";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section surface="ivory" spacing="lg" className="relative overflow-hidden">
      <MandalaMedallion className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 text-gold-500/15" />
      <Container size="narrow" className="relative z-10 text-center">
        <Badge tone="maroon">404 · Page Not Found</Badge>
        <h1 className="mt-6 font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-tight text-maroon-900">
          This Page Has Not Been Woven Yet
        </h1>
        <LotusDivider className="mx-auto my-6 h-6 w-56 text-gold-600" />
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
          The route you requested does not exist in the Phase 1 foundation.
          Return home to explore the design system and planned architecture.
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
      </Container>
    </Section>
  );
}
