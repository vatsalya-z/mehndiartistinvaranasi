"use client";

import dynamic from "next/dynamic";
import { useCanRender3D } from "@/lib/motion/hooks";

const Services3DCanvas = dynamic(() => import("./Services3DCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Progressive-enhancement backdrop for the Services 3D hero.
 * - Mobile, tablet, and reduced-motion devices render a crisp sunlit SVG
 *   orbital filigree halo and NEVER download Three.js / R3F.
 * - Capable fine-pointer desktop sessions mount the interactive 3D WebGL scene.
 */
export function Services3DBackdrop() {
  const canRender3D = useCanRender3D();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle diagonal architectural sunlight beams */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(118deg, transparent 8%, rgba(255, 250, 238, 0.56) 14%, transparent 21%), linear-gradient(118deg, transparent 34%, rgba(255, 248, 232, 0.48) 44%, transparent 56%), linear-gradient(118deg, transparent 66%, rgba(229, 199, 142, 0.22) 76%, transparent 88%)",
        }}
      />

      {/* Fine top and bottom champagne-gold horizon rules */}
      <div className="absolute left-6 right-6 top-5 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:left-10 lg:right-10" />
      <div className="absolute bottom-5 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-500/35 to-transparent lg:left-10 lg:right-10" />

      {/* Lightweight sunlit SVG orbital astrolabe (instant SSR + mobile fallback) */}
      <svg
        viewBox="0 0 900 900"
        fill="none"
        className="absolute -right-24 -top-16 h-[560px] w-[560px] opacity-80 sm:h-[700px] sm:w-[700px] lg:-right-10 lg:-top-10 lg:h-[880px] lg:w-[880px]"
      >
        <defs>
          <radialGradient id="services-halo-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6DFB0" stopOpacity="0.46" />
            <stop offset="60%" stopColor="#E5C78E" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#E5C78E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="services-ring-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E2B0" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#C49A55" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#8E6624" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="services-ring-soft" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2D0" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#C49A55" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#651421" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <circle cx="485" cy="450" r="345" fill="url(#services-halo-glow)" />
        <ellipse
          cx="485"
          cy="450"
          rx="365"
          ry="230"
          transform="rotate(-24 485 450)"
          stroke="url(#services-ring-gold)"
          strokeWidth="2.4"
        />
        <ellipse
          cx="485"
          cy="450"
          rx="315"
          ry="158"
          transform="rotate(32 485 450)"
          stroke="url(#services-ring-soft)"
          strokeWidth="1.9"
        />
        <ellipse
          cx="485"
          cy="450"
          rx="276"
          ry="276"
          stroke="url(#services-ring-gold)"
          strokeWidth="1.25"
          strokeDasharray="4 10"
          strokeOpacity="0.56"
        />
        <circle cx="220" cy="240" r="3.2" fill="#E5C78E" opacity="0.7" />
        <circle cx="755" cy="260" r="3.6" fill="#C49A55" opacity="0.58" />
        <circle cx="725" cy="675" r="3.2" fill="#E5C78E" opacity="0.65" />
      </svg>

      {canRender3D ? (
        <div className="absolute inset-0 opacity-90">
          <Services3DCanvas />
        </div>
      ) : null}
    </div>
  );
}
