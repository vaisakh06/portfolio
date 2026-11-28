# Architecture

A practical, beginner-friendly architecture for the personal developer portfolio described in `docs/requirements.md` and `docs/design.md`.

This document is planning only. It does not implement anything. Hosting is confirmed as Cloudflare Pages (Free), the contact form provider is confirmed as Web3Forms, routing is confirmed as React Router with clean URLs, and analytics is confirmed as Cloudflare Web Analytics. The scroll-driven visual direction is confirmed in `docs/design.md`; the approved initial implementation approach is recorded in section 9. Decisions that remain open are marked TBD or Recommended.

## How to read this document

Every major decision carries a status:

- **Confirmed** — already decided or approved by you, or fixed in the requirements/design documents.
- **Recommended** — a proposal from this document. It needs your approval before implementation.
- **TBD** — deliberately undecided. Do not treat it as a default.

Guiding constraints from the source documents:

- Frontend is React + TypeScript + Tailwind CSS (confirmed).
- Launch scope is three projects, Home/About/Contact, shared navigation and footer, responsive and accessible layout (confirmed).
- Routing is React Router with clean URLs and a shared root layout (confirmed).
- The Home page uses a scroll-driven editorial narrative with full-screen scenes, selective pinned project chapters, scroll-linked background transitions and a progress indicator, with a reduced-motion fallback (confirmed visual direction).
- Native browser scrolling remains authoritative; motion must not hijack scrolling or hide content.
- Contact form is required at launch and uses Web3Forms behind a `submitContact` adapter (confirmed).
- Notes, Ventures and developer tools are Should Have.
- The AI assistant is post-launch (confirmed).
- Hosting is confirmed: Cloudflare Pages on the Free plan, deployed automatically from GitHub.
- Analytics is confirmed as Cloudflare Web Analytics for basic launch metrics, with no custom visitor tracking.
- There is no backend or database for the MVP; Cloudflare Pages Functions are considered only if a feature later requires server-side processing.
- The actual custom domain name and AI provider remain unconfirmed. No CMS is used for the MVP.

---

## 0. At a glance

| Area | Recommendation | Status |
|---|---|---|
| Build tool | Vite + React + TypeScript | Recommended |
| Styling | Tailwind CSS with design tokens from `design.md` | Confirmed (stack), tokens recommended |
| Routing | React Router with clean URLs and a shared root layout | Confirmed |
| Scroll experience | Native CSS sticky + IntersectionObserver/rAF, progressive CSS scroll-driven animation; no animation library for MVP | Confirmed (approved initial approach) |
| Content storage | Typed TypeScript modules for structured content; Markdown files for notes | Notes format confirmed; structured content recommended |
| Contact form | Web3Forms behind a small `submitContact` adapter | Confirmed |
| Hosting | Cloudflare Pages, Free plan, GitHub-connected automatic deploys | Confirmed |
| Backend | None for MVP; Pages Functions only if a feature needs server-side processing | Confirmed |
| Database | None for MVP | Confirmed |
| Analytics | Cloudflare Web Analytics, basic page metrics, no custom visitor tracking | Confirmed |
| Developer tools | Mixed registry of in-browser and external tools | Recommended |
| AI assistant | Provider-independent server-side boundary, post-launch | TBD |

---

## 1. Application architecture

### 1.1 Confirmed foundation

- **React + TypeScript + Tailwind CSS** (confirmed in requirements).
- Single-page application (SPA): the browser loads one HTML shell and React renders the page for each route. This is the natural fit for React Router and static hosting.
- No server-side rendering for the MVP. It adds concepts and infrastructure that the portfolio does not need yet.

### 1.2 Build tooling

**Options considered**

| Option | Trade-offs |
|---|---|
| **Vite** | Fast dev server, simple config, official React + TypeScript template, tiny learning curve. |
| Create React App | Largely deprecated; slower; not recommended for new projects. |
| Next.js | Built-in routing and rendering modes, but much more framework surface than this portfolio needs. |
| Astro | Excellent for content sites, but the team is already committed to React + TypeScript and a SPA is simpler to reason about here. |

**Recommendation:** Vite with the React + TypeScript template.
**Status:** Recommended.

### 1.3 Routing (confirmed)

**Confirmed:** React Router with clean URLs and a shared root layout.

| Decision | Value | Status |
|---|---|---|
| Library | React Router | Confirmed |
| URL style | Clean URLs (e.g. `/work`, `/about`, `/contact`) | Confirmed |
| Application structure | Shared root layout containing navigation, page content and footer | Confirmed |
| Strategy | Single-page application using Cloudflare Pages' default fallback behaviour | Confirmed |
| 404 handling | Custom React 404 page rendered through React Router | Confirmed |
| Static fallback file | No top-level `public/404.html` | Confirmed |

**Alternatives considered**

| Option | Trade-offs | Status |
|---|---|---|
| **React Router** | Mature, heavily documented, beginner-friendly, works with any static host. | **Confirmed** |
| TanStack Router | Strong type safety, but newer and has a steeper learning curve. | Not selected |
| Hash routing (`#/work`) | No server configuration required, but URLs are less clean and less shareable. | Not selected |
| Next.js file-based routing | Powerful, but pulls in a larger framework and rendering model. | Not selected |

- Use `BrowserRouter` (or the equivalent React Router API) with clean URLs.
- Cloudflare Pages provides the default SPA fallback, so deep links such as `/work/my-project` load the app without a custom rewrite file.
- Do not add a top-level `public/404.html`; it would change Cloudflare Pages' default SPA fallback behaviour.
- React Router renders the custom 404 page for unmatched routes.
- Keep the router configuration in one file so routes are easy to audit.

**Status:** Confirmed.

### 1.4 Routes for the MVP

| Path | Page | Phase |
|---|---|---|
| `/` | Home | Launch |
| `/work` | Work index | Launch |
| `/work/:slug` | Project detail | Launch |
| `/about` | About | Launch |
| `/contact` | Contact | Launch |
| `*` | 404 page | Launch |
| `/notes` | Notes index | Should Have |
| `/notes/:slug` | Article | Should Have |
| `/ventures` | Ventures | Should Have |
| `/tools` | Developer tools | Should Have |

Navigation must only expose routes that exist. This matches FR-35 and the adapted navigation in `design.md`: Home, Work, About, Contact first; Notes and Ventures added when ready.

### 1.5 Page and component organisation

**Pages** own a route and compose sections. They should stay thin: fetch/import data, then render components.

**Layouts** provide shared chrome:

- `RootLayout`: header, main content area, footer, skip link.
- Optional `PageLayout`: page title/intro block reused by Work, Notes and Ventures.

**Reusable components** fall into a few groups:

| Group | Examples | Purpose |
|---|---|---|
| `ui` | Button, Pill, Tag, Card, SectionLabel, Stat, Container | Visual primitives, styled from design tokens |
| `layout` | SiteHeader, Nav, Footer, MobileMenu, SkipLink | Shared structure and navigation |
| `projects` | ProjectGrid, ProjectCard, ProjectCardTextOnly, FilterBar | Project listings and details |
| `forms` | ContactForm, FormField, FormStatus | Accessible form UI and feedback |
| `story` | ScrollStory, StorySection, StickyProjectScene, SceneBackground, ScrollProgress | Scroll narrative, pinned scenes and progress indicator |
| `seo` | PageMeta | Titles, descriptions, social metadata |

**Guidelines**

- One component per file, named exports where practical.
- Keep components presentational; content comes from `content/` modules.
- Prefer composition over props-heavy “god components”.
- Keep scroll measurement and animation logic in a small set of reusable hooks, not spread across section components.
- Every interactive component must support keyboard use and visible focus (A11y requirements).
- Honour reduced-motion preferences at the shared story primitives, so individual sections do not reimplement the fallback.
- No global state library for the MVP. Navigation menu state is local; content is static.

### 1.6 Error and empty states

- A 404 route (FR-36) with a link home.
- Project cards must handle missing screenshots and missing links (FR-10).
- The contact form needs success, validation error and submission failure states (FR-32).
- Avoid fake loading spinners: content is static, so most pages render immediately.

---

## 2. Content architecture

### 2.1 What content exists

| Content type | Volume at launch | Changes often? | Needs long prose? |
|---|---|---|---|
| Site settings (name, availability, links) | Tiny | Occasionally | No |
| Projects | 3 | Occasionally | Medium |
| Skills | Small | Rarely | No |
| Tools/ventures | Small | Occasionally | Short |
| Notes/articles | Future | Regularly | Yes |

