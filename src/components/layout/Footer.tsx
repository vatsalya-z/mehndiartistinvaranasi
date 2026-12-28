import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MobileFooterAccordion } from "@/components/layout/MobileFooterAccordion";
import {
  LotusDivider,
  LotusLogoMark,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import {
  footerPopularServices,
  footerQuickLinks,
  footerServiceAreas,
  resolveNavHref,
  type NavItem,
} from "@/config/navigation";
import { businessContact, siteConfig } from "@/config/site";

function FooterColumn({
  heading,
  items,
}: {
  heading: string;
  items: NavItem[];
}) {
  return (
    <div>
      <h2 className="font-serif text-lg font-semibold tracking-wide text-gold-300">
        {heading}
      </h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={`${heading}-${item.label}`}>
            <Link
              href={resolveNavHref(item)}
              className="text-ivory-100/80 transition-colors hover:text-gold-300"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  const phoneText =
    businessContact.phone.verified && businessContact.phone.value
      ? businessContact.phone.value
      : "Pending verified number";
  const whatsappText =
    businessContact.whatsapp.verified && businessContact.whatsapp.value
      ? businessContact.whatsapp.value
      : "WhatsApp pending";
  const emailText =
    businessContact.email.verified && businessContact.email.value
      ? businessContact.email.value
      : "Email pending";

  return (
    <footer className="bg-maroon-radial relative border-t-2 border-gold-400/50 text-ivory-100">
      <Container className="py-12 md:py-16 lg:py-18">
        {/* Desktop 5-column layout (100% preserved) */}
        <div className="hidden gap-10 lg:grid lg:grid-cols-12">
          {/* Brand introduction */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <LotusLogoMark className="h-11 w-11" />
              <span className="font-serif text-2xl font-semibold leading-tight text-ivory-50">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-100/80">
              Bridal, wedding, festive, and custom mehndi artistry crafted with
              care for celebrations across Varanasi, Uttar Pradesh.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-gold-300/90">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.region.city}, {siteConfig.region.state}
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn heading="Quick Links" items={footerQuickLinks} />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn
              heading="Popular Services"
              items={footerPopularServices}
            />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn heading="Service Areas" items={footerServiceAreas} />
          </div>

          {/* Verified Contact Details Only */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold tracking-wide text-gold-300">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory-100/80">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>{phoneText}</span>
              </li>
              <li className="flex items-start gap-2">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                <span>{whatsappText}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>{emailText}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile/Tablet brand header + expandable footer groups (< lg) */}
        <div className="lg:hidden">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <LotusLogoMark className="h-10 w-10" />
            <span className="font-serif text-xl font-semibold leading-tight text-ivory-50">
              {siteConfig.brandName}
            </span>
          </Link>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-ivory-100/80">
            Bridal, wedding, festive, and custom mehndi artistry crafted with
            care for celebrations across Varanasi, Uttar Pradesh.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-300/90">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.region.city}, {siteConfig.region.state}
          </p>

          <MobileFooterAccordion
            quickLinks={footerQuickLinks}
            popularServices={footerPopularServices}
            serviceAreas={footerServiceAreas}
            contact={{ phoneText, whatsappText, emailText }}
          />
        </div>

        <LotusDivider className="mx-auto my-8 hidden h-5 w-full max-w-md text-gold-400/65 lg:my-10 lg:block" />

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-ivory-200/75 sm:flex-row sm:text-left lg:mt-0">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-medium tracking-wide text-gold-300/90">
            Designed &amp; Developed by Zoom Digital
          </p>
        </div>
      </Container>
    </footer>
  );
}
