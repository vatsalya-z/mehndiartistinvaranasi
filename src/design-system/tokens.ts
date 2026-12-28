/**
 * Centralized design tokens for MehndiArtistInVaranasi.co.in
 * Phase 2 — Approved Visual Reference Palette & Luxury Indian Bridal Tokens
 */

export const colors = {
  maroon: {
    950: "#29060E",
    900: "#3F0B17", // Deep Maroon (approved token)
    800: "#651421", // Primary Maroon (approved token)
    700: "#7A1B2B",
    600: "#912639",
    100: "#F6E7E9",
  },
  gold: {
    700: "#8E6624", // WCAG AA text-safe antique gold on warm ivory
    600: "#AD8239",
    500: "#C49A55", // Champagne Gold (approved token)
    400: "#D8B574",
    300: "#E5C78E", // Light Gold (approved token)
    100: "#F9F0DD",
  },
  ivory: {
    50: "#FFF7EB", // Warm Ivory (approved token)
    100: "#F7EBDD", // Cream Background (approved token)
    200: "#EEDCC7",
    300: "#DFC8AC",
  },
  ink: {
    900: "#33231E", // Body Text (approved token)
    700: "#58443C",
    500: "#806C60", // Muted Text (approved token)
  },
  whatsapp: "#25D366",
  white: "#FFFFFF",
} as const;

export const typography = {
  fontFamilies: {
    serif: "var(--font-cormorant-garamond), Georgia, Cambria, serif",
    sans: "var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif",
  },
  scale: {
    display: "clamp(2.35rem, 5vw, 4.35rem)",
    h1: "clamp(2.2rem, 4.6vw, 4.1rem)",
    h2: "clamp(1.75rem, 3.2vw, 2.75rem)",
    h3: "clamp(1.25rem, 2vw, 1.65rem)",
    h4: "clamp(1.0625rem, 1.4vw, 1.25rem)",
    bodyLg: "clamp(1.0625rem, 1.15vw, 1.15rem)",
    body: "1rem",
    bodySm: "0.875rem",
    eyebrow: "0.75rem",
  },
  lineHeights: {
    tight: 1.06,
    snug: 1.18,
    normal: 1.55,
    relaxed: 1.7,
  },
  letterSpacing: {
    tight: "-0.02em",
    normal: "0em",
    wide: "0.08em",
    eyebrow: "0.18em",
  },
} as const;

/**
 * Responsive breakpoints (in px)
 * Mobile: < 768 | Tablet: 768–1023 | Desktop: >= 1024
 */
export const breakpoints = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const spacing = {
  containerMax: "80rem",
  sectionSm: "clamp(2.5rem, 5vw, 4rem)",
  sectionMd: "clamp(3.25rem, 6.5vw, 5.25rem)",
  sectionLg: "clamp(4rem, 8vw, 6.5rem)",
  gutterMobile: "1rem",
  gutterTablet: "1.75rem",
  gutterDesktop: "2.5rem",
} as const;

export const radii = {
  none: "0px",
  sm: "0.375rem",
  md: "0.625rem",
  lg: "1rem",
  card: "1.125rem",
  pill: "9999px",
} as const;

export const shadows = {
  ivoryCard: "0 12px 32px -14px rgba(63, 11, 23, 0.22)",
  ivoryCardHover: "0 20px 44px -14px rgba(63, 11, 23, 0.34)",
  maroonPanel: "0 18px 46px -16px rgba(41, 6, 14, 0.55)",
  goldGlow: "0 0 28px -6px rgba(196, 154, 85, 0.42)",
} as const;

export const zIndex = {
  base: 0,
  ornament: 5,
  content: 10,
  overlap: 20,
  stickyHeader: 40,
  fab: 45,
  drawerBackdrop: 50,
  drawer: 60,
  modal: 75,
  lightbox: 85,
  skipLink: 100,
} as const;

export const motion = {
  durations: {
    fast: 0.22,
    base: 0.45,
    slow: 0.72,
    cinematic: 1.0,
  },
  easings: {
    luxury: [0.22, 1, 0.36, 1] as const,
    gentle: [0.25, 0.46, 0.45, 0.94] as const,
    exit: [0.4, 0, 1, 1] as const,
  },
  stagger: {
    tight: 0.06,
    base: 0.09,
    relaxed: 0.13,
  },
} as const;

export const tokens = {
  colors,
  typography,
  breakpoints,
  spacing,
  radii,
  shadows,
  zIndex,
  motion,
} as const;

export type ViewportTier = "mobile" | "tablet" | "desktop";
export type ColorPalette = typeof colors;
export type Breakpoints = typeof breakpoints;