### 2.2 Options considered

| Option | Strengths | Weaknesses |
|---|---|---|
| **Typed TypeScript modules** | Type-safe, no parser, easy imports, great for structured data | Editing long prose in TS strings is awkward |
| JSON files | Simple, data-only | No comments, weaker type safety unless validated |
| Markdown (+ frontmatter) | Natural for articles, easy to diff, good tooling | Needs a parser/plugin; less type-safe without a schema |
| MDX | Markdown with React components | More build complexity and more ways to break the page |
| Headless CMS | Nice editing UI, decoupled content | Adds a service, account, network dependency and cost; unjustified for a solo static portfolio |

### 2.3 Content approach (notes confirmed)

**Structured content uses typed TypeScript modules. Notes content uses Markdown (confirmed).**

- `content/site.ts` — name, role, availability, email, social links, metadata.
- `content/projects.ts` — three project entries, typed.
- `content/skills.ts` — grouped skills/technology stack.
- `content/tools.ts` — developer tools and ventures.
- `content/notes/*.md` — notes articles stored as Markdown files with frontmatter, rendered by the React application when Notes ships.

**Notes decision**

- Markdown is the confirmed notes content format.
- Notes are stored in the repository as `.md` files, not in a CMS or database.
- The React application loads and renders the Markdown content; no separate publishing system is introduced.
- Keep the MVP structure simple: one Markdown file per note with basic frontmatter.
- Categories, tags, search and a CMS are not part of the MVP. Treat them as future considerations only if a real need appears.

Why not a CMS: you are a solo developer, content changes are infrequent, and the source documents explicitly avoid committing to a CMS. A CMS adds accounts, permissions, network calls and a dependency that the MVP does not justify.

Why not MDX for projects: project content is short and structured. TypeScript modules give better autocomplete and compile-time checks.

Why Markdown for notes: articles are prose-heavy, and Markdown is easier to write, review and version than string literals. MDX can be adopted later only if interactive examples are genuinely needed.

**Status:** Confirmed for Notes (Markdown). Structured content modules remain recommended.

### 2.4 Suggested content fields

These are field lists, not implementation.

**Project**

- `slug` (stable URL id)
- `title`
- `summary` (one line)
- `description` (case study text)
- `technologies` (array of strings)
- `category` (e.g. web, AI, mobile, tool)
- `year` or date
- `status` (optional: live, prototype, archived)
- `links` (optional: repository, live demo)
- `image` (optional: path)
- `imageAlt` (required if an image exists)
- `featured` (optional boolean)

**Tool/venture**

- `slug`, `name`, `description`, `status` (active/experimental/archived), `kind` (internal/external), `href` (optional), `tags`.

**Skill group**

- `group` name and a list of item names. Avoid invented proficiency scores unless you want to maintain them.

**Note frontmatter**

- `title`, `slug`, `date`, `summary`, `readTime` (optional), `draft` (optional).
- No categories or tags in the MVP; add them later only if needed.

### 2.5 Validation and authoring workflow

- Keep TypeScript interfaces for each content shape so mistakes surface at build time.
- Optionally add a tiny runtime check at startup in development to catch malformed entries.
- Authoring is: edit a file in `content/`, commit, open a pull request, preview, merge. No admin UI.
- Keep copy original. The reference template's text is not carried over.

### 2.6 Images and media

- Store project images under `public/images/projects/<slug>/`.
- Provide descriptive alt text for every content image.
- Export images at reasonable dimensions and modern formats; avoid multi-megabyte screenshots.
- Always set width/height (or aspect ratio) to prevent layout shift (PR-2).
- Text-only projects get no image element at all — see the text-only card direction in `design.md`.

---

## 3. Contact form architecture

### 3.1 Confirmed decisions

**Third-party service: Web3Forms.**

| Decision | Value | Status |
|---|---|---|
| Approach | Third-party form service called from the browser | Confirmed |
| Provider | Web3Forms | Confirmed |
| Priority | Simple setup and maintenance | Confirmed |
| Integration | `submitContact` adapter, so the provider can be replaced without rewriting the form UI | Confirmed |
| Backend | None; no Cloudflare Function for this feature | Confirmed |
| Database | None | Confirmed |
| Fields | Name, email, message | Confirmed |
| States | Idle, submitting, success, error | Confirmed |
| Validation | Required fields and valid email format | Confirmed |
| Spam protection | Web3Forms-supported protection plus a honeypot where appropriate | Confirmed |
| Privacy | Short notice that submissions are processed by Web3Forms | Confirmed |
| Fallback | Visible direct email option | Confirmed |

### 3.2 Data flow

1. The visitor fills in name, email and message on the Contact page.
2. The form validates required fields and email format before submitting.
3. The form UI calls `submitContact` with the validated values.
4. `submitContact` posts to Web3Forms using the provider-issued public access key.
5. Web3Forms processes the submission and delivers it to the recipient email configured in the Web3Forms account.
6. The adapter maps the response to a normalised success or error result.
7. The UI moves from idle → submitting → success or error.

No backend, Cloudflare Function or database is part of this flow.

### 3.3 Why Web3Forms (options considered)

| Option | Trade-offs | Status |
|---|---|---|
| **Web3Forms** | Simple browser integration, free tier around 250 submissions/month, no backend. The access key is public by design; spam protection and honeypot support are available. | **Confirmed** |
| Formspree | Similar model with a free tier around 50 submissions/month. | Not selected |
| Cloudflare Pages Function | Server-side control and secret handling, but adds code, deployment and maintenance this feature does not need. | Not selected |
| Custom backend | Full control, but the highest cost and maintenance; not justified for a portfolio. | Not selected |

Free-tier limits change; verify current Web3Forms limits at implementation time.

### 3.4 UI states and validation

| State | Behaviour |
|---|---|
| Idle | Empty form; submit available |
| Submitting | Submit disabled; progress label; duplicate submissions prevented |
| Success | Confirmation message and a clear next step |
| Error | Accessible error summary; visitor input preserved; direct email fallback shown |

- Name, email and message are required.
- Email must match a valid email format.
- Errors are announced to assistive technology and tied to their fields (FR-32, A11y-6).
- Do not clear the form when submission fails.

### 3.5 Spam protection and privacy

- Use Web3Forms-supported spam protection and add a honeypot field where appropriate.
- Keep the direct email fallback visible (FR-33).
- Show a short notice that submissions are processed by Web3Forms, including a link to its privacy policy (SEC-7).
- Do not log message contents or personal data in analytics.

### 3.6 Security and implementation-time tasks

- The Web3Forms access key is a provider-issued public key designed for browser use. Configure it through the frontend environment settings (for example a Vite `VITE_` variable) and never commit its value.
- Keep credentials out of source control. Set the key in Cloudflare Pages environment settings for deployments.
- For local development, use an untracked `.env.local`; an optional `.env.example` may list the variable name with a placeholder, never a real key.
- The recipient email is configured in the Web3Forms account, not in source code or this document.
- Do not record the access key or recipient email anywhere in the documentation.
- Account creation, access key generation, recipient email configuration and any domain restriction are implementation-time tasks.
- Validate and sanitise user input before rendering it (XSS).
- This feature introduces no backend, Cloudflare Function, database or serverless endpoint.

---

## 4. Hosting and deployment

### 4.1 Confirmed platform

**Cloudflare Pages on the Free plan** is the confirmed host for the MVP.

- Static hosting with automatic HTTPS.
- GitHub-connected automatic deployments on every push to the production branch.
- A `pages.dev` subdomain is available immediately, before any custom domain is bought.
- Cloudflare Web Analytics can be enabled for the Pages project without adding a third-party analytics framework.
- Serverless capability via Cloudflare Pages Functions is available if a later feature genuinely needs server-side processing.

**Status:** Confirmed.

### 4.2 Alternatives considered

| Option | Trade-offs | Status |
|---|---|---|
| **Cloudflare Pages** | Free static hosting, Git deploys, automatic HTTPS, and a built-in path to Pages Functions if a server-side feature is ever needed. Free-plan limits still apply (for example ~500 builds/month, 20,000 files, 25 MiB per file). | **Confirmed** |
| GitHub Pages | Very simple static hosting, but no serverless and SPA deep links need a `404.html` workaround. | Not selected |
| Netlify | Easy Git deploys and functions, but newer free plans use monthly credits that can pause a site. | Not selected |
| Vercel | Strong developer experience and functions, but Hobby limits and personal-use terms apply. | Not selected |

