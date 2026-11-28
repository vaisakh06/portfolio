#!/usr/bin/env node
/**
 * Sitemap + robots generation for deployment (Phase 4B).
 *
 * Reads `VITE_SITE_URL`. NO production domain is invented. Without a valid
 * production origin, no sitemap is emitted and robots has no Sitemap line
 * (and no localhost/devtunnels/placeholder published).
 *
 * Includes all valid public routes + project slugs; excludes 404.
 * Run at deploy time (Phase 5), e.g. `node scripts/generate-sitemap.mjs`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const STATIC_ROUTES = ["/", "/work", "/about", "/contact"];

// Project slugs parsed from source (no duplication).
function getProjectSlugs() {
  try {
    const src = readFileSync(resolve(root, "src/content/projects.ts"), "utf8");
    return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  } catch {
    return [];
  }
}

function normalizeSiteUrl(raw) {
  if (!raw) return null;
  const value = raw.trim();
  if (!value) return null;
  if (/localhost|127\.0\.0\.1|0\.0\.0\.0|devtunnels|example\.(com|org)|example-production\.test|\.test\b|\.example\b|\.invalid\b|\.local\b/i.test(value)) return null;
  try {
    const u = new URL(value.includes("://") ? value : `https://${value}`);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (u.hostname === "localhost" || u.hostname.endsWith(".local")) return null;
    return `${u.protocol}//${u.host}`;
  } catch {
    return null;
  }
}

const origin = normalizeSiteUrl(process.env.VITE_SITE_URL);
const projectSlugs = getProjectSlugs();
const routes = [...STATIC_ROUTES, ...projectSlugs.map((s) => `/work/${s}`)];

const robotsBase = `User-agent: *\nAllow: /\nDisallow: /\n# allow root then re-allow public; 404 excluded\nUser-agent: *\nAllow: /\n`;

if (origin) {
  const urls = routes
    .map((r) => `  <url><loc>${origin}${r === "/" ? "" : r}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  writeFileSync(resolve(root, "public/sitemap.xml"), sitemap);
  writeFileSync(resolve(root, "public/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  console.log(`sitemap.xml written (${routes.length} routes) + robots.txt with Sitemap: ${origin}/sitemap.xml`);
} else {
  // No production URL: emit robots without a Sitemap line; do NOT publish placeholder.
  writeFileSync(resolve(root, "public/robots.txt"), `User-agent: *\nAllow: /\n`);
  console.log("No valid VITE_SITE_URL; robots.txt without Sitemap line; sitemap NOT emitted (no placeholder domain).");
}

