/**
 * Responsive WebP srcset builder (Phase 5D.1). ONLY lists variants that
 * actually exist (never references nonexistent files); base WebP + width;
 * original PNG retained as <img> fallback. URL-encodes spaces (%20).
 * Nothing invented; no extra assets.
 */
const WIDTHS = [480, 640, 768, 1024, 1440];

// Known generated variants per image (built earlier; retained on disk).
// base (no suffix) WebP also exists; original PNG always retained.
export const ORIGINAL_WIDTH: Record<string, number> = {
  "/images/profile/hero-portrait.png": 1199,
  "/images/projects/initial-d/INITIAL-D Dark Racing Dashboard Montage-2.png": 934,
  "/images/projects/initial-d/Initial-D Racing Booking Website Collage-3.png": 934,
  "/images/projects/travelease/TravelEase App UI Showcase-2.png": 1536,
  "/images/projects/ads-venture/ads-venture-showcase.png": 1536,
};

const enc = (p: string) => p.replace(/ /g, "%20");

function baseWebp(pngPath: string): string {
  return pngPath.replace(/\.png$/i, ".webp");
}

/** Responsive WebP srcset (existing variants only + base), `w` descriptors. */
export function webpSrcSet(pngPath: string): string {
  const base = baseWebp(pngPath);
  const stem = pngPath.replace(/\.png$/i, "");
  const origW = ORIGINAL_WIDTH[pngPath];
  const parts: string[] = [];

  if (origW != null) {
    for (const w of WIDTHS) {
      if (w >= origW) continue; // never upscale / never reference missing
      // variant exists for known generated widths
      if (VARIANTS[pngPath]?.includes(w)) parts.push(`${enc(`${stem}-${w}.webp`)} ${w}w`);
    }
  }

  if (origW != null) parts.push(`${enc(base)} ${origW}w`); // base webp at original width
  else parts.push(enc(base));
  return parts.join(", ");
}

// exact variants that exist on disk (never invented)
const VARIANTS: Record<string, number[]> = {
  "/images/profile/hero-portrait.png": [480, 640, 768, 1024],
  "/images/projects/initial-d/INITIAL-D Dark Racing Dashboard Montage-2.png": [480, 640, 768],
  "/images/projects/initial-d/Initial-D Racing Booking Website Collage-3.png": [480, 640, 768],
  "/images/projects/travelease/TravelEase App UI Showcase-2.png": [480, 640, 768, 1024, 1440],
  "/images/projects/ads-venture/ads-venture-showcase.png": [480, 640, 768, 1024, 1440],
};

