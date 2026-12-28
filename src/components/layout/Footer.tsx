import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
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

  return (
    <footer className="bg-maroon-radial relative border-t-2 border-gold-400/50 text-ivory-100">
      <Container className="py-14 md:py-18">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-10 lg:grid-cols-12">
          {/* Brand introduction */}
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <LotusLogoMark className="h-10 w-14" />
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
                <span>
                  {businessContact.phone.verified && businessContact.phone.value
                    ? businessContact.phone.value
                    : "Pending verified number"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                <span>
                  {businessContact.whatsapp.verified && businessContact.whatsapp.value
                    ? businessContact.whatsapp.value
                    : "WhatsApp pending"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>
                  {businessContact.email.verified && businessContact.email.value
                    ? businessContact.email.value
                    : "Email pending"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <LotusDivider className="mx-auto my-10 h-5 w-full max-w-md text-gold-400/65" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-ivory-200/75 sm:flex-row sm:text-left">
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