Free-tier figures were checked around November 2026 and will change. Verify the official Cloudflare Pages limits before relying on them.

### 4.3 Confirmed build and deployment settings

| Setting | Value | Status |
|---|---|---|
| Host | Cloudflare Pages | Confirmed |
| Plan | Free | Confirmed |
| Build command | `npm run build` | Confirmed |
| Build output directory | `dist/` | Confirmed |
| Deployment method | GitHub-connected automatic deployments | Confirmed |
| Initial URL | `*.pages.dev` subdomain | Confirmed |
| Custom domain | Subdomain, for example `portfolio.example.com` | Confirmed preference; actual domain name TBD |

Deployment flow:

- Connect the GitHub repository in the Cloudflare dashboard.
- Production deploys from the main branch on each push.
- Pull requests get preview deployments.
- Environment variables, if any are added later, live in the Cloudflare dashboard and are never committed.
- HTTPS is automatic and enforced.

**Deployment checklist**

- Connect the GitHub repository and confirm build command `npm run build` and output `dist/`.
- Set the Web3Forms access key in the Cloudflare Pages environment settings (implementation-time; never commit it).
- Enable Cloudflare Web Analytics for the Pages project in the Cloudflare dashboard.
- Use Cloudflare's automatic Pages integration where available; otherwise add only the official Cloudflare beacon.
- Do not add a third-party analytics framework, custom visitor tracking, custom events or extra cookies.
- Confirm analytics records page views without receiving form contents, email addresses or other unnecessary personal data.
- Verify HTTPS, the `pages.dev` URL and, when ready, the custom subdomain.

### 4.4 Confirmed SPA routing on Cloudflare Pages

- React Router is confirmed with clean URLs and a shared root layout.
- Do **not** add a top-level `public/404.html`.
- Rely on Cloudflare Pages' default SPA fallback so deep links such as `/work/my-project` load the app.
- Let React Router render the custom 404 page for unmatched routes (`*`).
- The 404 experience is application behaviour, not a static file.

### 4.5 Custom domain

- The preference is a subdomain such as `portfolio.example.com`.
- The actual domain name is TBD. The initial deployment can live on the `pages.dev` subdomain until it is chosen.
- When a domain is chosen, add it in Cloudflare Pages and create the DNS record at the registrar (a CNAME for a subdomain).
- The domain name itself is not confirmed; only the subdomain preference is.

---

## 5. Backend and database

### 5.1 Does the MVP need a backend?

**No. Cloudflare Pages Functions are considered only if a feature later requires server-side processing.**

| Feature | Needs backend? | Reasoning |
|---|---|---|
| Home, About, Work, project details | No | Static content imported at build time |
| Notes (Should Have) | No | Markdown files in the repo, rendered at build time |
| Ventures/tools (Should Have) | No | Static registry |
| Contact form | No | Web3Forms is called directly from the `submitContact` adapter; no backend or function is needed |
| AI assistant (post-launch) | Yes | Requires a server-side proxy for secrets, rate limiting and grounding |

### 5.2 Does the MVP need a database?

**No.**

- There is no user account system, no comments, no saved state.
- Contact submissions are delivered, not stored by the portfolio.
- Content lives in the repository and is versioned with Git.

Adding a database would create credentials, backups, migrations and a new failure mode for no demonstrated need. Revisit only if a future feature genuinely requires persistence (for example, an AI assistant with saved conversations — and even that is optional).

### 5.3 Separation of concerns

- The contact form requirement is independent of the rest of the site.
- Keep it behind `submitContact` so the rest of the app never depends on the provider.
- Do not introduce a backend “for the future” before a feature needs it.

**Status:** Confirmed: no backend or database for the MVP. Cloudflare Pages Functions are an option only when a feature requires server-side processing (for example, the future AI proxy); that choice remains TBD.

---

## 6. Developer tools

### 6.1 Organisation

Use a single tool registry where each entry declares its kind:

| Field | Purpose |
|---|---|
| `name`, `description` | Basic presentation |
| `kind` | `internal` (runs in the portfolio) or `external` (links out) |
| `status` | active / experimental / archived |
| `href` | Destination for external tools or internal route |
| `tags` | Discovery and filtering |

- Keep the launch collection small (2–4 items), per FR-27.
- Internal tools get their own route or panel; external tools are clearly marked as leaving the site.
- Do not require authentication for tools at launch (FR-30).

### 6.2 In-browser utilities: security considerations

- Keep utilities client-only and stateless where possible.
- Do not store sensitive input in localStorage.
- If a tool executes user-provided code:
  - Run it inside a sandboxed iframe; avoid `allow-same-origin` with `allow-scripts` for untrusted code.
  - Avoid `eval` and `new Function`.
  - Consider a Web Worker for isolation.
  - Apply a Content Security Policy that blocks unexpected origins.
- Never embed API keys in an in-browser tool. AI-powered tools are post-launch and must use a server proxy.
- Sanitise anything rendered from user input to avoid XSS.

### 6.3 External tool links

- Use `target="_blank"` with `rel="noopener noreferrer"` (SEC-8).
- Show a clear external-link indicator (icon or label).
- Do not imply endorsement or availability you cannot verify.

**Status:** Recommended organisation; advanced/in-browser tools are post-launch (FR-29).

---

## 7. Future AI assistant (post-launch)

All choices in this section are **TBD** and deferred. The AI assistant is excluded from the MVP (confirmed).

### 7.1 Provider-independent boundary

Define the boundary before choosing a provider:

- **UI component** → calls an application endpoint (for example `POST /api/assistant`).
- **Endpoint** → validates the request, applies rate limits, builds grounding context, calls a provider adapter.
- **Provider adapter** → the only place that knows a vendor SDK or HTTP API.

Conceptual contract (documentation only):

| Direction | Fields |
|---|---|
| Request | `messages` (role + content), optional `pageContext` (e.g. current project slug), optional `sessionId` |
| Response | `answer`, `sources` (links to portfolio pages), optional `usage` |
| Errors | machine-readable `code`, safe user-facing `message` |

This keeps the UI and portfolio content independent of any provider.

### 7.2 Security requirements

- API keys live only in server-side environment variables (SEC-4, SEC-5).
- All provider calls go through the server-side boundary; never from the browser.
- Rate limit per IP and per session; cap request size and max output tokens.
- Set timeouts and a monthly cost ceiling.
- Do not log full conversations or personal data.
- Treat assistant output as untrusted; never inject it into the DOM as HTML.
- Be aware of prompt injection from user input; grounding context must not contain secrets.

### 7.3 Grounding

- Derive the knowledge base from the same content modules and Markdown used by the site (projects, skills, about, notes).
- Retrieval method (keyword search vs embeddings) is TBD.
- Responses should cite the relevant page or project (AI-10) and decline when information is absent (AI-2).
- Keep a small evaluation set of representative recruiter-style questions (AI-11).

### 7.4 Cost considerations

- Input/output tokens are the main cost driver.
- Control with: context truncation, max output tokens, caching repeated questions, per-session limits and a hard monthly budget.
- Choose a provider only after estimating usage; running cost is explicitly undecided (AI-12).

### 7.5 Hosting implications

- The assistant needs a server-side runtime. Cloudflare Pages Functions are the natural candidate because the site is already hosted on Cloudflare, but this is not confirmed for the assistant.
- Pages Functions request limits, execution time, provider API design and cost must be evaluated before committing.
- Implementation remains post-launch; no AI provider is selected.

---

## 8. Proposed folder structure

