"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ornaments/HennaOrnament";
import { resolveNavHref, type NavItem } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface FooterGroupData {
  id: string;
  heading: string;
  items?: NavItem[];
}

interface MobileFooterAccordionProps {
  quickLinks: NavItem[];
  popularServices: NavItem[];
  serviceAreas: NavItem[];
  contact: {
    phoneText: string;
    whatsappText: string;
    emailText: string;
  };
}

/**
 * Accessible collapsible footer groups shown exclusively on mobile/tablet (`< lg`),
 * preserving all verified links and pending contact placeholders.
 */
export function MobileFooterAccordion({
  quickLinks,
  popularServices,
  serviceAreas,
  contact,
}: MobileFooterAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const groups: FooterGroupData[] = [
    { id: "quick-links", heading: "Quick Links", items: quickLinks },
    { id: "popular-services", heading: "Popular Services", items: popularServices },
    { id: "service-areas", heading: "Service Areas", items: serviceAreas },
    { id: "contact", heading: "Contact" },
  ];

  return (
    <div className="mt-6 divide-y divide-gold-400/25 border-y border-gold-400/25 lg:hidden">
      {groups.map((group) => {
        const isOpen = openId === group.id;
        return (
          <div key={group.id}>
            <button
              type="button"
              id={`footer-acc-trigger-${group.id}`}
              aria-expanded={isOpen}
              aria-controls={`footer-acc-panel-${group.id}`}
              onClick={() => setOpenId((prev) => (prev === group.id ? null : group.id))}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 py-3 text-left font-serif text-[17px] font-semibold tracking-wide text-gold-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-300"
            >
              <span>{group.heading}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-gold-300 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`footer-acc-panel-${group.id}`}
                  role="region"
                  aria-labelledby={`footer-acc-trigger-${group.id}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {group.items ? (
                    <ul className="space-y-2 pb-4 text-sm">
                      {group.items.map((item) => (
                        <li key={`${group.id}-${item.label}`}>
                          <Link
                            href={resolveNavHref(item)}
                            className="inline-block py-0.5 text-ivory-100/85 transition-colors hover:text-gold-300"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="space-y-2.5 pb-4 text-sm text-ivory-100/85">
                      <li className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                        <span>{contact.phoneText}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
                        <span>{contact.whatsappText}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                        <span>{contact.emailText}</span>
                      </li>
                    </ul>
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
