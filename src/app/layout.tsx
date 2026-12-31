import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { GA4Script, GTMNoScript } from "@/components/analytics/GA4Script";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileStickyBottomBar } from "@/components/layout/MobileStickyBottomBar";
import { PageTransition } from "@/components/motion/PageTransition";
import { ConsultationProvider } from "@/components/providers/ConsultationProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingWhatsAppButton } from "@/components/ui/FloatingWhatsAppButton";
import { SkipLink } from "@/components/ui/SkipLink";
import { siteConfig } from "@/config/site";
import {
  buildLocalBusinessJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const gscVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "PSQwqmGKWFiW4mbz8RgR0F8eGrn976lLuhx51dPUWTg";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Mehndi Artist in Varanasi | Beautiful Mehndi, Timeless Traditions",
    description:
      "Explore bridal, wedding, engagement, festive, Arabic, Rajasthani, Gujarati, Marwadi, sparkle, and Karwa Chauth mehndi artistry in Varanasi, Uttar Pradesh.",
    path: "/",
    ogImage: "/images/hero/hero-bridal-varanasi-royal.jpg",
  }),
  verification: { google: gscVerification },
};

export const viewport: Viewport = {
  themeColor: "#3F0B17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-ivory-50 font-sans text-ink-900 antialiased">
        <GTMNoScript />
        <SkipLink />
        <MotionProvider>
          <ConsultationProvider>
            <SmoothScrollProvider>
              <div className="flex min-h-screen flex-col">
                <Header />
                <main id="main-content" className="flex-1">
                  <PageTransition>{children}</PageTransition>
                </main>
                <Footer />
              </div>
              <FloatingWhatsAppButton />
              <MobileStickyBottomBar />
            </SmoothScrollProvider>
          </ConsultationProvider>
        </MotionProvider>
        <JsonLd data={buildWebSiteJsonLd()} />
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <GA4Script />
      </body>
    </html>
  );
}