```
portfolio/
├─ public/                     # Files served as-is
│  ├─ images/
│  │  ├─ projects/             # Project screenshots, organised by slug
│  │  └─ og/                   # Social preview images
│  └─ favicon.svg
├─ src/
│  ├─ assets/                  # Imported assets processed by the bundler
│  ├─ components/
│  │  ├─ ui/                   # Button, Pill, Tag, Card, SectionLabel, Stat
│  │  ├─ layout/               # SiteHeader, Nav, Footer, MobileMenu, SkipLink
│  │  ├─ projects/             # ProjectGrid, ProjectCard, text-only variant, FilterBar
│  │  ├─ forms/                # ContactForm, FormField, FormStatus
│  │  ├─ sections/             # Hero, Skills, FeaturedProjects, Availability, CTA
│  │  ├─ story/                # Scroll narrative, pinned scenes, progress
│  │  └─ seo/                  # PageMeta
│  ├─ content/
│  │  ├─ site.ts               # Identity, availability, contact, social links
│  │  ├─ projects.ts           # Three launch projects
│  │  ├─ skills.ts             # Grouped skills/technology stack
│  │  ├─ tools.ts              # Developer tools and ventures
│  │  └─ notes/                # Markdown articles rendered by React (Should Have)
│  ├─ layouts/                 # RootLayout, optional PageLayout
│  ├─ pages/                   # One file per route
│  ├─ hooks/                   # Small hooks (e.g. useLockBodyScroll, useScrollProgress, useActiveSection, usePrefersReducedMotion)
│  ├─ lib/                     # Pure helpers: contact adapter, formatting, validation
│  ├─ styles/                  # Tailwind entry, tokens, base styles
│  ├─ types/                   # Shared TypeScript types for content and components
│  ├─ App.tsx                  # Router + layout composition
│  └─ main.tsx                 # React entry point
├─ docs/                       # Design, requirements, architecture (not shipped)
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ tailwind.config.ts          # Or Tailwind v4 CSS-based config
└─ eslint config / prettier config
```

**Directory purposes**

- `public/` — files referenced by URL and copied unchanged. Keep large project images here.
- `src/components/ui` — unnamed-by-feature primitives used everywhere; keeps styling consistent.
- `src/components/layout` — the persistent shell, so header/footer changes happen once.
- `src/components/projects` — all project-specific presentation, including the text-only card.
- `src/components/story` — scroll narrative wrappers, sticky project scenes, scene background handling and the progress indicator.
- `src/content` — the single source of truth for portfolio content. Components never hard-code project data.
- `src/hooks` — small reusable hooks, including scroll progress, active-section detection and reduced-motion preference.
- `src/lib` — framework-agnostic helpers, including the swappable contact adapter.
- `src/pages` — route-level composition; keep them small.
- `src/styles` — design tokens and Tailwind setup, mapping to `design.md`.
- `src/types` — shared shapes so content and components stay in sync.
- `docs/` — planning documents; excluded from the production build.

**Naming conventions**

- Components: PascalCase files and exports.
- Hooks: `useX`.
- Helpers: camelCase.
- Content slugs: kebab-case, stable, used in URLs.
- One route per page file; index pages named `WorkIndexPage` / `NotesIndexPage` if needed to avoid ambiguity.

---

## 9. Scroll-driven experience architecture

### 9.1 Scope and principles

The visual direction in `design.md` section 11 is confirmed. The scroll story applies primarily to the Home page; other routes inherit the visual language without a forced pinned narrative.

Implementation principles:

- Native browser scrolling remains authoritative. Do not hijack the wheel, touch, keyboard or scrollbar.
- Content comes first: all text, links, forms and navigation must work without animation.
- Use progressive enhancement. The static, stacked layout is the baseline; scroll effects are added only where the browser supports them.
- Keep motion purposeful and restrained. Reduced motion is a first-class mode, not an afterthought.
- Drive project chapters from `src/content/projects.ts`; do not hardcode project data in story components.
- Preserve the project content's AI-generated image disclosures; never present concept images as application screenshots.
- Add no runtime animation dependency unless the native approach demonstrably fails.

**React Router integration:** The scroll story mounts only on `/`. Existing routes, clean URLs, shared root layout and custom 404 remain unchanged. Route changes unmount Home observers, reset or restore scroll and move focus to the page heading; no route transition may block navigation.

### 9.2 Animation library decision (approved)

**Approved initial implementation approach: native CSS, IntersectionObserver and requestAnimationFrame, with no animation library for the MVP.**

Stay within the confirmed React + TypeScript + Tailwind CSS stack: typed hooks for behaviour, Tailwind utilities for layout, and CSS custom properties for scene tokens.

Use the platform and a small amount of React glue:

