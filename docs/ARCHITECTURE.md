# Architecture & Engineering Strategy

## 1. Directory Structure

```text
src/
├── app/
│   ├── globals.css              # Tailwind v4 @theme inline + CSS tokens + reduced-motion
│   ├── layout.tsx               # App shell, Google Fonts, providers, JSON-LD
│   ├── manifest.ts              # Brand PWA manifest
│   ├── not-found.tsx            # Branded accessible 404 page
│   ├── page.tsx                 # Phase 1 foundation preview (no fake data)
│   ├── robots.ts                # Crawler policy referencing canonical sitemap
│   └── sitemap.ts               # Dynamic sitemap reading ONLY published routes
├── components/
│   ├── layout/                  # Container, Section, Navigation, Header, Footer
│   ├── motion/                  # Reveal, ParallaxLayer
│   ├── ornaments/               # HennaOrnament (SVG), AmbientGoldCanvas/Backdrop
│   ├── providers/               # MotionProvider, SmoothScrollProvider
│   ├── sections/                # HeroFoundation, GalleryGrid, CTABanner
│   ├── seo/                     # JsonLd safe serialization wrapper
│   └── ui/                      # SkipLink, Badge, Button, Card, OptimizedImage
├── config/
│   ├── locations.ts             # Planned Varanasi corridors + anti-doorway validator
│   ├── navigation.ts            # Primary & footer IA with published/planned states
│   ├── services.ts              # Planned service taxonomy blueprint
│   └── site.ts                  # Canonical domain + explicitly unverified contact slots
├── design-system/
│   └── tokens.ts                # Strongly-typed colors, typography, breakpoints, motion
└── lib/
    ├── cn.ts                    # clsx + tailwind-merge helper
    ├── media/image.ts           # IMAGE_SIZES presets, aspect ratios, blur placeholder
    ├── motion/                  # hooks.ts, presets.ts, gsap.ts
    └── seo/                     # routes.ts, metadata.ts, jsonld.ts
public/
└── images/placeholders/         # Original geometric henna SVG placeholder frames
tests/
├── seo.test.ts                  # Canonical, metadata, JSON-LD & anti-doorway tests
└── tokens.test.ts               # Token, breakpoint & image preset tests
```

## 2. Desktop-Only Progressive 3D Strategy
Three.js / React Three Fiber adds visual depth **without** penalizing mobile users:

1. `useCanRender3D()` (`src/lib/motion/hooks.ts`) returns `true` **only** when:
   - Running on client after mount
   - Viewport tier is `desktop` (`>= 1024px`)
   - Pointer is fine (`(pointer: fine)`)
   - `prefers-reduced-motion: reduce` is `false`
   - `navigator.hardwareConcurrency >= 4` (when reported)
   - WebGL context creation succeeds without software fallback caveats
2. `AmbientGoldBackdrop.tsx` dynamically imports `AmbientGoldCanvas.tsx` via `next/dynamic(..., { ssr: false })` only when `canRender3D === true`.
3. Mobile, tablet, and reduced-motion devices render crisp, zero-JS SVG/CSS mandala ornaments (`HennaOrnament.tsx`) and never fetch the Three.js bundle.
4. `AmbientGoldCanvas.tsx` uses lightweight procedural torus rings and deterministic point motes (`dpr={[1, 1.5]}`), zero external `.glb` files, and zero heavy textures.

## 3. Animation & Reduced-Motion Contract
- **Framer Motion** wraps the entire tree in `<MotionConfig reducedMotion="user">`.
- **GSAP ScrollTrigger** helpers (`runDesktopMotion`) gate animations behind `gsap.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)")` and revert cleanly on unmount.
- **Lenis** smooth scrolling activates only on fine-pointer sessions when reduced motion is off, keeping native touch scrolling untouched on mobile.
- **CSS Fallback:** `globals.css` includes `@media (prefers-reduced-motion: reduce)` resetting durations and transitions.

## 4. Image Optimization
- `next.config.ts` enables AVIF and WebP output formats with responsive `deviceSizes` aligned to breakpoints.
- `OptimizedImage.tsx` enforces aspect-ratio containers to prevent CLS, defaults to `loading="lazy"` (with `priority` opt-in for LCP assets), supplies inline ivory `BLUR_DATA_URL` for raster images, and sets `unoptimized` automatically for local `.svg` placeholder artwork.

## 5. Accessibility Foundation
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<footer>`)
- `<SkipLink />` visible on keyboard focus
- Consistent gold `:focus-visible` outlines
- Mobile drawer implements `role="dialog"`, `aria-modal="true"`, Escape-to-close, Tab focus trap, and focus restoration to the trigger button
- Gallery filter controls use `aria-pressed`; lightbox modal supports `Escape`, `ArrowLeft`, `ArrowRight`, and restores focus on close
- Decorative SVGs carry `aria-hidden="true"`
