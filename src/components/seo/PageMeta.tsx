import { useEffect } from "react";
import { absoluteUrl, getSiteUrl, ogImagePath, siteName } from "../../lib/site";

interface PageMetaProps {
  title: string;
  description: string;
  /** Canonical path, e.g. "/work". Used for og:url/canonical when site URL set. */
  path?: string;
  /** `noindex` for the 404 page. */
  noindex?: boolean;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string | null) {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) existing.href = href;
  else {
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = href;
    document.head.appendChild(link);
  }
}

/**
 * Per-route metadata (Phase 4B). Native DOM, no SEO dependency.
 * Keeps OG/Twitter consistent with title/description; absolute canonical +
 * image URLs only when `VITE_SITE_URL` is a valid production origin.
 * NOTE (documented limitation): client-side updates require JS; not every
 * crawler executes it — see SPA soft-404 + prerendering note in docs.
 */
export function PageMeta({ title, description, path, noindex }: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    const origin = getSiteUrl();
    const canonical = path && origin ? absoluteUrl(path, origin) : null;
    upsertCanonical(canonical);

    // Open Graph
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", siteName);
    if (canonical) upsertMeta("property", "og:url", canonical);
    else document.querySelector('meta[property="og:url"]')?.remove();

    const ogImage = absoluteUrl(ogImagePath, origin);
    if (ogImage) {
      upsertMeta("property", "og:image", ogImage);
      upsertMeta("property", "og:image:width", "1200");
      upsertMeta("property", "og:image:height", "630");
      upsertMeta("property", "og:image:alt", "Vaisakh TG — Building ideas into digital experiences");
      upsertMeta("name", "twitter:image", ogImage);
      upsertMeta("name", "twitter:image:alt", "Vaisakh TG — Building ideas into digital experiences");
    }

    // Twitter
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
  }, [title, description, path, noindex]);

  return null;
}
