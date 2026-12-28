"use client";

import { useSyncExternalStore } from "react";
import { breakpoints, type ViewportTier } from "@/design-system/tokens";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(pointer: fine)";

function getViewportTierFromWidth(width: number): ViewportTier {
  if (width < breakpoints.md) {
    return "mobile";
  }
  if (width < breakpoints.lg) {
    return "tablet";
  }
  return "desktop";
}

function subscribeReducedMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Subscribes to the user's `prefers-reduced-motion` OS/browser preference.
 * Defaults to `true` on initial server render so SSR stays static and safe.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => true
  );
}

function subscribeResize(callback: () => void): () => void {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getViewportTierSnapshot(): ViewportTier {
  return getViewportTierFromWidth(window.innerWidth);
}

/**
 * Returns the active responsive viewport tier aligned to `tokens.breakpoints`.
 */
export function useViewportTier(): ViewportTier {
  return useSyncExternalStore(
    subscribeResize,
    getViewportTierSnapshot,
    () => "mobile"
  );
}

let cachedWebGLCapability: boolean | null = null;

function detectHardwareWebGL(): boolean {
  if (cachedWebGLCapability !== null) {
    return cachedWebGLCapability;
  }

  try {
    const finePointer = window.matchMedia(FINE_POINTER_QUERY).matches;
    const cpuCores = navigator.hardwareConcurrency;
    const enoughCores = typeof cpuCores === "number" ? cpuCores >= 4 : true;
    if (!finePointer || !enoughCores) {
      cachedWebGLCapability = false;
      return false;
    }

    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    cachedWebGLCapability = Boolean(gl);
    return cachedWebGLCapability;
  } catch {
    cachedWebGLCapability = false;
    return false;
  }
}

function noopSubscribe(): () => void {
  return () => {};
}

/**
 * Gates optional Three.js/R3F rendering strictly to capable desktop devices
 * with a fine pointer and no reduced-motion preference. Mobile and tablet users
 * never download or initialize the WebGL chunk.
 */
export function useCanRender3D(): boolean {
  const prefersReducedMotion = usePrefersReducedMotion();
  const viewportTier = useViewportTier();
  const hardwareCapable = useSyncExternalStore(
    noopSubscribe,
    detectHardwareWebGL,
    () => false
  );

  return !prefersReducedMotion && viewportTier === "desktop" && hardwareCapable;
}
