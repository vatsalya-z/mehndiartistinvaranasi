# Design System & Tokens (Phase 2)

Source of truth: `src/design-system/tokens.ts` and `src/app/globals.css`.

## Color Palette

| Role | Token | Hex |
| --- | --- | --- |
| Primary Maroon | `maroon-800` | `#651421` |
| Deep Maroon | `maroon-900` | `#3F0B17` |
| Velvet Maroon | `maroon-950` | `#29060E` |
| Champagne Gold | `gold-500` | `#C49A55` |
| Light Gold | `gold-300` | `#E5C78E` |
| Antique Gold (AA text on ivory) | `gold-700` | `#8E6624` |
| Warm Ivory | `ivory-50` | `#FFF7EB` |
| Cream Background | `ivory-100` | `#F7EBDD` |
| Body Text | `ink-900` | `#33231E` |
| Muted Text | `ink-500` | `#806C60` |
| WhatsApp Badge Accent | `whatsapp` | `#25D366` |

## Typography
- **Headings & Display:** `Cormorant Garamond` (`400`, `500`, `600`, `700`, `normal` & `italic`, `display: swap`) — pairing upright Primary Maroon with italic Champagne Gold on the hero headline (`Beautiful Mehndi.` / *`Timeless Traditions.`*).
- **Body & UI:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`, `display: swap`).

## Visual Motifs & Utilities
- `.gold-bevel-frame`: Metallic gold gradient frame border (`#F3DCA6` → `#C49A55` → `#8E6624`)
- `.maroon-pill-gradient`: Sculpted maroon pill gradient (`#741928` → `#58101C` → `#3F0B17`)
- `.hero-ivory-glow`: Luminous warm ivory/champagne hero backdrop
- `.mask-fade-left`, `.mask-fade-right`, `.mask-fade-horizon`: Soft edge feathers blending Varanasi ghats and bridal photography into warm ivory
- Hand-authored original SVGs in `HennaOrnament.tsx`: `LotusLogoMark`, `MiniLotusCrest`, `MandalaMedallion`, `CornerRibbonOrnament`, `DiyaLampOrnament`, `RosePetalSvg`, `WhatsAppIcon`

## Responsive Breakpoints
- Mobile: `< 768px` (compact header, split hero, 3-up horizontal snap service cards & gallery, 2×2 trust pill, stacked Varanasi section, fixed WhatsApp FAB)
- Tablet: `768px–1023px` (adaptive 3-column service cards, 4-up gallery strip)
- Desktop: `>= 1024px` (full dropdown nav, gold-beveled WhatsApp pill, 6-up hero-overlapping arched service cards, 6-up gallery with `<` `>` arrows, 4-column horizontal trust pill, side-by-side feathered Varanasi panorama)
