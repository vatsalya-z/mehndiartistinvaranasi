"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  FileText,
  Home,
  ImageIcon,
  MapPin,
  PhoneCall,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  LotusDivider,
  MiniLotusCrest,
  RoyalHennaMandala,
  WhatsAppIcon,
} from "@/components/ornaments/HennaOrnament";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import {
  primaryNav,
  resolveNavHref,
  type NavItem,
} from "@/config/navigation";
import { trackEvent } from "@/lib/analytics/ga4";
import {
  buildContactWhatsAppMessage,
  buildWhatsAppClickToChatUrl,
} from "@/lib/booking/whatsapp";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/motion/hooks";

interface RoyalMobileDrawerProps {
  open: boolean;
  onClose: () => void;
  drawerRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

function isNavItemActive(item: NavItem, pathname: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(item.href);

  if (target === "/") {
    return current === "/";
  }
  return current === target || current.startsWith(`${target}/`);
}

function isSubItemActive(href: string, pathname: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  return current === target;
}

function getNavIcon(label: string, active: boolean): ReactNode {
  const colorClass = active ? "text-[#F7DB94]" : "text-[#E6B966]";
  switch (label) {
    case "Home":
      return <Home className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    case "About":
      return <User className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    case "Services":
      return <MiniLotusCrest className={cn("h-[17px] w-[22px] shrink-0", colorClass)} />;
    case "Gallery":
      return <ImageIcon className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    case "Areas We Serve":
      return <MapPin className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    case "Blog":
      return <FileText className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    case "Contact":
      return <PhoneCall className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
    default:
      return <Home className={cn("h-[19px] w-[19px] shrink-0", colorClass)} strokeWidth={1.85} aria-hidden="true" />;
  }
}

/**
 * Builds ONE continuous dynamic-height sculpted Mughal arch path in viewBox (0..390 × 0..height).
 * Top-left renders two crisp concave Mughal bracket scallops meeting at a sharp inner point
 * matching the Master Reference, dropping smoothly into vertical rail x = 58 and tapering
 * cleanly to x = 18 at the base — ZERO horizontal seams at any expanded submenu height.
 */
function buildArchEdgePath(height: number): string {
  const h = Math.max(600, Math.round(height));
  const midEnd = Math.max(120, h - 168);
  return `M 122 0 C 114 14 98 20 88 26 C 85 38 84 48 86 58 C 66 64 58 80 58 106 L 58 ${midEnd} C 58 ${h - 98} 46 ${h - 42} 18 ${h}`;
}

/**
 * Continuous ornate double-curved Mughal stepped-bracket border path (340×152 viewBox).
 * Rendered inside the ONE BookingCard parent (`relative overflow-hidden`) so the border
 * and its outer corner-cutout mask ALWAYS move 1:1 with card content — zero drift or clipPath bugs.
 */
const BOOKING_CARD_BORDER_PATH =
  "M 30 1.5 H 310 C 311.4 11 318 19 328.4 22 C 334.9 23.6 338.5 26.6 338.5 32.7 V 119.3 C 338.5 125.4 334.9 128.4 328.4 130 C 318 133 311.4 141 310 150.5 H 30 C 28.6 141 22 133 11.6 130 C 5.1 128.4 1.5 125.4 1.5 119.3 V 32.7 C 1.5 26.6 5.1 23.6 11.6 22 C 22 19 28.6 11 30 1.5 Z";

const BOOKING_CARD_CORNER_CUTOUT = `M -2 -2 H 342 V 154 H -2 Z ${BOOKING_CARD_BORDER_PATH}`;

export function RoyalMobileDrawer({
  open,
  onClose,
  drawerRef,
  closeButtonRef,
}: RoyalMobileDrawerProps) {
  const pathname = usePathname() ?? "/";
  const prefersReducedMotion = usePrefersReducedMotion();
  const { openConsultation } = useConsultation();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [canvasHeight, setCanvasHeight] = useState(844);

  useLayoutEffect(() => {
    if (!open || !canvasRef.current) return;
    const h = Math.max(600, Math.round(canvasRef.current.scrollHeight));
    setCanvasHeight(h);
  }, [open]);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const el = canvasRef.current;
    const updateHeight = () => {
      const next = Math.max(600, Math.round(el.scrollHeight));
      setCanvasHeight((prev) => (prev === next ? prev : next));
    };
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, expandedMenu]);

  const archEdgePath = buildArchEdgePath(canvasHeight);
  const archFillPath = `${archEdgePath} L 390 ${canvasHeight} L 390 0 Z`;

  const toggleSubmenu = (label: string) => {
    setExpandedMenu((prev) => (prev === label ? null : label));
  };

  const handleBookingClick = () => {
    const message = buildContactWhatsAppMessage();
    trackEvent("whatsapp_click", {
      service_category: "General Enquiry",
      source_location: "mobile_drawer",
    });

    const whatsappUrl = buildWhatsAppClickToChatUrl(message);
    onClose();

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    openConsultation("Book on WhatsApp", message);
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] lg:hidden">
          {/* Deep twilight backdrop overlay */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.28, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0208]/76 backdrop-blur-xs"
          />

          {/* Single continuous scrolling drawer panel */}
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile site navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.14 } }
                : {
                    x: "100%",
                    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : { type: "spring", stiffness: 360, damping: 36, mass: 0.9 }
            }
            className="fixed inset-y-0 right-0 z-[110] h-[100dvh] w-full max-w-[430px] overflow-y-auto overflow-x-hidden overscroll-contain bg-[#25020A] text-[#FFF7EB] shadow-[-20px_0_60px_rgba(18,2,6,0.75)]"
          >
            {/* Unified full-height royal canvas — decorative layers, header, menu & card ALL scroll together */}
            <div ref={canvasRef} className="relative min-h-full w-full overflow-x-hidden">
              {/* Left Varanasi golden-hour sunset temple & boat river strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[132px] overflow-hidden"
              >
                <Image
                  src="/images/navigation/royal-drawer-varanasi-strip.jpg"
                  alt=""
                  fill
                  sizes="140px"
                  priority
                  className="object-cover object-[66%_50%] saturate-[1.06]"
                />
                {/* Subtle warm dusk veil blending smoothly toward champagne-gold rim */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#24040C]/8 via-transparent to-[#2D040D]/42" />
              </div>

              {/* ONE seamless dynamic-height SVG: velvety burgundy panel + single clean matte champagne-gold Mughal rim */}
              <svg
                viewBox={`0 0 390 ${canvasHeight}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="royal-drawer-surface"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={canvasHeight}
                  >
                    <stop offset="0%" stopColor="#500A1B" />
                    <stop offset="34%" stopColor="#3E0614" />
                    <stop offset="72%" stopColor="#340510" />
                    <stop offset="100%" stopColor="#25020A" />
                  </linearGradient>
                  <radialGradient
                    id="royal-drawer-logo-glow"
                    gradientUnits="userSpaceOnUse"
                    cx="218"
                    cy="94"
                    r="165"
                  >
                    <stop offset="0%" stopColor="#8E2235" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#3E0614" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient
                    id="royal-gold-rim"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={canvasHeight}
                  >
                    <stop offset="0%" stopColor="#F2D289" />
                    <stop offset="22%" stopColor="#DFB05A" />
                    <stop offset="52%" stopColor="#E8C070" />
                    <stop offset="80%" stopColor="#C8943E" />
                    <stop offset="100%" stopColor="#E4B968" />
                  </linearGradient>
                </defs>

                {/* Subtle cast shadow left onto the Varanasi river strip */}
                <path
                  d={archEdgePath}
                  fill="none"
                  stroke="#160106"
                  strokeWidth="10"
                  strokeOpacity="0.48"
                  transform="translate(-2.5 0)"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Continuous deep burgundy surface & warm behind-logo glow */}
                <path d={archFillPath} fill="url(#royal-drawer-surface)" />
                <path d={archFillPath} fill="url(#royal-drawer-logo-glow)" />

                {/* Single clean matte champagne-gold Mughal rim */}
                <path
                  d={archEdgePath}
                  fill="none"
                  stroke="url(#royal-gold-rim)"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Attached Indian bridal mandalas (scroll cleanly with top & bottom of canvas) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {/* Compact top-right mandala tucked strictly behind/beside close button — zero overlap with logo */}
                <RoyalHennaMandala className="absolute -right-8 -top-14 h-40 w-40 text-[#C87D5C]/44" />
                {/* Bottom-center rising lotus mandala strictly beneath booking card */}
                <RoyalHennaMandala className="absolute -bottom-24 left-[56%] h-72 w-72 -translate-x-1/2 text-[#C87D5C]/42" />
              </div>

              {/* Delicate 1px circular gold close button matching Master Reference */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C99B58]/80 bg-[#3B0613]/72 text-[#FFF5E7] transition-colors duration-200 hover:border-[#F2D289] hover:bg-[#5E1123]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896] min-[390px]:right-5 min-[390px]:top-5"
              >
                <X className="h-[19px] w-[19px]" strokeWidth={1.65} aria-hidden="true" />
              </button>

              {/* Normal-flow content column (generous bottom space keeps bottom mandala below booking card) */}
              <div className="relative z-10 flex min-h-full flex-col pl-[70px] pr-5 pt-4 pb-[max(6.25rem,env(safe-area-inset-bottom))] min-[390px]:pl-[78px] min-[390px]:pr-6 min-[390px]:pt-5">
                {/* Centered Official Approved Brand Logo */}
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.1 : 0.32, ease: "easeOut" }}
                  className="flex flex-col items-center text-center"
                >
                  <Link
                    href="/"
                    onClick={onClose}
                    className="inline-flex flex-col items-center focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896]"
                  >
                    <BrandLogo
                      variant="dark"
                      priority
                      className="h-[92px] w-auto min-[390px]:h-[102px]"
                    />
                    <span className="sr-only">Mehndi Artist in Varanasi</span>
                  </Link>
                  <LotusDivider className="mx-auto mt-2 h-4 w-52 text-[#E2B460]/92 min-[390px]:w-56" />
                </motion.div>

                {/* Primary Navigation Menu */}
                <nav aria-label="Mobile navigation" className="mt-4">
                  <ul className="flex flex-col gap-0.5">
                    {primaryNav.map((item, idx) => {
                      const active = isNavItemActive(item, pathname);
                      const hasDropdown = Boolean(item.dropdown?.length);
                      const isExpanded = expandedMenu === item.label;
                      const submenuId = `mobile-submenu-${item.label
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`;

                      return (
                        <motion.li
                          key={item.label}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, x: 14 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.1 : 0.28,
                            delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.035,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <div
                            className={cn(
                              "flex min-h-[45px] items-center justify-between transition-all duration-200",
                              active
                                ? "my-0.5 min-h-[46px] rounded-full border border-[#E7BC6F]/90 bg-gradient-to-r from-[#7B1E2B]/92 via-[#5D1020]/88 to-[#430815]/84 px-4 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65),0_0_14px_rgba(230,188,112,0.16),inset_0_1px_1px_rgba(255,232,175,0.28)]"
                                : "border-b border-[#DFB565]/22 px-3.5 hover:bg-white/[0.04]"
                            )}
                          >
                            <Link
                              href={resolveNavHref(item)}
                              onClick={onClose}
                              aria-current={active ? "page" : undefined}
                              className="flex min-h-[45px] flex-1 items-center gap-3.5 py-2 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896]"
                            >
                              <span className="flex w-6 shrink-0 items-center justify-center">
                                {getNavIcon(item.label, active)}
                              </span>
                              <span
                                className={cn(
                                  "font-serif text-[18.5px] leading-snug tracking-[0.015em] transition-colors min-[390px]:text-[19.5px]",
                                  active
                                    ? "font-semibold text-white"
                                    : "font-medium text-[#FFF5E7]"
                                )}
                              >
                                {item.label}
                              </span>
                            </Link>

                            {hasDropdown ? (
                              <button
                                type="button"
                                onClick={() => toggleSubmenu(item.label)}
                                aria-expanded={isExpanded}
                                aria-controls={submenuId}
                                aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label} menu`}
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#F2D594] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896]"
                              >
                                <ChevronDown
                                  className={cn(
                                    "h-[18px] w-[18px] transition-transform duration-200",
                                    isExpanded && "rotate-180 text-[#F6DF9F]"
                                  )}
                                  strokeWidth={1.85}
                                  aria-hidden="true"
                                />
                              </button>
                            ) : null}
                          </div>

                          {/* Smooth Expandable Submenu */}
                          <AnimatePresence initial={false}>
                            {hasDropdown && isExpanded && item.dropdown ? (
                              <motion.div
                                id={submenuId}
                                key={`${item.label}-panel`}
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 0 }
                                    : { height: 0, opacity: 0 }
                                }
                                animate={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : { height: "auto", opacity: 1 }
                                }
                                exit={
                                  prefersReducedMotion
                                    ? { opacity: 0 }
                                    : { height: 0, opacity: 0 }
                                }
                                transition={{
                                  duration: prefersReducedMotion ? 0.12 : 0.26,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <ul className="my-1.5 ml-6 flex flex-col gap-0.5 border-l border-[#DFB565]/35 pl-3.5 pr-1">
                                  {item.dropdown.map((subItem) => {
                                    const subActive = isSubItemActive(
                                      subItem.href,
                                      pathname
                                    );
                                    return (
                                      <li key={subItem.href}>
                                        <Link
                                          href={subItem.href}
                                          onClick={onClose}
                                          aria-current={
                                            subActive ? "page" : undefined
                                          }
                                          className={cn(
                                            "flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13.5px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896]",
                                            subActive
                                              ? "bg-[#71162A]/75 font-semibold text-[#F6DF9F]"
                                              : "text-[#F7E8D0]/90 hover:bg-white/[0.06] hover:text-white"
                                          )}
                                        >
                                          <span>{subItem.label}</span>
                                          {subActive ? (
                                            <span
                                              aria-hidden="true"
                                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4D896]"
                                            />
                                          ) : null}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                {/*
                  ONE self-contained BookingCard parent in normal document flow.
                  NO external clipPath, NO drop-shadow filter, NO transform animation, NO fixed/sticky positioning.
                  CardBackground, CardContent, and DecorativeBorder ALL live inside this one container
                  and scroll together pixel-for-pixel.
                */}
                <motion.div
                  data-testid="drawer-booking-card"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.12 : 0.34,
                    delay: prefersReducedMotion ? 0 : 0.2,
                  }}
                  className="relative mt-6 shrink-0 overflow-hidden bg-[#420715] shadow-[0_12px_28px_-10px_rgba(10,1,4,0.75)]"
                >
                  {/* Layer 1: CardBackground */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <Image
                      src="/images/navigation/royal-drawer-booking-hands.jpg"
                      alt=""
                      fill
                      sizes="340px"
                      className="object-cover object-right"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#420715] via-[#420715]/80 via-[50%] to-transparent" />
                  </div>

                  {/* Layer 2: CardContent */}
                  <div className="relative z-10 max-w-[78%] px-4 py-4 min-[390px]:px-5 min-[390px]:py-4.5">
                    <div className="flex items-start gap-2.5">
                      <Calendar
                        className="mt-1 h-[19px] w-[19px] shrink-0 text-[#E8BD6E]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-serif text-[16px] font-medium leading-[1.2] text-[#FFF5E7] min-[390px]:text-[17px]">
                          Book Your
                        </p>
                        <p className="whitespace-nowrap font-serif text-[15.5px] font-semibold leading-[1.2] text-white min-[390px]:text-[16.5px]">
                          Mehndi Appointment
                        </p>
                      </div>
                    </div>

                    <LotusDivider className="my-2 h-2.5 w-28 text-[#DFB565]/80" />

                    <button
                      type="button"
                      data-testid="drawer-booking-cta"
                      onClick={handleBookingClick}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E5C78E] bg-gradient-to-b from-[#FFFDF7] via-[#FBF0D9] to-[#F1D8AC] px-3 py-1.5 text-[12px] font-semibold text-[#3B0613] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.65)] transition-colors duration-200 hover:from-white hover:to-[#F7E7C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D896] min-[390px]:gap-2 min-[390px]:px-3.5 min-[390px]:text-[12.5px]"
                    >
                      <span className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-whatsapp text-white shadow-xs">
                        <WhatsAppIcon className="h-3 w-3" />
                      </span>
                      <span className="whitespace-nowrap">Book on WhatsApp</span>
                      <ArrowRight
                        className="h-3 w-3 shrink-0 text-[#651421]"
                        strokeWidth={2.3}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Layer 3: DecorativeBorder attached directly inside the same parent */}
                  <svg
                    data-testid="drawer-booking-border"
                    viewBox="0 0 340 152"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                  >
                    <defs>
                      <linearGradient id="booking-corner-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#370511" />
                        <stop offset="100%" stopColor="#340510" />
                      </linearGradient>
                    </defs>
                    {/* Seamless Mughal stepped corner notches matching drawer velvet ground */}
                    <path
                      d={BOOKING_CARD_CORNER_CUTOUT}
                      fill="url(#booking-corner-bg)"
                      fillRule="evenodd"
                    />
                    {/* Continuous champagne-gold ornate Mughal bracket border */}
                    <path
                      d={BOOKING_CARD_BORDER_PATH}
                      fill="none"
                      stroke="#E5BC6E"
                      strokeWidth="1.85"
                      strokeOpacity="0.94"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
