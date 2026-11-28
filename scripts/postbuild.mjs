#!/usr/bin/env node
/**
 * Production postbuild (Phase 4E). Runs AFTER `vite build`, BEFORE deploy.
 * Writes into `dist/`. Build order: typecheck -> vite build -> postbuild.
 *
 * With a valid `VITE_SITE_URL`, injects absolute canonical + Open Graph +
 * Twitter image URLs + structured-data URLs into static `dist/index.html`,
 * emits `dist/sitemap.xml` (all public routes + slugs; excludes 404) +
 * `dist/robots.txt` (Sitemap directive). Without it, omits domain-dependent
 * metadata safely; never invents a domain; never publishes localhost/devtunnels
 * /placeholder. NOT SSR; client `PageMeta` mirrors this for JS crawlers.
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

const STATIC_ROUTES = ["/", "/work", "/about", "/contact"];
const OG_IMAGE_PATH = "/images/social/og-image.png";
const OG_ALT = "Vaisakh TG — Building ideas into digital experiences";

function normalizeSiteUrl(raw) {
  if (!raw) return null;
  const v = raw.trim();
  if (!v) return null;
  if (/localhost|127\.0\.0\.1|0\.0\.0\.0|devtunnels|example\.(com|org)|\.test\b|\.example\b|\.invalid\b|\.local\b/i.test(v)) return null;
  try {
    const u = new URL(v.includes("://") ? v : `https://${v}`);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (u.hostname === "localhost" || u.hostname.endsWith(".local")) return null;
    return `${u.protocol}//${u.host}`;
  } catch { return null; }
}

function projectSlugs() {
  try {
    const src = readFileSync(resolve(root, "src/content/projects.ts"), "utf8");
    return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  } catch { return []; }
}

const origin = normalizeSiteUrl(process.env.VITE_SITE_URL);
const htmlPath = resolve(dist, "index.html");

if (existsSync(htmlPath)) {
  let html = readFileSync(htmlPath, "utf8");
  if (origin) {
    const ogImage = `${origin}${OG_IMAGE_PATH}`;
    const canonical = `${origin}/`;
    const inject = [
      `<link rel="canonical" href="${canonical}" />`,
      `<meta property="og:url" content="${canonical}" />`,
    ].join("\n    ");
    // absolute OG/Twitter image URLs
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${ogImage}$2`);
    html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${ogImage}$2`);
    // structured data URLs
    html = html.replace(/"name": "Vaisakh TG",(\s*"jobTitle")/, `"name": "Vaisakh TG", "url": "${origin}",$1`);
    html = html.replace(/"@id": "#website",\s*"name": "Vaisakh TG"/, `"@id": "${origin}#website",\n            "name": "Vaisakh TG",\n            "url": "${origin}"`);
    // insert canonical + og:url before </head>
    html = html.replace("</head>", `    ${inject}\n  </head>`);
    // ensure og:image:alt present
    if (!html.includes('property="og:image:alt"')) html = html.replace("</head>", `    <meta property="og:image:alt" content="${OG_ALT}" />\n  </head>`);
    writeFileSync(htmlPath, html);
  }
}

// sitemap + robots
const slugs = projectSlugs();
const routes = [...STATIC_ROUTES, ...slugs.map((s) => `/work/${s}`)];
if (origin) {
  const urls = routes.map((r) => `  <url><loc>${origin}${r === "/" ? "" : r}</loc></url>`).join("\n");
  writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
} else {
  writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n`);
}

// carry static `_headers` + `_redirects` (Cloudflare Pages) into dist
for (const f of ["_headers", "_redirects"]) {
  const src = resolve(root, "public", f);
  if (existsSync(src)) copyFileSync(src, resolve(dist, f));
}

console.log(origin ? `postbuild: injected absolute SEO + sitemap (${routes.length} routes) for ${origin}` : "postbuild: no valid VITE_SITE_URL; domain-dependent metadata omitted");