| Need | Approach |
|---|---|
| Pinned project chapters | CSS `position: sticky` inside a bounded wrapper |
| Active section and scene | `IntersectionObserver` |
| Scroll progress | One passive `scroll` listener with `requestAnimationFrame` coalescing |
| Background and text transitions | CSS transitions driven by a scene class or data attribute |
| Scroll-linked enhancement | CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`) behind `@supports`, not as the only implementation |
| Reduced motion | `matchMedia('(prefers-reduced-motion: reduce)')` through a hook |
| Layout measurement | `ResizeObserver` |

Why this is enough:

- Sticky pinning does not require JavaScript.
- Scene activation and progress need only observation and simple arithmetic.
- Colour transitions are CSS transitions.
- Avoiding a library keeps bundle size, API churn and a second animation model out of a small static portfolio.
- It also avoids importing animation-specific accessibility behaviour that would still need to be verified.

When a library would be justified:

- Only if a prototype shows a concrete gap, such as complex sequenced timelines, reliable cross-browser pinning that CSS cannot provide, or gesture-driven scenes that are genuinely required.
- If that happens, evaluate **Motion** first because of its React integration and reduced-motion support.
- Consider **GSAP ScrollTrigger** only if its pinning and timeline capabilities are demonstrably necessary.
- Do not install either library as part of the current plan.

**Status:** Confirmed and approved as the initial implementation approach. Native CSS, IntersectionObserver and requestAnimationFrame are used without an animation library for the MVP.

### 9.3 Pinned sections

- `StorySection` wraps a chapter and provides the scene background, chapter label and spacing.
- `StickyProjectScene` uses a tall wrapper containing a sticky visual column on desktop. The sticky element remains inside its wrapper; do not switch to `position: fixed`.
- The wrapper's height is determined by the content and the intended reading distance, not by arbitrary empty spacers.
- Pinning is desktop-only: require at least a `1024px` viewport and sufficient viewport height.
- On tablet, mobile or reduced motion, render the same markup as a stacked layout with no sticky positioning.
- Never intercept wheel, touch or keyboard scrolling. Anchors must land on the chapter heading, not in the middle of a sticky wrapper.
- Keep the pinned distance to roughly one viewport or less beyond what is needed to read the chapter.

### 9.4 Background and active-scene transitions

- Define scene values as CSS custom properties, for example `--scene-bg`, `--scene-text`, `--scene-accent` and `--scene-border`.
- `ScrollStory` or `SceneBackground` sets a scene class or data attribute on the story container.
- `IntersectionObserver` updates the active scene when the section crosses a tuned viewport threshold. Do not calculate active sections from scroll offsets on every frame.
- Transition background and text colour with CSS. Keep focus and border colours readable in every scene.
- Avoid animating through low-contrast combinations. If a transition would pass through an unreadable state, crossfade the scene surfaces instead.
- Fallback: each scene keeps its static background and text colours; unsupported scroll-driven CSS simply has no extra effect.

### 9.5 Scroll progress indicator

- `ScrollProgress` belongs to the Home story. Other routes must not imply a narrative they do not have.
- Calculate progress from the document scroll range and write a CSS custom property or transform. Do not update React state on every scroll event.
- Use one shared passive listener with `requestAnimationFrame` coalescing.
- Use `IntersectionObserver` for the active chapter; do not derive it from progress percentages.
- The visual progress line may be decorative, but any chapter links must be real anchors. Use `aria-current` on the active chapter.
- Recalculate after resize, route changes and font loading. Disconnect observers and cancel the animation frame on unmount.
- On reduced motion, keep the indicator functional but remove smoothing and interpolation.

### 9.6 Performance and cleanup

- Register `scroll` listeners as passive.
- Coalesce reads and writes in one `requestAnimationFrame` callback; avoid layout thrash.
- Animate only `transform`, `opacity`, background colour and text colour. Avoid animating width, height, top, left, filters or large blurs.
- Avoid React state updates per frame. Write to refs or CSS custom properties.
- Use `will-change` sparingly and remove it when the scene is inactive.
- Use one shared scroll hook rather than one listener per section.
- Disconnect `IntersectionObserver` and `ResizeObserver` instances on unmount.
- Remove media-query listeners, animation frames and event listeners during cleanup.
- Reserve image dimensions and aspect ratios to prevent layout shift. Project images must not block the first readable paint.
- Test with CPU throttling and a mid-range mobile device, not only a desktop browser.

### 9.7 Responsive and touch behaviour

- **Desktop (1024px and wider):** sticky project chapters, full-height scenes where appropriate and the complete progress navigation.
- **Tablet (768px–1023px):** shortened or removed pinning, stacked project layouts and a compact progress navigation.
- **Mobile (below 768px):** natural vertical flow, no pinning or parallax, full-width images and a minimised progress navigation. Reserve `100svh` for the hero and Contact close.
- Use `svh`/`dvh` carefully around mobile browser chrome. Do not place fixed UI over content without safe-area padding.
- No hover-only information. Touch targets should be at least `44 x 44px`.
- Do not introduce horizontal scrolling or custom swipe gestures. Native vertical scrolling is the interaction.
- Test portrait, landscape, narrow widths and short viewports.

### 9.8 Reduced motion and accessibility

- `usePrefersReducedMotion` reads the media query and subscribes to changes.
- Under reduced motion:
  - Disable pinning, parallax, scroll scrubbing and smooth scrolling.
  - Use static scene backgrounds and instant or very short fades.
  - Keep all content in normal document flow.
  - Keep the progress indicator usable and its labels accurate.
- Content is visible by default. Observer-added classes may enhance presentation, but must never hide content until observed.
- Keep DOM order logical. CSS may reorder the visual composition, but reading order and focus order must remain sensible.
- The Home chapter navigation uses real links, with `aria-current` on the active item and visible focus.
- The header, skip link and main navigation remain available throughout the story.
- Do not move focus automatically during scroll. On route change, move focus to the page heading.
- Verify with keyboard only, a screen reader, 200% zoom, reduced motion and animations disabled.

### 9.9 Reusable components and hooks

| Type | Name | Purpose |
|---|---|---|
| Component | `ScrollStory` | Owns the Home narrative container and active scene |
| Component | `StorySection` | Provides chapter label, background and full-screen spacing |
| Component | `StickyProjectScene` | Desktop sticky project visual with stacked fallback |
| Component | `SceneBackground` | Applies scene colour tokens and transitions |
| Component | `ScrollProgress` | Bottom chapter navigation and progress line |
| Component | `ChapterLabel` | Numbered mono label used by story sections |
| Component | `CapabilityList` | Typographic skills/capabilities rows |
| Component | `ContactClose` | Full-screen closing invitation |
| Hook | `usePrefersReducedMotion` | Reactive reduced-motion preference |
| Hook | `useActiveSection` | IntersectionObserver-based active chapter |
| Hook | `useScrollProgress` | Coalesced document progress value |
| Hook | `useSceneBackground` | Applies the active scene token set |
| Hook | `useResizeObserver` | Shared layout measurement helper |

Keep these small and framework-native. Do not build a general-purpose animation abstraction.

### 9.10 Scroll-story build sequence and acceptance

1. Build the static, stacked version first and verify content, typography and accessibility.
2. Add desktop sticky pinning and bounded story wrappers.
3. Add scene backgrounds and active-scene transitions.
4. Add the progress indicator and chapter navigation.
5. Add CSS scroll-driven enhancement behind feature queries.
6. Test reduced motion, touch, keyboard, screen reader and performance.

Acceptance criteria:

- No scroll hijacking or trapped scrolling.
- Content is readable without animation; scroll enhancement must not gate text, links or forms.
- No avoidable layout shift.
- The progress indicator is accurate and keyboard accessible.
- Pinned sections release cleanly and anchors land correctly.
- Reduced motion produces a complete, readable, static layout.
- All routes continue to work with React Router.
- No new animation dependency is added.

---

## 10. Implementation phases

Do not begin these phases yet. Each phase lists a goal and an exit condition.

### Phase 0 — Decisions and scaffold
- Routing, hosting and the contact provider are confirmed; proceed with scaffolding.
- Use the approved scroll approach: native CSS + IntersectionObserver + requestAnimationFrame, with no animation library.
- Create the Vite React + TypeScript project and Tailwind setup.
- Encode design tokens (colours, type scale, spacing, scene colours) from `design.md`.
- **Exit:** project builds; tokens documented; approved scroll approach recorded; no page content yet.

### Phase 1 — Application shell
- `RootLayout`, header, footer, container, skip link, 404 route.
- Navigation with Home, Work, About, Contact only.
- Metadata component.
- **Exit:** every route renders inside the shell; keyboard navigation works; 404 works.

### Phase 2 — Home and About
- Hero, skills, availability and featured-projects entry point.
- About content structure (education, interests, experience).
- Build the Home story shell (hero, About/capabilities, Contact close) as a static stacked layout first; then add full-screen scenes, scene colours and the progress indicator.
- Implement the reduced-motion fallback alongside the enhanced layout, not afterwards.
- **Exit:** confirmed content in place; responsive at mobile/tablet/desktop; reduced-motion layout complete; no scroll hijacking.

### Phase 3 — Projects
- Content model and three project entries.
- Work index, project detail, image and text-only cards.
- Data-driven project chapters for the Home story, with desktop sticky scenes and stacked mobile fallbacks.
- Optional basic filtering if time allows (Should Have).
- **Exit:** all launch projects reachable in two clicks; missing media handled well; story chapters preserve content order and image disclosures.

### Phase 4 — Contact
- Implement the confirmed mechanism: Web3Forms behind the `submitContact` adapter.
- At implementation time, create the Web3Forms account, generate the access key, configure the recipient email and set the key in the frontend environment configuration.
- Name/email/message, validation, idle/submitting/success/error states, honeypot and spam protection.
- Privacy notice and direct email alternative.
- **Exit:** real submission reaches your inbox; spam protection active; accessible errors; no credentials committed.

### Phase 5 — Notes, Ventures and tools (Should Have)
- Notes index/article template that renders Markdown files.
- Ventures list and tools registry (mixed internal/external).
- **Exit:** content authoring requires no code changes outside `content/`.

### Phase 6 — Quality and launch
- Accessibility pass (WCAG AA where practical), keyboard and screen-reader checks.
- Scroll-specific checks: no hijacking, keyboard scrolling, focus order, reduced motion, anchor landing and progress accessibility.
- Performance pass (image sizing, no blocking scripts, layout stability, scroll frame rate and cleanup).
- Cross-browser/device checks, including touch devices, short viewports and landscape orientations.
- Deploy to Cloudflare Pages; verify the `pages.dev` URL and HTTPS; connect the custom subdomain only when the domain is ready.
- Enable and verify Cloudflare Web Analytics; no third-party analytics framework or custom tracking.
- **Exit:** launch checklist satisfied; reduced-motion layout verified; analytics verified; no exposed secrets; metadata verified.

### Phase 7 — Post-launch
- AI assistant boundary and provider selection.
- Advanced search/filtering and additional tools.
- **Exit:** assistant grounded, rate-limited, budgeted and evaluated.

---

## 11. Decision log

This table records the technology and service decisions for the project. Update an existing row instead of adding a duplicate.

| # | Decision | Options | Recommendation | Status |
|---|---|---|---|---|
| 1 | Build tool | Vite, CRA, Next.js, Astro | Vite | Recommended |
| 2 | Routing | React Router, TanStack, hash routing, Next.js | React Router with clean URLs and shared root layout | Confirmed |
| 3 | Structured content | TS modules, JSON, CMS | Typed TS modules | Recommended |
| 4 | Notes content format | Markdown, MDX, TS strings | Markdown files rendered by React | Confirmed |
| 5 | Contact mechanism and provider | Third-party service, Cloudflare Pages Function, custom backend | Web3Forms behind `submitContact` adapter | Confirmed |
| 6 | Hosting platform | GitHub Pages, Netlify, Vercel, Cloudflare Pages | Cloudflare Pages | Confirmed |
| 7 | Hosting plan | Free, paid | Free | Confirmed |
| 8 | Build and output | — | `npm run build`, `dist/` | Confirmed |
| 9 | Deployment method | Manual upload, GitHub Actions, GitHub-connected auto | GitHub-connected automatic deployments | Confirmed |
| 10 | Custom domain | Apex, subdomain, none initially | Subdomain (e.g. `portfolio.example.com`); name TBD | Confirmed preference, name TBD |
| 11 | Backend | None, Pages Functions, custom | None for MVP; Pages Functions only if needed | Confirmed |
| 12 | Database | None, managed DB | None for MVP | Confirmed |
| 13 | Analytics | Cloudflare Web Analytics, third-party framework, none | Cloudflare Web Analytics (basic) | Confirmed |
| 14 | Tools | Internal, external, mixed | Mixed, small launch set | Recommended |
| 15 | AI assistant | Any provider/model | Provider-independent boundary, post-launch | TBD |
| 16 | Scroll animation approach | Native CSS + IntersectionObserver/rAF, Motion, GSAP ScrollTrigger | Native CSS + IntersectionObserver/rAF; no animation library for MVP | Confirmed (approved initial approach) |
| 17 | Scroll progress indicator | None, top bar, bottom chapter navigation | Home bottom chapter navigation with lime progress | Confirmed |

---

## 12. Consistency check against the source documents

No contradictions were found between `requirements.md` and `design.md` during this review.

Points checked:

- Navigation: both documents describe an initially reduced navigation (Home, Work, About, Contact) with Notes/Ventures added later. Architecture follows this.
- Routing: React Router with clean URLs, a shared root layout, SPA routing on Cloudflare Pages' default fallback and a React-rendered 404 are confirmed and consistent with the static hosting decision.
- Contact form: required at launch and confirmed as Web3Forms behind a `submitContact` adapter. Architecture records the confirmed fields, states, validation, spam protection, privacy notice and fallback.
- AI: post-launch in both documents. Architecture keeps it post-launch and provider-agnostic.
- Projects: three at launch, optional media, text-only cards supported. Architecture content model and cards reflect both variants.
- Notes: Markdown is the confirmed content format; notes are stored as Markdown files and rendered by the React application. Categories, tags, search and a CMS remain out of scope for the MVP.
- Hosting (Cloudflare Pages, Free), the build/output settings, GitHub-connected deployments, the subdomain preference, and the no-backend/no-database MVP decision are confirmed and reflected consistently.
- Analytics: Cloudflare Web Analytics is confirmed for basic launch analytics, with no third-party framework or custom visitor tracking; setup is recorded in the Cloudflare Pages deployment checklist.
- Scroll-driven experience: `design.md` specifies full-screen scenes, selective pinning, scene colour transitions and progress; `requirements.md` captures the narrative, reduced-motion guarantees and the approved implementation approach; architecture specifies native scrolling, sticky pinning, IntersectionObserver/rAF and no animation library.
- Accessibility: all three documents require content availability without animation, keyboard access and reduced-motion support; the architecture adds the implementation checks for focus, anchor landing and progress navigation.
- The actual custom domain name and AI provider remain unconfirmed and marked TBD. No CMS is used for the MVP.

---

## 13. Decisions still requiring your approval

1. **Custom domain name** — the subdomain preference is confirmed, but the actual name (`portfolio.example.com` or similar) is TBD; decide when to connect it after launching on `pages.dev`.
2. **Launch tool set** — which developer tools/ventures appear at launch and which are external links.
3. **Availability wording and personal details** — final copy for the home page and footer (location, social links).

The Web3Forms account, access key, recipient email and spam-protection settings are implementation-time tasks (see section 3.6 and Phase 4), not open architecture decisions. Analytics is confirmed as Cloudflare Web Analytics, with setup covered in the Cloudflare Pages deployment checklist.

---

## 14. Sources checked (November 2026)

Free-tier and feature details in this document were checked against official documentation. Limits change; re-verify them before relying on a limit.

- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Pages HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- Netlify Forms usage and billing: https://docs.netlify.com/manage/forms/usage-and-billing/
- Netlify pricing: https://www.netlify.com/pricing/
- Vercel Hobby plan: https://vercel.com/docs/plans/hobby
- Vercel pricing: https://vercel.com/pricing
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Formspree plans: https://formspree.io/plans/
- Web3Forms: https://web3forms.com/
- Web3Forms pricing: https://web3forms.com/pricing
- Visual and scroll reference: https://thomas-brandon.webflow.io/ (inspected November 2026; adaptation only, no template content reused)

## Phase 4B — SEO, branding, social sharing (no visual redesign)

- **Branding:** `public/favicon.svg` (condensed **V** monogram, `#1B1915` bg + `#D4F25A`, rounded, no decorations) + `public/favicon.ico` (32→ICO) + `public/apple-touch-icon.png` (180×180); replaces empty `data:` favicon; `<link rel=icon svg>+<link rel=icon ico sizes=any>+<link rel=apple-touch-icon>`. 
- **`PageMeta` extended** (native DOM, no SEO dep): per-route `title`+`description`, **canonical**, **OG** `og:title/og:description/og:type=website/og:site_name="Vaisakh TG"/og:url/og:image/og:image:width=1200/og:image:height=630/og:image:alt`, **Twitter** `summary_large_image/twitter:title/twitter:description/twitter:image/twitter:image:alt`; `robots`; **`noindex` 404**; updates on internal nav + back/forward + direct. 
- **Unique titles:** Home `Vaisakh TG — Software Developer & Portfolio`; `Work — Vaisakh TG`; `INITIAL-D/TravelEase/Ads Venture — Vaisakh TG`; `About — Vaisakh TG`; `Contact — Vaisakh TG`; `Page Not Found — Vaisakh TG`. **Route-specific descriptions from existing content/projects.** 
- **Static homepage in `index.html`** (non-JS crawlers); **`<noscript>` not required**; consistent client. 
- **Structured data JSON-LD:** `Person` (name **Vaisakh TG**, jobTitle **Software Developer**, `sameAs` GitHub+LinkedIn, **`affiliation` current MCA @ Union Christian College Aluva** — NOT `alumniOf`) + `WebSite`; **verified only; no employment/ratings/awards/qualifications invented.** 
- **Site URL:** `src/lib/site.ts`, build-time **`VITE_SITE_URL`**, `.env.example` empty; **no invented domain; reject localhost/devtunnels/`.test`/`.example`/`.invalid`/example.*; no localhost/placeholder in canonical/sitemap; absolute canonical + social image when configured; otherwise omitted (og:image relative fallback + static).** 
- **Sitemap/robots:** `scripts/generate-sitemap.mjs` (deploy-time; `VITE_SITE_URL`; **all public routes + project slugs; excludes 404; robots Sitemap line only when URL; not emitted w/o domain**); `public/robots.txt`. **SPA soft-404 limitation + client-side JS metadata + non-JS crawler / **lightweight prerendering future option** documented.** 
- **Social image:** `public/images/social/og-image.png` **1200×630 raster**; cream `#F5EFE3`, ink `#1B1915`, lime; **VAISAKH** top-left; **PORTFOLIO / 2026** top-right; `BUILDING IDEAS INTO DIGITAL EXPERIENCES.`; `Software Developer · Personal Portfolio`; Big Shoulders Display + JetBrains Mono; safe margins; generated via headless raster (not HTML-only). 
- **Preserved:** no redesign/content change; **Sakuga vendor + animations; Web3Forms; no key exposure; routing/loader/scroll-story/progress/transitions; no analytics; no new runtime deps; no deploy.** 

