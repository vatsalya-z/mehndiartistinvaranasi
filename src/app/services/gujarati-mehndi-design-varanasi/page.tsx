import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceContentLayout } from "@/components/services/ServiceContentLayout";
import { createServiceMetadata, getServiceBySlug } from "@/data/services";

const SLUG = "gujarati-mehndi-design-varanasi";

export const metadata: Metadata = createServiceMetadata(SLUG);

export default function GujaratiMehndiPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();
  return <ServiceContentLayout service={service} />;
}
