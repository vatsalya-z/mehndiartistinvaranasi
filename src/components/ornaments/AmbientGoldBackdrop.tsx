"use client";

import dynamic from "next/dynamic";
import { MandalaMedallion } from "./HennaOrnament";
import { useCanRender3D } from "@/lib/motion/hooks";

const AmbientGoldCanvas = dynamic(() => import("./AmbientGoldCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Progressive-enhancement backdrop:
 * - Mobile, tablet, and reduced-motion users render crisp SVG/CSS mandala
 *   ornaments and NEVER download Three.js / R3F.
 * - Capable fine-pointer desktop sessions mount the subtle mouse-reactive 3D scene.
 */
export function AmbientGoldBackdrop() {
  const canRender3D = useCanRender3D();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Golden mandala halo peeking behind the bridal portrait */}
      <MandalaMedallion className="animate-mandala-slow absolute right-[12%] top-[-12%] h-[22rem] w-[22rem] text-gold-500/32 sm:right-[18%] sm:h-[28rem] sm:w-[28rem] lg:right-[22%] lg:top-[-14%] lg:h-[34rem] lg:w-[34rem]" />
      {/* Subtle left-side edge henna lace */}
      <MandalaMedallion className="animate-ornament-drift absolute -left-24 top-[28%] h-52 w-52 text-gold-600/22 sm:h-64 sm:w-64 lg:-left-20 lg:h-72 lg:w-72" />

      {canRender3D ? (
        <div className="absolute inset-0 opacity-85">
          <AmbientGoldCanvas />
        </div>
      ) : null}
    </div>
  );
}