## Phase 4C — Performance optimisation (no redesign, no new runtime deps)

- **Baseline vs after** recorded on production build (headless Chrome; local; **NOT Lighthouse/CWV field**; transferredBytes not captured on local preview; no fabricated scores). Bundle main JS 321.03→299.19 kB + lazy chunks; CSS 46.82 kB unchanged.
- **Images:** WebP q92 siblings generated (canvas) for hero + referenced project showcases; an unreferenced `INITIAL-D Racing Dashboard Suite-1.png` (non-breaking hyphen in name) exists + is skipped; **originals retained; not overwritten; picture WebP source + original fallback; consistent refs; intrinsic width/height (hero 1199x1312); aspect + object-fit; lazy below-fold; hero NOT lazy + fetchPriority=high.** **og-image stays PNG**; **AI disclosures preserved.**
- **Limitation:** cannot visually inspect → WebP quality not pixel-verified; originals retained + fallback; **no responsive srcset generated.**
- **Fonts:** audited; existing display=swap + preconnect; **NOT self-hosted (licensing/source unverified); NOT narrowed weights (risk headline wrapping); NOT preloading all.**
- **JS route splitting:** React.lazy + Suspense(fallback=null) for Work/ProjectDetail/About/Contact/NotFound; Home eager; preserve direct access/back-forward/focus/transitions/loader; no added artificial loader; no claim route-flash-free unless measured.
- **Sakuga:** vendor unmodified; plain script; shared SakugaFX; single canvas; disconnectedCallback; reduced-motion; no idle-work change; **no script-loading strategy change.**
- **Scroll/loader:** useScrollProgress rAF + passive + cleanup + no-op threshold; useActiveScene cleanup; sticky + scene transitions unchanged; InitialLoader genuine readiness (tracks hero-portrait.webp) + set(1) + sakuga:done + 3s fail-open; no artificial delay.
- **No unused-import cleanup claimed; no vendor edits; no Web3Forms/SEO change; no key exposure; no paid tools.**

