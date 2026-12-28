import { JsonLd } from "@/components/seo/JsonLd";
import { BookingCTA } from "@/components/services/BookingCTA";
import { DesignVariations } from "@/components/services/DesignVariations";
import { OccasionSection } from "@/components/services/OccasionSection";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceBenefits } from "@/components/services/ServiceBenefits";
import { ServiceFAQs } from "@/components/services/ServiceFAQs";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceImageGallery } from "@/components/services/ServiceImageGallery";
import { ServiceIntroduction } from "@/components/services/ServiceIntroduction";
import { getGalleryCategoryForService } from "@/data/gallery";
import { getRelatedServices, type ServicePageData } from "@/data/services";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo/jsonld";

interface ServiceContentLayoutProps {
  service: ServicePageData;
}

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
      <ServiceHero service={service} breadcrumbs={breadcrumbs} />
      <ServiceIntroduction service={service} />
      <DesignVariations service={service} />
      <ServiceImageGallery service={service} />
      <ServiceBenefits service={service} />
      <OccasionSection service={service} />
      <BookingCTA service={service} />
      <RelatedServices
        related={related}
        galleryCategory={getGalleryCategoryForService(service.slug)}
      />
      <ServiceFAQs service={service} />

      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
    </>
  );
}
