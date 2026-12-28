export type RouteStatus = "published" | "planned";

export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  status: RouteStatus;
  previewAnchor?: string;
  dropdown?: NavDropdownItem[];
}

export function resolveNavHref(item: NavItem): string {
  if (item.status === "published") {
    return item.href;
  }
  return item.previewAnchor ?? "/";
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/", status: "published" },
  { label: "About", href: "/about", status: "published" },
  {
    label: "Services",
    href: "/services",
    status: "published",
    dropdown: [
      { label: "All Mehndi Services", href: "/services", description: "Explore all 10 service categories" },
      { label: "Book Bridal Mehndi", href: "/book-bridal-mehndi", description: "5-step bridal enquiry form" },
      { label: "Wedding & Group Enquiry", href: "/wedding-enquiry", description: "Family, planner & guest bookings" },
      { label: "Bridal Mehndi", href: "/services/bridal-mehndi-design-varanasi", description: "Full-hand & foot bridal designs" },
      { label: "Wedding & Family Mehndi", href: "/services/wedding-mehndi-varanasi", description: "Guest & family sessions" },
      { label: "Engagement Mehndi", href: "/services/engagement-mehndi-varanasi", description: "Ring ceremony & couple motifs" },
      { label: "Festival Mehndi", href: "/services/festival-mehndi-varanasi", description: "Teej, Diwali & family events" },
      { label: "Arabic Mehndi", href: "/services/arabic-mehndi-design-varanasi", description: "Flowing floral bel trails" },
      { label: "Rajasthani Mehndi", href: "/services/rajasthani-mehndi-design-varanasi", description: "Jaali & heritage motifs" },
      { label: "Gujarati Mehndi", href: "/services/gujarati-mehndi-design-varanasi", description: "Paisley & symmetrical palms" },
      { label: "Marwadi Mehndi", href: "/services/marwadi-mehndi-design-varanasi", description: "Dense traditional coverage" },
      { label: "Sparkle Mehndi", href: "/services/sparkle-mehndi-design-varanasi", description: "Reception & evening accents" },
      { label: "Karwa Chauth Mehndi", href: "/services/karwa-chauth-mehndi-varanasi", description: "Auspicious festive mandalas" },
    ],
  },
  { label: "Gallery", href: "/gallery", status: "published" },
  {
    label: "Areas We Serve",
    href: "/areas-we-serve",
    status: "published",
    dropdown: [
      { label: "All Varanasi Areas", href: "/areas-we-serve", description: "Browse all 10 Varanasi localities" },
      { label: "Varanasi", href: "/areas-we-serve/varanasi" },
      { label: "Lanka", href: "/areas-we-serve/lanka" },
      { label: "Assi", href: "/areas-we-serve/assi" },
      { label: "Bhelupur", href: "/areas-we-serve/bhelupur" },
      { label: "Sigra", href: "/areas-we-serve/sigra" },
      { label: "Mahmoorganj", href: "/areas-we-serve/mahmoorganj" },
      { label: "Cantt (Cantonment)", href: "/areas-we-serve/cantt" },
      { label: "Durgakund", href: "/areas-we-serve/durgakund" },
      { label: "Sarnath", href: "/areas-we-serve/sarnath" },
      { label: "Ramnagar", href: "/areas-we-serve/ramnagar" },
    ],
  },
  { label: "Blog", href: "/blog", status: "published" },
  { label: "Contact", href: "/contact", status: "published" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/", status: "published" },
  { label: "About", href: "/about", status: "published" },
  { label: "Services", href: "/services", status: "published" },
  { label: "Book Bridal Mehndi", href: "/book-bridal-mehndi", status: "published" },
  { label: "Wedding Enquiry", href: "/wedding-enquiry", status: "published" },
  { label: "Gallery", href: "/gallery", status: "published" },
  { label: "Blog", href: "/blog", status: "published" },
  { label: "FAQs", href: "/faqs", status: "published" },
  { label: "Blog", href: "/blog", status: "published" },
  { label: "Contact", href: "/contact", status: "published" },
];

export const footerPopularServices: NavItem[] = [
  { label: "Bridal Mehndi", href: "/services/bridal-mehndi-design-varanasi", status: "published" },
  { label: "Wedding Mehndi", href: "/services/wedding-mehndi-varanasi", status: "published" },
  { label: "Arabic Mehndi", href: "/services/arabic-mehndi-design-varanasi", status: "published" },
  { label: "Engagement Mehndi", href: "/services/engagement-mehndi-varanasi", status: "published" },
];

export const footerServiceAreas: NavItem[] = [
  { label: "Varanasi", href: "/areas-we-serve/varanasi", status: "published" },
  { label: "Lanka", href: "/areas-we-serve/lanka", status: "published" },
  { label: "Sigra", href: "/areas-we-serve/sigra", status: "published" },
  { label: "Sarnath", href: "/areas-we-serve/sarnath", status: "published" },
  { label: "Ramnagar", href: "/areas-we-serve/ramnagar", status: "published" },
  { label: "All 10 Areas", href: "/areas-we-serve", status: "published" },
];
