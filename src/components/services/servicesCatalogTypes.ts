export type ServiceFilterGroup =
  | "all"
  | "bridal-wedding"
  | "regional-heritage"
  | "contemporary-festive";

export interface ServiceCatalogItem {
  indexLabel: string;
  slug: string;
  path: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  heroSubtitle: string;
  heroImage: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  variationTitles: string[];
  group: Exclude<ServiceFilterGroup, "all">;
}

export function classifyServiceGroup(
  slug: string
): Exclude<ServiceFilterGroup, "all"> {
  if (
    slug === "bridal-mehndi-design-varanasi" ||
    slug === "wedding-mehndi-varanasi" ||
    slug === "engagement-mehndi-varanasi"
  ) {
    return "bridal-wedding";
  }

  if (
    slug === "rajasthani-mehndi-design-varanasi" ||
    slug === "gujarati-mehndi-design-varanasi" ||
    slug === "marwadi-mehndi-design-varanasi"
  ) {
    return "regional-heritage";
  }

  return "contemporary-festive";
}

export const SERVICE_FILTER_TABS: ReadonlyArray<{
  id: ServiceFilterGroup;
  label: string;
}> = [
  { id: "all", label: "All 10 Styles" },
  { id: "bridal-wedding", label: "Bridal & Wedding" },
  { id: "regional-heritage", label: "Regional Heritage" },
  { id: "contemporary-festive", label: "Contemporary & Festive" },
];
