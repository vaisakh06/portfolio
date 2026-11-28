/**
 * Central site URL configuration (Phase 4B).
 *
 * Build-time `VITE_SITE_URL`. When unset/invalid, NO production domain is
 * invented: canonical + social URLs are omitted (not localhost/placeholder);
 * absolute URLs are produced only when a valid production URL is configured.
 * `VITE_*` is compiled into the frontend (public); this is not a secret.
 */
const DEFAULT_OG_IMAGE_PATH = "/images/social/og-image.png";
const SITE_NAME = "Vaisakh TG";

function normalizeSiteUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const value = raw.trim();
  if (!value) return null;
  // Reject localhost / devtunnels / placeholder-ish hosts.
  if (/localhost|127\.0\.0\.1|0\.0\.0\.0|devtunnels|example\.(com|org)|\.test\b|\.example\b|\.invalid\b|\.local\b/i.test(value)) return null;
  try {
    const u = new URL(value.includes("://") ? value : `https://${value}`);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (u.hostname === "localhost" || u.hostname.endsWith(".local")) return null;
    return `${u.protocol}//${u.host}`; // origin only, no trailing slash
  } catch {
    return null;
  }
}

/** Configured production origin, or null (no invented domain). */
export function getSiteUrl(): string | null {
  return normalizeSiteUrl(import.meta.env.VITE_SITE_URL);
}

/** Absolute URL for `path`, or null when no production URL configured. */
export function absoluteUrl(path: string, base?: string | null): string | null {
  const origin = base === undefined ? getSiteUrl() : base;
  if (!origin) return null;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${p}`;
}

export const siteName = SITE_NAME;
export const ogImagePath = DEFAULT_OG_IMAGE_PATH;

