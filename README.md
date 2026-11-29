# Vaisakh — Developer Portfolio

**Building ideas into digital experiences.**

[![Live website](https://img.shields.io/badge/Live-vaisakh--portfolio.pages.dev-D4F25A?labelColor=1B1915)](https://vaisakh-portfolio.pages.dev/)
![React](https://img.shields.io/badge/React-19-61DAFB?labelColor=1B1915)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?labelColor=1B1915)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?labelColor=1B1915)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?labelColor=1B1915)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-D4F25A?labelColor=1B1915&color=D4F25A)

- **Live website:** https://vaisakh-portfolio.pages.dev/
- **Source:** https://github.com/vaisakh06/portfolio

[![Vaisakh TG developer portfolio — typography-focused editorial homepage](docs/screenshot.png)](https://vaisakh-portfolio.pages.dev/)


## Overview

A production-ready, accessibility-conscious, fully responsive personal portfolio for **Vaisakh TG, software developer**. Cream editorial, rounded-frame design; self-hosted type; scroll-driven scene storytelling; data-driven project case studies; Web3Forms contact; SEO; hosted on Cloudflare Pages. No invented content, metrics, qualifications, or licence.

## Key features

- **Typography-focused editorial design** (Big Shoulders Display / Bodoni Moda / Instrument Sans / JetBrains Mono; self-hosted, OFL).
- **Responsive layouts** (320→1920+; no horizontal overflow; `srcset`/`sizes` responsive WebP + original fallbacks + intrinsic dims + lazy + no redesign).
- **Scroll-driven scene transitions** (homepage scroll story; 7 scenes; scene colours; sticky/selective-pinned project chapters; scroll progress `HELLO/WORK/ABOUT/CONTACT`; reduced-motion).
- **Sakuga animations** (official unmodified vendor: `sakuga-button`, `sakuga-progress`, `sakuga-toast`; initial loader; About CTA; Contact submit/toast; shared `SakugaFX`, single canvas, `defer`, reduced-motion, fallbacks).
- **Data-driven project case studies** (`/work`, `/work/:slug`; `src/content/projects.ts`; no duplicated content; AI-image disclosures; honest limitations).
- **Web3Forms contact integration** (accessible form; honeypot; `src/lib/contact.ts`; `VITE_WEB3FORMS_ACCESS_KEY`; no key in repo; no custom backend).
- **Self-hosted fonts + responsive WebP** (OFL-licensed local WOFF2; originals retained).
- **SEO metadata, structured data, sitemap, robots.txt** (`PageMeta`, JSON-LD `Person`+`WebSite`, `scripts/postbuild.mjs`, `VITE_SITE_URL`; safe without domain).
- **Cloudflare Pages hosting + Web Analytics** (Cloudflare Pages; Cloudflare Web Analytics enabled at the Cloudflare level; no app analytics SDK / no tracking code added here).

## Featured projects

- **INITIAL-D** — `/work/initial-d` — race-track discovery & booking (full-stack PHP/MySQL; simulated payments; AI concept imagery; known limitations).
- **TravelEase** — `/work/travelease` — Android travel planning & booking (Java/Android; separate server not included; AI concept imagery).
- **Ads Venture** — `/work/ads-venture` — newspaper advertisement management (full-stack PHP/MySQL; academic prototype; known limitations; AI concept imagery).

## Lighthouse (measured lab results, November 28, 2026)

Production Lighthouse **lab** snapshot of https://vaisakh-portfolio.pages.dev — **not guaranteed real-user / field performance**; not WCAG-compliance proof:

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | 94 | 97 |
| Accessibility | 96 | 96 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 1.6 s | 0.5 s |
| CLS | 0 | 0 |

## Technology stack

React 19 · React Router 7 · TypeScript · Vite 8 · Tailwind CSS v4 · Sakuga VFX (vendored) · Web3Forms · Cloudflare Pages. No CSS-in-JS; no analytics SDK; no extra UI libraries. Node.js 22+.

## Project structure

```
.
├─ index.html                 # static SEO/OG + Sakuga plain scripts + self-hosted fonts
├─ public/
│  ├─ fonts/                  # self-hosted WOFF2 + OFL licenses
│  ├─ images/                 # originals + responsive WebP + social og-image.png
│  ├─ vendor/sakuga/          # official unmodified Sakuga vendor JS
│  ├─ favicon.*               # svg / ico + apple-touch-icon
│  ├─ _headers  _redirects    # Cloudflare Pages (security + SPA + cache)
│  └─ robots.txt
├─ scripts/postbuild.mjs      # production postbuild SEO + sitemap + robots
├─ src/
│  ├─ pages/                  # routes
│  ├─ components/{layout,story,work,seo,ui}
│  ├─ content/                # projects.ts + skills.ts (single source of truth)
│  ├─ lib/                    # projects, contact, site, imageSrcset
│  ├─ hooks/  layouts/  styles/  types/
│  └─ App.tsx  main.tsx
├─ docs/                      # architecture / design / requirements
└─ package.json
```

## Local development

Requires **Node.js 22+**.

```sh
npm ci
cp .env.example .env.local   # fill placeholders; .env.local is gitignored
npm run dev                  # Vite dev server
npm run typecheck            # tsc --noEmit
npm run build                # tsc && vite build && scripts/postbuild.mjs
npm run preview              # preview production build
```

**No credentials are required for visual/dev work.** Contact sends only when configured; automated testing uses mocked responses (no real emails).

## Environment variables (placeholders only — never commit real values)

`.env.local` is gitignored; `.env.example` has empty placeholders; nothing is printed. **`VITE_*` are compiled into the frontend and publicly visible — not hard secrets.**

```
VITE_WEB3FORMS_ACCESS_KEY=   # Web3Forms key
VITE_SITE_URL=               # production origin, no trailing slash (canonical/OG/sitemap); omitted safely if unset
```

## Production build & Cloudflare Pages

```sh
npm ci
npm run typecheck
npm run build      # output: dist/
npm run preview
```

Cloudflare Pages:

- **Framework preset:** React / Vite · **Build:** `npm run build` · **Output:** `dist` · **Node:** `22` (`NODE_VERSION=22`) · **Production branch:** `main`
- **Env vars:** `VITE_SITE_URL`, `VITE_WEB3FORMS_ACCESS_KEY`
- **SPA routing:** `public/_redirects` (`/* /index.html 200`); **no `public/404.html`**; client 404 + `noindex`.
- `public/_headers` security + caching; **no untested restrictive CSP.**
- `VITE_SITE_URL=<origin> npm run build` then deploy `dist/`. **No paid services; no real test emails in CI.**

## Accessibility & motion

Keyboard, visible focus, `aria`, `inert`, skip-link, `noindex` 404, contrast-oriented scene tokens; `prefers-reduced-motion` disables loader/transitions/pinning/scene fades/Sakuga + smoothing. **Not claiming complete WCAG compliance.**

## Known limitations

SPA soft-404 (server 200 + client `noindex`); non-JS crawler per-route uniqueness (prerendering = future); no complete WCAG / field CWV guarantee; `VITE_*` public; Sakuga canvas colours partly vendor-hardcoded. **Google homepage indexing confirmed; sitemap processing pending. Not claiming all pages are indexed.**

## Attribution

- **Sakuga VFX** — official unmodified vendor + skill. 
- **Web3Forms** — hosted contact delivery. 
- Project imagery is **AI-generated concept art, not actual app screenshots** (disclosures shown). 
- Fonts official **SIL OFL 1.1**. 

## Author

**Vaisakh TG** — Software Developer. 

- GitHub: https://github.com/vaisakh06
- LinkedIn: https://www.linkedin.com/in/vaisakhtg
- Email: mailto:vaisakhtg30@gmail.com
- Portfolio: https://vaisakh-portfolio.pages.dev/

<!-- No software licence assigned. -->
