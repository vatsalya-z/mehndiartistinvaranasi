import { JsonLd } from "@/components/seo/JsonLd";
import { BridalAboutSection } from "@/components/services/bridal/BridalAboutSection";
import { BridalDesignVariations } from "@/components/services/bridal/BridalDesignVariations";
import { BridalHeroSection } from "@/components/services/bridal/BridalHeroSection";
import { BridalLowerEditorialSections } from "@/components/services/bridal/BridalLowerEditorialSections";
import { getRelatedServices, type ServicePageData } from "@/data/services";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo/jsonld";

interface ServiceContentLayoutProps {
  service: ServicePageData;
}

/**
 * Unified luxury editorial layout shared across ALL 10 individual mehndi service pages.
 * Each page dynamically renders its own unique photography, variations, visual study,
 * highlights, occasions, optional materials note, related services, FAQs, and JSON-LD.
 */
export function ServiceContentLayout({ service }: ServiceContentLayoutProps) {
  const related = getRelatedServices(service);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.name },
  ];

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: service.path },
  ]);

  const serviceSchema = buildServiceJsonLd({
    name: `${service.name} in Varanasi`,
    description: service.metaDescription,
    path: service.path,
  });

  return (
    <>
      <BridalHeroSection service={service} breadcrumbs={breadcrumbs} />
      <BridalAboutSection service={service} />
      <BridalDesignVariations service={service} />
      <BridalLowerEditorialSections service={service} related={related} />

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
    </>
  );
}
