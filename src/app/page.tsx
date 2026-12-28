import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { GalleryPreviewSection } from "@/components/sections/GalleryPreviewSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreviewSection } from "@/components/sections/ServicesPreviewSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { VaranasiLocationSection } from "@/components/sections/VaranasiLocationSection";

/**
 * Phase 2 Homepage — Exact visual order matching the approved reference:
 * 1. HeroSection (ivory glow, Varanasi ghats horizon, bridal portrait, CTAs)
 * 2. ServicesPreviewSection (6 arched-crest cards overlapping hero + expand to 10)
 * 3. GalleryPreviewSection (6-frame horizontal carousel + lightbox)
 * 4. TrustSection (maroon & gold pill bar — qualitative, zero fake numbers)
 * 5. VaranasiLocationSection (ghats panorama + Serving Varanasi + diya corner)
 * 6. TestimonialsSection (empty-state ready for verified real reviews)
 * 7. FinalCtaSection (Make Your Special Day More Beautiful + WhatsApp)
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreviewSection />
      <GalleryPreviewSection />
      <TrustSection />
      <VaranasiLocationSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
