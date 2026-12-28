import { businessContact, siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";
import { locationsData } from "@/data/locations";
import { servicePages } from "@/data/services";
import { buildCanonicalUrl } from "@/lib/seo/metadata";

/**
 * Dynamically generated `/llms.txt` and `/llms-full.txt` Markdown resources.
 * Derived strictly from verified canonical site data (zero invented metrics,
 * prices, phone numbers, reviews, or unverified claims).
 */
export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${siteConfig.brandName}`,
    "",
    `> ${siteConfig.defaultDescription}`,
    "",
    `Website: ${siteConfig.url}`,
    `Location: ${siteConfig.region.city}, ${siteConfig.region.state}, ${siteConfig.region.country}`,
    `Language: ${siteConfig.language}`,
    "",
    "## Primary Navigation",
    `- [Home](${buildCanonicalUrl("/")}): Bridal, wedding, festive, and custom mehndi artistry in Varanasi.`,
    `- [About](${buildCanonicalUrl("/about")}): Craft philosophy, skin-conscious preparation, and event planning approach.`,
    `- [All 10 Mehndi Services](${buildCanonicalUrl("/services")}): Overview and style comparison across every offered mehndi category.`,
    `- [Design Gallery](${buildCanonicalUrl("/gallery")}): Searchable and filterable mehndi portfolio inspiration gallery.`,
    `- [Areas We Serve](${buildCanonicalUrl("/areas-we-serve")}): Directory of 10 Varanasi localities considered for home and venue visits.`,
    `- [The Kashi Mehndi Journal (Blog)](${buildCanonicalUrl("/blog")}): Bridal preparation, henna aftercare, style comparisons, and planning guides.`,
    `- [FAQs](${buildCanonicalUrl("/faqs")}): Direct answers on booking, design planning, and aftercare.`,
    `- [Book Bridal Mehndi](${buildCanonicalUrl("/book-bridal-mehndi")}): 5-step bridal mehndi enquiry form.`,
    `- [Wedding & Group Enquiry](${buildCanonicalUrl("/wedding-enquiry")}): Family, planner, and wedding guest booking enquiries.`,
    `- [Contact](${buildCanonicalUrl("/contact")}): General enquiry form and Varanasi service information.`,
    "",
    "## Mehndi Services in Varanasi",
    ...servicePages.map(
      (s) => `- [${s.name}](${buildCanonicalUrl(s.path)}): ${s.metaDescription}`
    ),
    "",
    "## Varanasi Localities We Serve",
    ...locationsData.map(
      (l) => `- [${l.name}, Varanasi](${buildCanonicalUrl(l.path)}): ${l.metaDescription}`
    ),
    "",
    "## Guides & Articles (The Kashi Mehndi Journal)",
    ...blogPosts.map(
      (p) => `- [${p.title}](${buildCanonicalUrl(p.path)}): ${p.metaDescription}`
    ),
    "",
    "## Machine-Readable Resources",
    `- [XML Sitemap](${buildCanonicalUrl("/sitemap.xml")})`,
    `- [Robots Policy](${buildCanonicalUrl("/robots.txt")})`,
    `- [Comprehensive LLM Guide](${buildCanonicalUrl("/llms-full.txt")})`,
    "",
    "## Booking & Accuracy Notice",
    "All bookings are confirmed individually only after reviewing event date, venue locality, and service requirements. Exact availability, travel coordination, and pricing are shared upon enquiry.",
  ];

  if (businessContact.phone.verified && businessContact.phone.value) {
    lines.push(`Phone: ${businessContact.phone.value}`);
  }
  if (businessContact.email.verified && businessContact.email.value) {
    lines.push(`Email: ${businessContact.email.value}`);
  }

  return `${lines.join("\n")}\n`;
}

export function buildLlmsFullTxt(): string {
  const lines: string[] = [
    `# ${siteConfig.brandName} — Comprehensive Reference`,
    "",
    `> ${siteConfig.defaultDescription}`,
    "",
    `Canonical Origin: ${siteConfig.url}`,
    `Service Region: ${siteConfig.region.city}, ${siteConfig.region.state}, ${siteConfig.region.country}`,
    "Honesty Policy: This document contains only verified site information. Pricing, phone numbers, client reviews, and date availability are confirmed individually upon enquiry.",
    "",
    "## Brand & Craft Overview",
    `${siteConfig.brandName} serves brides, families, wedding planners, and festive hosts across Varanasi, Uttar Pradesh. Enquiries cover solo bridal mehndi, coordinated family and wedding guest sessions, engagement ring ceremonies, Indian festivals (Teej, Diwali, Raksha Bandhan), Karwa Chauth, and regional styles including Arabic, Rajasthani, Gujarati, Marwadi, and sparkle occasion mehndi.`,
    "",
    "## Detailed Service Catalog (10 Services)",
  ];

  for (const s of servicePages) {
    lines.push(
      "",
      `### ${s.name}`,
      `URL: ${buildCanonicalUrl(s.path)}`,
      `Category: ${s.categoryLabel}`,
      `Summary: ${s.introduction.directAnswer}`,
      "Common Variations:",
      ...s.variations.map((v) => `- ${v.title}: ${v.description}`),
      "Key FAQs:",
      ...s.faqs.slice(0, 3).map((f) => `- Q: ${f.question} A: ${f.answer}`)
    );
  }

  lines.push("", "## Varanasi Service Locations (10 Localities)");
  for (const l of locationsData) {
    lines.push(
      "",
      `### Mehndi Artist in ${l.name}, Varanasi`,
      `URL: ${buildCanonicalUrl(l.path)}`,
      `Overview: ${l.overviewParagraphs[0]}`,
      `Key Landmarks: ${l.landmarks.join(", ")}`,
      `Typical Settings: ${l.celebrationSettings.join("; ")}`
    );
  }

  lines.push("", "## Editorial Guides (The Kashi Mehndi Journal)");
  for (const p of blogPosts) {
    lines.push(
      "",
      `### ${p.title}`,
      `URL: ${buildCanonicalUrl(p.path)}`,
      `Category: ${p.category} | Published: ${p.publishedAt} | ${p.readTime}`,
      `Summary: ${p.excerpt}`,
      "Key Takeaways:",
      ...p.keyTakeaways.map((t) => `- ${t}`)
    );
  }

  lines.push(
    "",
    "## Enquiry & Booking Pages",
    `- Bridal Mehndi 5-Step Enquiry: ${buildCanonicalUrl("/book-bridal-mehndi")}`,
    `- Wedding & Group Mehndi Enquiry: ${buildCanonicalUrl("/wedding-enquiry")}`,
    `- General Contact & Locality Enquiry: ${buildCanonicalUrl("/contact")}`,
    `- Design Gallery: ${buildCanonicalUrl("/gallery")}`,
    `- FAQs Directory: ${buildCanonicalUrl("/faqs")}`,
    ""
  );

  return lines.join("\n");
}
