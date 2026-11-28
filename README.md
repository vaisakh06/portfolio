# Vaisakh TG — Portfolio

A premium, accessible editorial portfolio for **Vaisakh TG, software developer**. No live URL is claimed; deploy later on Cloudflare Pages (see below).

## Overview
Cream-editorial, rounded-frame React + TypeScript SPA. Homepage scroll story (7 scenes, sticky project chapters, scroll progress, scene colour transitions), Work index + case studies, About, Contact (Web3Forms), 404. Real WebP + original fallbacks. Sakuga VFX animations. No invented content.

## Main features
- **Homepage scroll-story** `/`; 3 pinned-sticky + full-bleed projects; `ScrollProgress`; per-scene backgrounds; hero portrait (no crop); reduced-motion.
- **Work `/work`** + **`/work/:slug`** (`initial-d`,`travelease`,`ads-venture`) reusable `ProjectDetailPage`; AI-image disclosures; next/back; invalid→404.
- **About `/about`**; `src/content/skills.ts`; Sakuga `sakuga-button` Get in touch.
- **Contact `/contact`**; accessible form; **Web3Forms** (`src/lib/contact.ts`, `VITE_WEB3FORMS_ACCESS_KEY`); **`sakuga-button` submit + `sakuga-toast`**; honeypot; native fallback.
- **Initial Sakuga loader** (`sakuga-progress`, genuine readiness, `sakuga:done`, 3s fail-open, reduced-motion, StrictMode, replays every full load).
- **Global route transitions**; `Suspense` lazy; route focus; reduced-motion; `scrollRestoration`.
- **SEO/branding** `PageMeta`, canonical/OG/Twitter, JSON-LD `Person`+`WebSite`, `sitemap`, `robots`, favicons, `og-image.png`, `VITE_SITE_URL`, postbuild injection.
- **Performance** WebP + originals + `<picture>`, intrinsic dims, lazy, font preload, route splitting; **CLS ≤0.1** (measured).
- **Accessibility** WCAG 2.2 AA-oriented; keyboard, visible focus, `aria`, `inert`, skip-link, reduced-motion, no-unwanted-outline; `prefers-reduced-motion`. *(Not claiming full compliance.)*

## Technology stack
React 19 · TypeScript · Vite 8 · React Router 7 · Tailwind CSS v4. **No CSS-in-JS; no extra UI lib.** Sakuga VFX (vendored, unmodified). Web3Forms (hosted; no custom backend). No analytics.

## Architecture
`src/pages` routes; `src/components/{layout,story,work,seo,ui}`; `src/content` (`projects`,`skills`); `src/lib` (`projects`,`contact`,`site`); `src/hooks`; `src/types`. `App.tsx` + `RootLayout` + `<RouteTransition>` + `<InitialLoader>`. `PageMeta`. `scripts/postbuild.mjs`. `public/` (incl. `vendor/sakuga`, `images`, `_headers`, `_redirects`). See `docs/architecture.md`, `docs/design.md`, `docs/requirements.md`.

## Local development
Requires **Node.js 22 LTS** (`.nvmrc`; `engines >=22`; repo tested on Node 24). 
```sh
npm ci
cp .env.example .env.local   # fill placeholders; .env.local is gitignored
npm run dev
```
**No credentials needed for visual/dev;** Contact sends only when configured + mocked in tests.

## Environment variables (placeholders only; no real keys)
Create `.env.local` (gitignored; **never commit**; not printed):
```
VITE_SITE_URL=                 # production origin, no trailing slash; omitted→safe
VITE_WEB3FORMS_ACCESS_KEY=     # Web3Forms key; public in compiled frontend
```
`.env.example` has empty placeholders. **Vite exposes `VITE_*` in built JS → publicly visible, not a hard secret.**

## Production build
```sh
npm run typecheck
npm run build            # tsc && vite build && node scripts/postbuild.mjs
npm run preview
```
Output `dist/`. Postbuild injects absolute canonical/OG/Twitter + structured data + `sitemap.xml` + `robots.txt` when `VITE_SITE_URL` valid; else omitted; never localhost/placeholder. `npm ci` + lockfile compatible.

## Deployment — Cloudflare Pages (not deployed; no domain invented)
- **Framework preset:** React / Vite. **Build command:** `npm run build`. **Output:** `dist`. **Production branch:** `main` (actual status pending). 
- **Node:** `NODE_VERSION=22` (`.nvmrc`; Cloudflare Pages supported). 
- **Env:** `VITE_SITE_URL=<production origin>`, `VITE_WEB3FORMS_ACCESS_KEY=<key>`. 
- **SPA routing:** `public/_redirects` `/* /index.html 200`; **no `public/404.html`**; React renders 404 + `noindex`. **SPA soft-404 limitation** (server 200 + client noindex; not unique per-route previews). **Static homepage metadata + `PageMeta` JS; non-JS crawlers see homepage only; lightweight prerendering = future option.** 
- **`public/_headers`:** `X-Content-Type-Options`,`X-Frame-Options`,`Referrer-Policy`,`Permissions-Policy` + caching; **no untested restrictive CSP** (would need testing vs Google Fonts, Web3Forms, Sakuga inline+canvas, JSON-LD, routing). 
- Then run `VITE_SITE_URL=<origin> npm run build`. **No paid services.**

## Accessibility & reduced motion
Keyboard, focus order, visible `:focus-visible`, `aria`, `inert`, skip-link, `noindex` 404, contrast; `prefers-reduced-motion` disables loader animation, route transitions, pinning, scene fades, Sakuga `calm`, progress smoothing; progress stays. **Not claiming complete WCAG**; manual screen-reader/zoom recommended.

## Sakuga VFX attribution
Official **Sakuga VFX** unmodified vendor `public/vendor/sakuga/{button,progress,toast}.js` + `.agents/skills/sakuga-vfx`. (Per vendor/skill terms.) Used on About CTA + Contact + initial loader. No vendor edits.

## Web3Forms attribution
Contact delivery via **[Web3Forms](https://web3forms.com)** hosted API (`api.web3forms.com`); requires `VITE_WEB3FORMS_ACCESS_KEY`; no custom backend. No paid services; **key never exposed in source/README**.

## AI-generated project visuals
All project showcase imagery (`public/images/projects/...`, WebP + originals) is **AI-generated concept art, NOT actual application screenshots**; disclosures shown (e.g. `ImageDisclosure`, captions). Portrait/original assets retained. No invented metrics/qualifications.

## Known limitations
- SPA soft-404 + non-JS crawler per-route uniqueness (see above); prerendering future. 
- No complete WCAG claim; manual SR/zoom not verified here; CLS measured (≤0.1) but no field CWV/Lighthouse. 
- Sakuga canvas effect colours partly vendor-hardcoded; reduced-motion reduces. WebP quality not pixel-reviewed. 
- Contact real delivery needs `VITE_WEB3FORMS_ACCESS_KEY` + Cloudflare env; no real email in tests. 
- `VITE_*` public. **No license assigned** (ask before adding). **No live URL.**

## Repository hygiene
`.gitignore` `.env*` + `!.env.example`, `node_modules`, `dist`, logs; `.env.local` not tracked; no secrets. **No commits/pushes performed in this phase.**
