import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceContentLayout } from "@/components/services/ServiceContentLayout";
import { createServiceMetadata, getServiceBySlug } from "@/data/services";

const SLUG = "sparkle-mehndi-design-varanasi";

export const metadata: Metadata = createServiceMetadata(SLUG);

export default function SparkleMehndiPage() {
  const service = getServiceBySlug(SLUG);
  if (!service) notFound();
  return <ServiceContentLayout service={service} />;
}
