# Image Asset Registry & Replacement Guide (Phase 4)

## Gallery Assets (`public/images/gallery/`)
All 12 distinct WebP photographs powering `/gallery` and the homepage featured strip live under `public/images/gallery/<category>/` and are registered centrally in [`src/data/gallery.ts`](../src/data/gallery.ts).

Full licenses and Wikimedia Commons / Unsplash source attributions are documented in [`public/images/gallery/CREDITS.md`](../public/images/gallery/CREDITS.md).

## How to Replace With Studio-Owned Portfolio Work
1. Export verified original high-resolution `.webp` photographs under `public/images/gallery/<category>/`.
2. Update the matching record in `src/data/gallery.ts`:
   - `image`, `width`, `height`, `alt`, `caption`
   - `sourceType: "studio-portfolio"`
   - `portfolioVerified: true`
   - `attribution: "Verified Studio Portfolio"`
3. Once verified studio photos exist, the `"Verified Studio Only"` toggle in `/gallery` will automatically display them without code changes.