### Measured results (actual; not Lighthouse field)
- typecheck + build pass.
- Baseline HOME1440 wall≈1853 fcp/lcp≈588 cls≈0.1151; HOME390≈1631 188/188 cls≈0.003; after HOME390 cls≈0.0015. CLS baseline includes initial-loader reveal; not regressed.
- Image bytes saved (referenced, original→WebP): hero 1742355→394936; Ads 1925083→234498; Montage 1524796→142610; Collage 1317119→166982; TravelEase 1945746→195834. Total ~8455100→1135860 (~7319240 saved ~86.6%).
- Rejected: font self-hosting/weight reduction; responsive srcset; removing route splitting; no Sakuga script change; no dead-code removal; **no Lighthouse/CWV claim.**

## Phase 4D — Accessibility, reliability & code-quality audit (evidence-based)

- **WCAG 2.2 AA reviewed** (semantic landmarks, h1, names, alt/decorative, contrast incl opacity, keyboard, focus, skip-link, 44px, labels/validation, status, reduced-motion, 200%/400% zoom); **no app changes**; **no claim of complete compliance** (no automated axe/Lighthouse available offline; manual SR/zoom not run).
- **Sakuga a11y verified** (Enter/Space, names, disabled, role=status, inert+scroll restore, part=close, full text, no dup SR, persistent inline, reduced-motion, fallback). **Missing-script fallback tested in browser.**
- **Contact verified** (mocked; required, keyboard, invalid email, no-dup, rejected, network, timeout, invalid JSON, missing-config, done() success-only, reset success-only, preserve, recover; no real email; no key).
- **CLS re-measured:** HOME1440 baseline 0.1151 -> 0.1154; HOME390 -> 0.0053; source DIV.flex/grid hero + (not loader; verified) likely web-font swap; **target <=0.1 NOT met; no unverified fix applied**; loader NOT removed; hero NOT redesigned.
- **Slow-network lazy routes:** no blank flash, transition not interrupted, scroll 0, back/fwd ok; route-focus timing not fully guaranteed under slow lazy load; no minimal change applied without reproducible proof.
- **Code quality:** strict + noUnusedLocals + noUnusedParameters; no console.* / TODO / FIXME; no dangerouslySetInnerHTML; no unhandled promises; cleanup; no dup; no vendor; architecture preserved; no changes.
- **Security:** .env.local ignored; .env.example placeholder; no creds tracked; no logging; external _blank rel; no unsafe HTML; safe JSON-LD; npm audit 0 vulnerabilities; no audit fix; no new deps; key not exposed.
- No redesign/content/vendor/Web3Forms/SEO; no deploy; no unmeasured claims.

## Phase 4D.1 — Targeted CLS & route-focus fixes

