import { ServiceContentLayout } from "@/components/services/ServiceContentLayout";
import type { ServicePageData } from "@/data/services";

interface BridalEditorialPageProps {
  service: ServicePageData;
}

/** Backwards-compatible wrapper delegating to the unified `ServiceContentLayout`. */
export function BridalEditorialPage({ service }: BridalEditorialPageProps) {
  return <ServiceContentLayout service={service} />;
}