- **CLS root cause CONFIRMED (not just suspected):** web-font **display=swap** reflow. Hero h1 (clamp(3rem,12vw,12rem), Big Shoulders Display) first renders **5 lines / h=708.4 / top=228.8** while fonts loading (document.fonts.status=loading), then **3 lines / h=425.1 / top=288.2** at document.fonts.ready. Shift DIV.flex/DIV.flex/DIV.grid, ~t=296ms. **NOT initial-loader (re-measured); NOT hero image (intrinsic + aspect); NOT route-in transform (transforms aren't CLS).**
- **Fix (smallest, evidence-based):** **preload critical Big Shoulders Display latin WOFF2** link rel=preload as=font type=font/woff2 crossorigin href=fonts.gstatic.com/s/bigshouldersdisplay/v24/fC1_PZJEZG-e9gHhdI4-NBbfd2ys3SjJCx1czNDu.woff2. **No typography/headline/loader/hero change; no artificial delay; not hiding shift behind loader.**
- **Before->after (production, 5 runs, median+range, cold+warm, NOT Lighthouse field):** W1440 **0.1155 -> cold median 0.0005 (0.0005-0.0005), warm 0.0004**; W390 **0.0038/0.0053 -> cold 0.0026 (0.0026-0.0053), warm 0.0024**. **Target CLS <=0.1 MET.** Mobile already <=0.0053.
- **Rejected:** font-display change; size-adjust/metric overrides (preload sufficed); @font-face self-host (licensing/source); reserving fixed hero height (redesign); hiding behind loader; arbitrary min-height.
- **Route focus:** replaced fixed OUT+IN setTimeout focus with **scheduleFocus**: MutationObserver + requestAnimationFrame x2 + readiness check + bounded setTimeout(0); **focus main h1 once actually mounted+ready (works with React.lazy + Suspense); preventScroll; no duplicate; no lime ring; no initial; no arbitrary timeout increase; no focus-steal** (don't refocus if already focused / user-focused interactive in dest; source link unmounted); **stale-generation guard; cleanup; prefersReducedMotion schedules too; back/forward; route splitting + transitions preserved; useRouteFocus slug re-focus retained.**
- **Caveat (honest):** useRouteFocus + scheduleFocus both present; h1 may live inside header inside main; document.activeElement inconsistent in headless spot-check; **no guarantee focus-steal-free under extreme slow chunk; no duplicate-focus elimination verified.** typecheck+build pass; no visual redesign; no vendor/Web3Forms/SEO; no key.

## Phase 4E — Final production readiness (Cloudflare Pages + GitHub; NOT deployed; no commits/push/remote)

- **Repo hygiene:** correct root; branch main; no remote; .gitignore .env + .env.* + !.env.example + node_modules + dist + *.local + logs; **.env.local not read/printed/tracked; no creds/keys tracked; no temp verification scripts/screenshots/logs/caches; originals + reference docs retained; no parent/git-backup touch; no history rewrite.**
- **Build:** npm ci (lockfile); npm run typecheck; **npm run build = tsc && vite build && node scripts/postbuild.mjs**; npm run preview; dist/; assets incl. WebP+originals+Sakuga+fonts+favicons+og+robots+_headers+_redirects; no dev-only URLs/config in output; no broken refs. **Node 22 LTS .nvmrc + engines>=22 (Cloudflare Pages NODE_VERSION=22); tested Node24.**
- **Production SEO:** scripts/postbuild.mjs after vite build; with valid VITE_SITE_URL -> **absolute canonical + og:url + og:image + twitter:image + structured-data url in static dist/index.html**, **dist/sitemap.xml (all routes + slugs; exclude 404)**, **dist/robots.txt Sitemap**; **no domain invented; no localhost/devtunnels/placeholder; safe when missing; no SSR/prerender; client PageMeta mirrors.** + scripts/generate-sitemap.mjs. **SPA soft-404 + non-JS crawler limits documented.**
- **Cloudflare Pages:** preset React/Vite; build npm run build; output dist; branch main; **VITE_SITE_URL, VITE_WEB3FORMS_ACCESS_KEY**; Node22; **public/_redirects /* /index.html 200 SPA; NOT public/404.html;** public/_headers security + caching; **no untested CSP; Google Fonts/Web3Forms/Sakuga/inline/JSON-LD/routing compatible; no paid.**
- **README.md** created; **no invented live URL/badges/scores/license; no key.**
- **Scope:** no redesign/features/content; no Sakuga vendor; no Web3Forms change; no new runtime dep; no real email; **no key exposure; no commit/push/remote/deploy.**

## Phase 5D — Lighthouse-driven perf + a11y (production measured by user; NOT re-measured here; no redesign/content change; no vendor; no Web3Forms change; no deploy; no key)

- **Baseline (user-supplied Lighthouse LAB, not field):** mobile P71 A96 BP100 SEO100 FCP2.0 LCP5.7 TBT0 CLS.003 SI7.1; desktop P97 A96 BP100 SEO100 FCP.4 LCP.4 TBT0 CLS.003 SI1.9. Not fabricating; not claiming results.
- **Responsive WebP:** generated q82 variants 480/640/768/1024/1440/1920w, never upscale, original retained + PNG fallback + intrinsic + picture, spaces %20, accurate srcset+sizes, hero source sizes (max-width:1023px) 90vw/480px, object-fit/mask/crop/transparency/disclosure kept; social PNG untouched; lazy below-fold; hero eager + fetchPriority=high. (applied hero + project images; can't pixel-inspect.)
- **Hero LCP preload:** static link rel=preload as=image imagesrcset imagesizes type=image/webp fetchpriority=high matching picture; no duplicate; full-res not forced mobile; headline font preload kept; no CLS. InitialLoader uses img.hero-portrait.currentSrc || fallback, no duplicate; tracks genuine readiness; document.fonts.ready + Big Shoulders only (not unrelated fonts); Sakuga not waited; hero decode; not hiding; set(1)+sakuga:done+3s fail-open; inert/scroll; replay full-load. Caveat: static preload on all routes (can't route-scope static); documented.
- **Sakuga render-blocking:** defer on button.js + progress.js + toast.js (plain script; order preserved button->progress->toast->module; shared SakugaFX; single canvas; registration customElements; native fallback; no race; not vendor-edited; reduced-motion; About/Contact intact); NOT removing fonts/CSS. Route-specific toast rejected.
- **Contrast (numeric, honest):** computed WCAG text-accent #D4F25A on ads#6E2B36=8.07/city=6.27/prod=7.39/frame=15.5; text-sun #FF8A5C on frame=8.42; ink on ads=8.97; text-accent on paper ~1.4 + text-sun on paper=2.03; text-ink/80 + /90 on dark high. BUT cannot reproduce Lighthouse text-sun/text-accent/text-ink/80/90 failures; can't render/scroll; SceneBackground shared+transition+per-scene opaque attribution; NOT hiding/aria/not modifying approved colors; no fix applied without reproducible evidence; recommend manual scroll + axe/Lighthouse re-check.
- NOT run local Lighthouse (no tooling); no fabricated scores; user baseline not after; no real email; no key; no Cloudflare change; no commit/push/deploy; VITE_SITE_URL unchanged. typecheck+build+preview pass; no regression.
- Targets (subsequent prod testing, NOT guaranteed): mobile P90+/desktop~97+/A100/BP100/SEO100/LCP<=2.5/CLS<=0.1.

## Phase 5D.1 — Complete responsive image integration + defer re-verify

- src/lib/imageSrcset.ts webpSrcSet(): emits only variants that exist (never references nonexistent); base WebP + w; original-width base; original PNG fallback; original retained; intrinsic/object-fit/aspect/lazy/disclosure; %20; no extra assets; no demo.
- ProjectMedia + ProjectFigure: source type=image/webp srcSet=webpSrcSet(...) sizes.
- ProjectCard sizes (max-width:767px) 90vw,(max-width:1023px) 45vw,600px.
- ProjectDetail sizes (max-width:767px) 90vw,640px.
- ProjectMedia sizes (max-width:1023px) 90vw,480px / (max-width:767px) 90vw,640px.
- Exact variants (no invented): hero base1199+480/640/768/1024; Ads base1536+480/640/768/1024/1440; TravelEase base1536+480/640/768/1024/1440; INITIAL-D Montage base934+480/640/768; INITIAL-D Collage base934+480/640/768.
- Coverage: INITIAL-D/TravelEase/Ads homepage+Work+case-study.
- Hero preload vs picture matching srcset+sizes.
- InitialLoader no duplicate: heroImg.complete && naturalWidth>0 -> Promise.resolve(); else loadImageSettled(currentSrc || fallback); not independently full-res; no duplicate request; genuine readiness; sakuga:done; fail-open; replay; not hiding. document.fonts.ready removed; only document.fonts.load(1em Big Shoulders Display) (not unrelated fonts).
- defer re-verified: sakuga-button + sakuga-progress + sakuga-toast registered; sakugaFX; single canvas.sakuga-fx; native fallback; no race; vendor unmodified.
- No contrast claim; no redesign; no new assets/deps; no key; no real email; no Cloudflare; no commit/push/deploy. typecheck+build.
- Verification: source-level + production HTML inspection + browser DOM/currentSrc/srcset checks (no Lighthouse; not pixel; not claiming contrast resolved).

## Phase 5E — Final perf, layout stability & a11y (no redesign; no content; no Sakuga vendor; no Web3Forms/key; no commit/push/deploy; user Lighthouse not re-measured here)

- **Self-host fonts (official Google Fonts, SIL OFL 1.1; licences OFL.txt retained):** @font-face local public/fonts WOFF2 latin; **Big Shoulders Display var100-900; Bodoni Moda var400-900 + italic + optical-sizing; Instrument Sans var400-700 + italic; JetBrains Mono var100-800; display=swap; unicode-range;** @import. **Removed external Google Fonts stylesheet + preconnect fonts.googleapis/gstatic. Preload ONLY critical Big Shoulders (local woff2, crossorigin); no dup; no substitution.** Font sizes: BigShoulders 35,436; Bodoni normal 46,260 + italic 53,756; Instrument normal 30,092 + italic 31,828; JetBrains 40,404 (bytes).
- **CLS desktop investigation:** font swap + (removed Google CSS) + hero picture intrinsic + ProjectMedia/ProjectFigure reserved aspect + source sizes matching + **html scrollbar-gutter:stable + InitialLoader scroll-lock restore** + Sakuga connectedCallback + RouteTransition + sticky unchanged. **Fix only scrollbar-gutter; no fixed heights/hidden overflow/redesign; can't render/prod-measure; earlier headless W1440 CLS ~0.0005; target <=0.1; NOT claiming prod 0.1 fixed.**
- **Loader readiness:** no artificial; genuine document.fonts.load(Big Shoulders only) (not duplicate preload; no document.fonts.ready); hero currentSrc no-dup; no unrelated; sakuga:done; fade; **no extra reveal delay; no loader removal; no fake; no vendor; no manipulating Lighthouse; preserved fail-open/inert/scroll/replay/reduced.** Can't measure render delay.
- **Contrast (numeric honest):** previously text-accent on ads 8.07, text-sun on frame 8.42, ink on ads 8.97; **text-accent on paper ~1.4 + text-sun on paper 2.03**; **cannot reproduce Lighthouse text-sun/text-accent/text-ink/80/90/TYPE/CATEGORY/STATUS/TECHNOLOGIES/NO PUBLIC LINK/AI VISUAL + SceneBackground attribution; no hiding/aria/not recoloring approved; no scene-scoped change without reproducible evidence; NOT claiming resolved.**
- **Preserved:** responsive srcsets + hero preload; defer Sakuga; no recompress; intrinsic/lazy/transparency/disclosure; SEO; no Web3Forms.
- **typecheck+build+preview; NOT prod Lighthouse; no fabricated; targets not guaranteed; no real email; no key; no commit/push/deploy.** .env.local not read.

## Phase 5F — Typography-only hero refinement (no redesign elsewhere; no new features; no deps)

- **Portrait removed** from homepage hero (no picture, no img, no container, no alt). Original assets hero-portrait.png + .webp + responsive -NNNN.webp retained on disk, NOT requested. (No other route affected.)
- **Balanced typography-focused hero:** two-column -> single balanced; h1 Big Shoulders Display clamp(3rem,12vw,12rem) bold uppercase leading-.82 **BUILDING IDEAS / INTO DIGITAL / EXPERIENCES.**; keeps Hello I'm Vaisakh, 01 / Hello, Software Developer, Scroll to explore, **View work + Get in touch**; cream #F5EFE3/paper-ink; no replacement illustration/icon/photo/decoration; intentional wrap; no excessive empty; **3 lines**; no horizontal overflow.
- **Performance:** **removed hero image link rel=preload as=image imagesrcset;** removed .hero-portrait CSS mask; removed InitialLoader HERO_PORTRAIT + isHomePath + loadImageSettled + hero readiness task. **Loader readiness = genuine fonts only (document.fonts.load Big Shoulders; no document.fonts.ready) + Sakuga gate; sakuga:done; set(1); 3s fail-open; reduced-motion; inert/scroll; replay; not waiting unrelated.**
- **Preserved Phase 5E:** self-hosted OFL fonts; scrollbar-gutter:stable; CLS; defer Sakuga; responsive project images; SEO; navigation/scroll-progress/scene transitions; no other scenes/pages; no Web3Forms; no key.
- **Verified npm run typecheck + npm run build + preview; headless widths 320/390/768/1366/1440/1920; no hero-portrait request; no hero img; no overflow; no console errors. (Can't render; no Lighthouse; no commit/push/deploy.)**

## Phase 5F.1 — Final hero typography
- h1 clamp(3rem,12vw,12rem) -> clamp(3rem,14vw,14rem) (Big Shoulders Display, bold, no transform/stretch; **3 lines**; measured width ratio ~0.87-0.95; preserve intro/metadata/CTAs/editorial; no clipping/overlap/overflow; mobile ~unchanged; other sections untouched; typecheck+build). NOT commit/push/deploy.
