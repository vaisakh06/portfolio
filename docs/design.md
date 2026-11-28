# Design

## 1. Design philosophy

A calm, minimalist approach to web design that prioritizes clarity and functionality. Good design stays out of the way and lets the work speak. The focus is on creating quiet, intuitive interfaces that make complex products feel simple and approachable.

Based on the original template's emphasis on "good design gets out of the way and lets the work speak" and the personal portfolio adaptation for a developer, the philosophy centers on showcasing technical expertise while maintaining a clean, professional presentation.

The scroll-driven direction does not replace that philosophy. It gives the calm editorial system a deliberate sequence, using scale, colour and pacing instead of decorative noise. Motion must clarify structure and never obstruct reading.

## 2. Colour palette

### Primary colours (observed from style-guide.md)

**Ink**
- #F5F0E6

**Paper**
- #F5EFE3

**Paper Ink**
- #1B1915

**Frame**
- #0D0C0A

### Accent colours (observed from style-guide.md)

**Accent**
- #D4F25A

**Alert**
- #FF6B57

**Sun**
- #FF8A5C

**Online**
- #5EE08F

**Scene Hello**
- #B9492B

**Scene Products**
- #2B3F96

**Scene City**
- #155A5E

**Scene Kind Words**
- #6E2B36

### Colour application (observed from screenshots)

**Scene backgrounds**
- Homepage: Warm background with green tint
- Notes: Dark charcoal/brown tone
- Ventures: Warm dark brown tone
- Work: Deep olive green tone

**Primary text**
- Warm ivory (visual observation)

**Accent usage**
- Bright lime for emphasis, labels and primary actions

**Interactive elements**
- Lime accent used for interactive elements and progress indicators

**Border treatment**
- Subtle borders with low visual contrast

**Visual contrast**
- Strong visual contrast between text and backgrounds
- Lime accent provides high visual contrast for calls-to-action

## 3. Typography

### Font families (observed from style-guide.md)

- **Display**: Big Shoulders Display
- **Serif**: Bodoni Moda
- **Body**: Instrument Sans
- **Mono**: JetBrains Mono

### Typography application (observed from screenshots)

**Bodoni Moda**
- Used for elegant serif typography in titles and editorial content
- Applied in article titles and expressive headings

**Big Shoulders Display**
- Bold, condensed typography for large page headings
- Used for compact navigation labels
- Strong contrast with body text

**Instrument Sans**
- Body text and descriptions
- Main copy for readability

**JetBrains Mono**
- Small metadata, dates and technical labels
- Compact information display

**Hierarchy and contrast**
- Oversized headings for emphasis
- Small uppercase labels for compact information
- Readable body text for main content
- Strong visual hierarchy through scale and weight

### Typography hierarchy (observed)

- H1: Large, bold display text
- H2: Section headers, medium weight
- H3: Subsection headers, medium weight
- H4-H6: Decreasing hierarchy levels

### Body text (observed/estimated)

- Main copy: Comfortable size with open line height for readability
- Regular body: Instrument Sans font family
- Emphasis: Italic for highlighting key points (observed in screenshots)

### Micro typography (observed)

- Numbers and stats: Featured with clear visibility
- Links: Distinguished with hover states and arrows
- Lists: Clean, horizontal layout for product listings

## 4. Spacing and layout system

### Layout structure (observed from homepage.md)

The site uses a vertical layout with clear section separation:
- Hero section at top with name and tagline
- Products section with featured projects grid
- Ventures section with company showcases
- Work section with case studies
- Notes section with articles
- Contact section at bottom

### Spacing approach (observed/estimated)

- Comfortable spacing between elements (observed)
- Consistent padding and margin usage (observed)
- Clear visual separation between sections (observed)

## 5. Navigation and footer

### Navigation (observed; adapted structure)

**Reference template (observed)**
- Compact top navigation
- Brand at the top left
- Navigation aligned to the top right
- In the reference, the brand acts as the Home link and the visible items are Work, Ventures, Notes and Contact

**Adapted structure for this portfolio**
- Initial navigation items: Home, Work, About and Contact
- Notes and Ventures are added only when those sections are ready
- Navigation must not depend on unfinished sections
- The brand remains a link home; an explicit Home item may also be shown
- Preserve the reference visual style: compact labels, top-right alignment, brand at top-left

**Footer (observed; template content)**
- Copyright notice with year
- Template location: Lisbon, Portugal
- Email address for contact
- Navigation links for all main sections
- Elsewhere section with template social media links (LinkedIn, Dribbble, X)
- Template section with documentation links
- Back to top link

## 6. Homepage Structure

The Home page is the primary scroll narrative; section 11 specifies the approved scroll sequence, scene treatment, pinning and progress behaviour.

### Hero section

**Purpose:** Initial landing with personal brand and value proposition

**Content structure:**
- Logo/Name with "Open for new projects" indicator
- Tagline "designingproducts"
- Scroll indicator
- Role tags: Product designer · Founder · Code lover
- Brief bio: "I design and build digital products, tools and the small companies behind them."

> Note: the strings above describe the reference template's structure and copy. They are placeholders to be replaced with original personal content; none of it is carried over.

### Personal portrait (Phase 2B.2)

- The hero integrates a personal portrait (`public/images/profile/hero-portrait.png`) into the right-hand column on desktop.
- The approved cream background, oversized headline, typography and introduction are preserved; the portrait does not alter them.
- The portrait is large and visually prominent; it is not placed in a card, circle or bordered container.
- The portrait bottom blends into the hero background via a subtle CSS gradient mask.
- Mobile: the portrait stacks below the headline within the hero.

### Homepage visual details (observed from screenshot)

**Overall layout**
- Inset, rounded content frame with near-black outer background
- Large centered hero title
- Small uppercase introductory label above the title
- Italic lime supporting words beneath the title
- Centered portrait occupying the lower hero area
- Short role description over the lower portrait area
- Bottom horizontal section navigation with a lime progress indicator

**Header**
- Brand at the top left with availability indicator beside it
- Navigation at the top right

**Bottom section navigation**
- Horizontal layout with clear visual hierarchy
- Lime progress indicator for scroll position

## 7. Contact page (`/contact`) — Phase 3C.1

- Replaces placeholder; **dark editorial** `#0D0C0A` + `#F5EFE3` + `#D4F25A`, **rounded outer frame** (scoped to `/contact`, other routes unchanged); Big Shoulders Display / Instrument Sans / JetBrains Mono; balanced 2-col desktop → stacked mobile; no cards/gradients/illustrations.
- **Left:** `GET IN TOUCH`; `LET'S BUILD / SOMETHING.`; supporting copy; **FIND ME ONLINE** verified `https://github.com/vaisakh06`, `https://www.linkedin.com/in/vaisakhtg`, `mailto:vaisakhtg30@gmail.com`; editorial links; external `_blank rel="noreferrer noopener"`; email `mailto`.
- **Right:** minimal accessible form `name`(name,`autocomplete=name`,req), `email`(email,`autocomplete=email`,req), `subject`(req), `message`(textarea,req); labels `<label for>`; placeholders (John Doe / john@example.com / What's on your mind? / Tell me a little about your idea...); understated borders; near-black/transparent inputs; **lime focus**; `SEND MESSAGE`.
- **Behaviour:** semantic `<form>`, `required`, `type=email`, `checkValidity`, `reportValidity`, accessible `role=alert` validation + `role=status aria-live` feedback; `onSubmit preventDefault`; **no Sakuga this phase**. (Phase 3C.1 state superseded by 3C.2 Web3Forms below.)
- **Header/footer:** integrate dark; readable nav; **active Contact (`aria-current=page`,`decoration-accent`)**; **Back to top `#top`** + footer links preserved; `:has(.contact-page)` scope; no horizontal overflow; WCAG AA; keyboard; reduced-motion; route transitions.
- **Preserved:** initial Sakuga loader, route transitions, homepage scroll-story/progress/portrait, Work, About, Sakuga About CTA, focus fix, routes; no new deps; **Sakuga vendor unmodified**. `useRouteFocus`.

## 7. Contact page — Phase 3C.2 (Web3Forms)

- **Reusable adapter `src/lib/contact.ts`:** native `fetch`, `POST https://api.web3forms.com/submit`, `Content-Type/Accept: application/json`, no extra backend/deps; body **`access_key`,`name`,`email`,`subject`,`message`,`from_name:"Vaisakh Portfolio"`,`replyto:<visitor email>`,`botcheck`**; checks **HTTP `res.ok` AND `success===true`**; typed `{ok:true}|{ok:false,reason:'not-configured'|'network'|'invalid-response'|'rejected'|'timeout',message}`; **network/invalid-JSON/timeout(`AbortController` 15s)**; missing key→`not-configured`. **Visitor email available for replies.**
- **Env:** key ONLY `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`; **never hardcoded/logged/returned/committed**; **`.env.local` gitignored** (`.env.*`+`*.local`,`!.env.example`); **`.env.example` `VITE_WEB3FORMS_ACCESS_KEY=`**; **Cloudflare Pages env var `VITE_WEB3FORMS_ACCESS_KEY` required in production**; **Vite exposes `VITE_*` in compiled frontend → publicly visible, not a hard secret.** Local `.env.local`. 
- **Form:** validate + **trim**; native + manual; labels preserved; **idle/submitting/success/error**; **disabled + `aria-disabled` while pending; no duplicate**; **`SENDING...`**; **success only on `success===true`**; **clear only after success (`form.reset`); preserve values on failure**; accessible errors + feedback; **removed "submission not configured"** when configured + fallback message when key missing. 
- **Spam:** Web3Forms-compatible **`botcheck` honeypot** (hidden, `tabIndex=-1`, `aria-hidden`, off-screen; value sent; non-empty=spam). 
- **Minor:** removed redundant **EMAIL label + highlighted duplicate email**; **one clean `mailto` email**; **GitHub + LinkedIn** kept; dark editorial preserved; **standard submit (no Sakuga/toast)**. 
- **Scope:** no paid services; **no real test emails** (mocked); no Sakuga submit; no vendor change; preserved loader/transitions/homepage/Work/About/footer/progress + Sakuga CTA; no new deps. 

## 7. Contact page — Phase 3C.3 (Sakuga submit + toast)

- **Official toast:** `https://sakuga-vfx.vercel.app/toast/toast.js` **unmodified** → `public/vendor/sakuga/toast.js`; **plain `<script>` in `index.html`, not `type="module"`**; reused installed skill; SKILL "Wire it in"/"Check it"; TS `sakuga-toast`,`duration`,`show(message)`,`hide()`,`part=toast/close`; **shared `window.SakugaFX`; single `canvas.sakuga-fx`; coexists with `button.js`+`progress.js`; no duplicated canvas/orphaned effects; vendor `disconnectedCallback`; reduced-motion `calm`.**
- **Sakuga submit:** standard button → official **`sakuga-button variant="primary" type="submit"`** (vendor `button.js` reused); vendor `type=submit`→`closest('form').requestSubmit()`; **native validation + React `onSubmit`; exactly ONE API request; `pendingRef` + `disabled` no duplicate**; original squash/impact-lettering/smoke/crystals/particles retained; **no artificial API delay; component NOT unmounted/reset before animation**; **dark `--sk-*`; `::part(button)`; typography**; no Sakuga on inputs.
- **States:** idle **SEND MESSAGE**; pending **SENDING...**; confirmed success **MESSAGE SENT**; failure **restore SEND MESSAGE + retry**.
- **`done()` ONLY on Web3Forms `success===true`** (`el.done()`); **NEVER on validation/network/rejected/timeout/missing config; no artificial delay.**
- **Toast:** ONE reusable `sakuga-toast`; **success → `show("Message sent successfully!")`; failure → `show("Couldn't send your message. Please try again.")`; NOT before API success**; **`duration="4"` (~4000ms)**; official **`part=close`/`hide()`**; **bottom-right desktop / responsive bottom-centred mobile; safe-area; viewport; hidden not blocking; no layout space; room for effects; `--sk-*`.**
- **Inline + a11y:** persistent inline feedback kept; **avoid duplicate SR announcements** (`role=status` inline + `aria-live="off"`, separate toast `role=status`); `role=alert` validation; keyboard submit; visible focus; reduced-motion.
- **Fallbacks:** native `<button type="submit">` if `sakuga-button` not defined (`customElements` + `whenDefined`); missing toast vendor→inline; missing button vendor→native; **inline error retained.** StrictMode; listener/ref/timer cleanup.
- **Preserve:** `src/lib/contact.ts` + Web3Forms; required/trim/email; honeypot; timeout/network; clear only after success; preserve on failure; missing-config; **no key exposure; no real test emails; no Sakuga loader/route change; homepage/Work/About + About Sakuga CTA + footer + scroll-progress unchanged; no redesign; no vendor mod; no new deps.**
- **Limitation:** canvas effect colours hardcoded in vendor `P`; `--sk-*` for supported only.
- **Phase 3C.4 toast text fix:** root cause = vendor `.toast{width:236px;white-space:nowrap}`,`.msg{overflow:hidden;text-overflow:ellipsis}`, host `236x56`,`.ic`/`.x flex:none` → "Message sent su...". Fix via exposed `part="toast"` (+host): `width:min(420px,calc(100vw-1.5rem))`,`::part(toast){width:100%;max-width:none;min-height:56px;height:auto;white-space:normal;text-overflow:clip;padding}`, host `height:auto;min-height:56px`, mobile bottom-centred + safe-area, **multiline wrap**, icon/close kept; **vendor NOT modified; no message shortening; 4s + original animations + close preserved.** **Limitation:** vendor `.msg` (`overflow:hidden;text-overflow:ellipsis`, not a `part`) can't be styled directly; widening `.toast` + inherited `white-space:normal` suffices here; `.ic`/`.msg` not exposed parts. 
## 7. Notes page

## 7. Notes page

### Layout structure (observed from notes.md and screenshot)

- Centered heading and description
- Small metadata label above the large condensed heading
- Featured article in a two-column card with rounded corners and generous spacing
- Illustration on the left and warm ivory content panel on the right
- Serif article title, sans-serif description, outlined category pills and lime action button

## 8. About page (`/about`) — Phase 3B

- Replaces placeholder; editorial on the **cream canvas**, **rounded outer frame**, existing typography (Big Shoulders Display oversized + Bodoni Moda + JetBrains Mono + Instrument Sans), subtle `border-paper-ink/12` dividers, generous spacing, **asymmetrical** composition; no generic cards, skill bars, percentages, or excessive icons; no scroll-story pinning or progress nav.
- **Introduction:** heading `CURIOUS BY NATURE. / BUILDER BY CHOICE.`; **reuses approved homepage About introduction verbatim**; framed as problem-solving, building useful applications, continuous learning; **no invented experience/expertise**. **Phase 3B.5: no portrait** (portrait, image container, border, caption removed; **unused portrait column removed; no replacement image/placeholder; `hero-portrait.png` asset NOT deleted; homepage portrait + homepage About scene NOT modified**); typography-led spacious editorial, heading more horizontal room + readable measure.
- **Education timeline (Phase 3B.5):** small label ACADEMIC JOURNEY, main EDUCATION; MCA 2025-2027 Expected Union Christian College Aluva currently pursuing; BCA completed SNGIST Arts & Science College North Paravoor; **duplicated COMPLETED/CURRENTLY PURSUING removed where communicated; no invented dates/grades; aligned, reduced whitespace.**
- **Capabilities (Phase 3B.5):** main heading MY TOOLKIT.; reuses src/content/skills.ts; all five groups + React/TS; **shared single Currently exploring · React · TypeScript** (not per-skill); balanced responsive grid + subtle order-paper-ink/12 dividers; no percentages/cards/icons; readability.
- **Capabilities:** reuses **`src/content/skills.ts`** (single source of truth; all five groups; **React & TypeScript “currently exploring”**); no duplicated skill data.
- **Closing:** `LET'S BUILD SOMETHING.` + **Get in touch → /contact** + verified **GitHub `https://github.com/vaisakh06`**.
- **Metadata:** project-/page-specific `PageMeta`; **route-change heading focus** (`useRouteFocus`); keyboard accessible; visible focus; WCAG AA on cream; responsive.
- **Unchanged:** homepage, Work pages, project data, Contact, **routing**, no new runtime dependencies.

#### 8.1 Phase 3B.2 — Sakuga VFX primary button (About "Get in touch" only)
- Official Sakuga skill installed (`npx skills add finktheartist/sakuga-vfx`, per SKILL.md "Wire it in"/"Check it"); **original `button.js` downloaded unmodified** → `public/vendor/sakuga/button.js`, loaded via **plain `<script src="/vendor/sakuga/button.js">` in `index.html` (not `type="module"`)**.
- **Only** the About-page **Get in touch** CTA replaced with **`<sakuga-button variant="primary" type="button">GET IN TOUCH</sakuga-button>`**; **GitHub unchanged**; nothing else Sakuga-enabled; no homepage/Work/Contact/pinning changes; **no added runtime dependency**; no vendor edits.
- **React Router preserved:** **ordinary `click`**; **React 19 + StrictMode**; React manages listener add/cleanup; **`el.done()` NOT called**; effects are on Sakuga's body-level canvas (not the element); **no duplicated canvas**.
- **Phase 3B.2.1 navigation timing / root cause:** CONFIRMED immediate `useNavigate('/contact')` **unmounts `<sakuga-button>` on click** (`disconnectedCallback` removes its tick) so the Sakuga `impact()` animation is lost; **standalone no-navigation test proves the full original animation plays**. FIX: **defer `navigate('/contact')` by `SAKUGA_NAV_DELAY_MS = 1050ms`** = shortest suitable after the main reaction; **`setTimeout` + `useRef` guard + `clearTimeout` cleanup**; **no duplicate navigation** on repeated clicks; **`prefers-reduced-motion` (`usePrefersReducedMotion`) → immediate**; custom-element-not-loaded → immediate; **no `done()`/`sakuga:done`**.
- **Animation timing (vendor `impact()`, unmodified):** inversion `.inv` **190ms**; squash→overshoot `sq.s.x` `.6→1.22` at `later(200)` + spring settle; hit effects `burst(.48)`, `shards(.95)`, 4×`puff(~.75-1.05)`, `sfx 'don'(1.05)`, `ticks(.45)`; `later(200)`→`donut(1.25)`,+`later(90)`→`donut(1.1)`,+`later(170)`→`donut(.95)`,+`shards`,`wob`; **no `done()`**. **Main reaction ~1.05s; complete incl. smoke-ring tail + recovery ~1.3s** (frame-stepped empirical: px `2748→25718→20625→21494→21698→14026→1707→0`, inversion on/off ~190ms, squash matrix→none ~1.1s). **Nav deferred to ~1.05s** = main reaction.
- **Stacking/clipping inspection (all ancestors):** host `isolation:isolate`,`overflow:visible`,`position:relative`, no transform/filter/`clip-path`/`contain`, `will-change:auto`; ancestors `overflow:visible`; **root `.mx-auto` `overflow-clip` + `rounded`**; **Sakuga canvas `position:fixed inset:0` appended to `document.body` (NOT inside `.overflow-clip`), `z-index:2147483000`, `pointer-events:none`, `aria-hidden`** → effects **not clipped, not blocked**, nothing higher. No ancestor stacking-context traps effects.
- **Palette vs official defaults:** official `VARS` `--sk-card#fff,--sk-ink#1d1a4a,--sk-dim#8580b0,--sk-soft#b8b3ff,--sk-pri#8f8df7,--sk-pri-ink#1d1a4a,--sk-acc#ff5fa8,--sk-track#c9cbe0,--sk-r15px,--sk-bw3.2px,--sk-sh6px 7px 0 var(--sk-soft),--sk-btn-sh,--sk-btn-line var(--sk-ink),--sk-alt-*,--sk-tick var(--sk-ink),--sk-fill var(--sk-acc),--sk-on-pri#fff`; official canvas `P` `{fill#ffffff,shade#b8b3ff,line#5a4fd8,accent#ff5fa8,ink#1d1a4a,sfx[#1d1a4a,#ffffff]}`. Ours overrides `--sk-card#1B1915,--sk-ink#F5EFE3,--sk-acc/--sk-pri#D4F25A,--sk-pri-ink#1B1915,--sk-on-pri#F5EFE3,--sk-btn-line#F5EFE3,--sk-sh,...`. **Effects use hardcoded `P`, not `--sk-ink`/`--sk-card`; canvas effect accent = vendor `#ff5fa8` (NOT `#D4F25A`) because `P.accent` is hardcoded & vendor can't be modified; `--sk-acc:#D4F25A` recolors `.ok`+focus.** All effects (ink `#1d1a4a`,fill `#ffffff`,shade `#b8b3ff`,line `#5a4fd8`,accent `#ff5fa8`,sfx dark+white) remain **clearly visible on cream `#F5EFE3`**. `--sk-tick`/`--sk-fill` harmless. **Limitation reported.**
- **Visual verification:** **official `.agents/skills/sakuga-vfx/look.mjs` frame-stepping** (`SakugaFX.paused`/`advance`) produces a 9-frame sheet (`sheet.png`, no script errors); numeric canvas inspection confirms inversion class, squash/overshoot transform, non-transparent pixels over time; temp test page + sheet removed; **no vendor edits**.
- **Appearance via supported `--sk-*`:** `--sk-card #1B1915`, `--sk-ink #F5EFE3`, `--sk-acc/--sk-pri #D4F25A`, `--sk-pri-ink #1B1915`, `--sk-btn-line`, `--sk-sh/--sk-btn-sh`, `--sk-tick/--sk-fill`; **JetBrains Mono** via exposed `part="button"` (`::part(button)`); Sakuga effects retained.
- **Accessibility:** real inner `<button type="button">`; keyboard (Enter/Space); visible focus (vendor + `::part(button):focus-visible`); **reduced motion** (vendor `prefers-reduced-motion`, state still changes); **effects canvas `pointer-events:none`, `aria-hidden`**; **fallback** `sakuga-button:not(:defined)` pill + `onClick` still navigates if vendor fails; mobile; no horizontal overflow.
- **TypeScript:** `sakuga-button` `IntrinsicElements` declaration.
- **Styling limitation:** vendor `.btn` hardcodes font-family/italic/weight/padding in shadow CSS; typography matched via exposed `part="button"` (not a `--sk-*`); Sakuga keeps its own border/shadow/impact-invert frame; effects palette accent `--sk-acc`, rest ink/paper per Sakuga rules.

### 8.2.1 Phase 3B.3.1 — Page transition & footer refinement
- **Removed black shutter curtain + lime hairline** (`.route-curtain`,`.route-curtain__edge`); **no `main`/wrapper `transform` animation**; **no `html{overflow-x}` regression**. 
- **Subtle premium editorial two-phase transition** total **~440ms (400–500ms)**: **OUT 200ms** (current page `opacity→0`, stays mounted) → **route swap + scroll-top** → **IN 240ms** (`opacity→1` + **12px upward**, `route-in`, `to` has no `transform` so none remains); no blank frames / background flashes / abrupt changes / layout shifts; no overlay; consistent all routes; **no curtain**. 
- **`<Routes location={displayLocation}>`** (`App.tsx` `AppRoutes` + `RouteTransition renderRoutes`) keeps **outgoing mounted & faded before destination revealed**; real `<BrowserRouter>`, `<Outlet>`; route URLs unchanged; no link interception → **native + modifier + external + keyboard + back/forward**; rapid safe generation; cleanup; no duplicate listeners; no initial animation; `history.scrollRestoration='manual'`; scroll-top + route `<h1>` focus after reveal; **Sakuga still completes before transition**; **no `done()`**; **vendor unmodified**; **reduced motion instant**; no extra deps. 
- **Root cause of footer/progress issue (confirmed):** Phase 3B.3 `main#main-content{animation:...transform}` + `.route-curtain` + `.scroll-story isolation` + `.mx-auto overflow-clip` created a **containing block + stacking context** for `.scroll-progress{position:fixed}` and no footer clearance; **`position:fixed` was re-parented**; plus **`.route-curtain__edge` lime hairline + diamond at `left:100%`**. **Not arbitrary z-index.** 
- **Fix:** **no transform/filter/will-change/overlay on `.route-transition`/`.mx-auto`/`main`/`.scroll-story`** (`progressInsideTransformed=false`); progress `position:fixed`,`z-index:30`, correct `bottom`; **`.scroll-progress` `data-visible=false` `opacity:0` `visibility:hidden` `pointer-events:none` + `inert` + `aria-hidden`**; **fade out 350ms as `<footer>` intersects (IntersectionObserver), restores scrolling back**; **hidden can't keyboard-focus or intercept**; **no unwanted green square** (hairline removed); **lime line + diamond preserved**; **progress 100% at story end**; **no `.scroll-progress` on other routes**; `SiteFooter` + `Back to top ↑ (#top)` + links untouched.

### 8.2.2 Phase 3B.3.2 — Unwanted heading focus outline fix
- **Confirmed root cause:** `RouteTransition` (`useLayoutEffect` keyed on `location`, `setTimeout`→`<main h1>.focus({preventScroll})`) ran on initial mount because a **`firstRender` boolean guard is NOT robust under React 19 `<StrictMode>`** (effects setup→cleanup→setup double-invoke; `firstRender` already `false` on the 2nd run) → on **homepage initial load + browser refresh** it scheduled + focused `<main h1 id="home-hero-title">`, and global **`:focus-visible { outline: 2px solid var(--color-accent) /*lime*/; outline-offset:3px }`** drew a lime rectangular outline; clicking elsewhere moves focus + clears it. On Work/About/`/work/:slug`, `useRouteFocus` (also mount + `resetKey` effect) had the same initial-focus issue. 
- **Fix (two parts):** 
  1. **No unnecessary automatic focus on initial load + refresh:** `RouteTransition` uses **`lastKey` (not `firstRender` boolean)** keyed to `location.key ?? pathname`, `lastKey.current===locationKey`→no-op (covers initial, refresh, StrictMode re-invoke, unrelated re-render); no `scrollTo`/no focus/no `setPhase` on initial; `useRouteFocus` uses keyed `lastResetKey` skipping mount + StrictMode, only re-focusing when `resetKey` (e.g. slug) actually changes after mount. 
  2. **No decorative outline on non-interactive programmatic focus:** targeted CSS `:where(h1,h2,h3,h4,h5,h6,main,section,article,div)[tabindex="-1"]:focus-visible/:focus { outline:none }`. 
- **Preserved:** accessible **programmatic `<main h1>` focus on INTERNAL route navigation + back/forward + keyboard activation** (focus retained, `tabindex=-1`, `preventScroll`, `aria`; no outline on the heading); **`useRouteFocus` slug re-focus**; **visible keyboard focus (`:focus-visible` accent, 2px solid + offset) on interactive links/buttons/form controls/skip-link/`[tabindex>=0]`**; **NOT globally disabling outlines**; `:focus-visible` unchanged for interactives. 
- **Unaffected:** recently fixed transitions, footer, scroll-progress, **Sakuga** (unchanged, still completes before transition); no page redesign; no content; no routing; no deps. **All routes checked** (`/`,`/work`,`/work/:slug`,`/about`,`/contact`,404): no initial outline.

### 8.2 Phase 3B.3 — Global cinematic page transitions
- Reusable `RouteTransition` (`src/components/layout/RouteTransition.tsx`) global, rendered once in `RootLayout` (outside `.mx-auto overflow-clip`, fixed; **pointer-events:none always**); **no router changes**, **no route URL changes**, **no homepage/Work/Contact/scene/pinning/scroll-progress/content changes**, **no new deps**.
- **Cinematic vertical curtain:** outgoing fade + dark curtain covers, route swaps under cover, curtain **reveals upward** + **subtle content entrance**; **near-black `#0D0C0A`, ivory `#F5EFE3`, lime `#D4F25A` hairline**; **rounded frame intact**; no branding/spinners/loading; **CSS transforms + opacity**. **Cover 320ms + reveal 420ms; total ~740ms (650–850ms target).**
- **Keyed off React Router `useLocation`** (`key`/`pathname`); applies to Home/Work/Work+Contact/About/`/work/:slug`/404 + **all internal `<Link>`/`<NavLink>`**; **NOT intercepting native links** → **native link semantics, modifier clicks, external links, `_blank`, keyboard preserved**; no scroll hijacking.
- **Browser back/forward supported** (`useLocation` + `history.scrollRestoration='manual'`, restored on unmount).
- **No initial-load animation** (`firstRender` guard).
- **Rapid navigation safe:** generation token + `clearTimeout`, stale ignored, latest wins, no duplicate listeners; **no leftover invisible overlay** (`pointer-events:none`, ends `idle`); no layout shift / horizontal overflow (`html overflow-x:clip`); no memory leaks (cleanup; `history.scrollRestoration` restored).
- **Scroll + focus coordination:** scroll top while covered; route heading focus (`<main h1>`,`tabindex=-1`,`preventScroll`) as reveal begins; coordinated with `ScrollToTop` + `useRouteFocus`.
- **Sakuga compatibility:** **Sakuga reaction finishes first** (its own 1050ms before `navigate('/contact')`); transition triggers only on resulting location change; **no redundant delay**; **no `done()`**; **vendor `button.js` unmodified**; `.route-curtain z-index:9998` **below** Sakuga canvas; `canvas.sakuga-fx pointer-events:none`; About Get in touch + GitHub unchanged.
- **Reduced motion:** `usePrefersReducedMotion` + `@media (prefers-reduced-motion:reduce)` → **no curtain/entrance, instant navigation**, progress/scroll unaffected; **Sakuga navigates immediately in reduced mode.**
- **Styling limitation:** `useLayoutEffect` covers before paint (no flash) + reveal, but on plain `<BrowserRouter>` a two-phase *block* (fully cover THEN navigate) isn't used; route swaps under curtain. (Honest; no claim of outgoing-pixel snapshot.)

## 8.3 Phase 3B.4 — Sakuga initial loading experience
- **Reusable `InitialLoader`** (`src/components/layout/InitialLoader.tsx`) rendered once in `<App>` (sibling of `<RouteTransition>`, inside `<BrowserRouter>`, **outside `.mx-auto`**; not a router route; **no extra dep**); **separate from** homepage `.scroll-progress`.
- **Official Sakuga:** `https://sakuga-vfx.vercel.app/progress/progress.js` **unmodified** → **`public/vendor/sakuga/progress.js`**; **plain `<script src="/vendor/sakuga/progress.js">` in `index.html` (not `type="module"`)**; reuses installed **`.agents/skills/sakuga-vfx/`** (SKILL.md "Wire it in"/"Check it"); `<sakuga-progress label="Loading portfolio" aria-label="Loading portfolio">` (**no `demo`**); **`set(n)` `reset()` `sakuga:done`**; **TS `sakuga-progress` + `SakugaProgressElement`** declarations; **shared `window.SakugaFX`, single `canvas.sakuga-fx`, no conflicts**; coexists with **Sakuga button `button.js`**; vendor `disconnectedCallback` cleans layer; reduced-motion `calm`; **unmodified vendor**. 
- **Plays on EVERY full document load incl. normal + hard refresh + new tab + direct route entry; sessionStorage restriction REMOVED; NOT on React Router navigation; no reduced-motion when preferred.**
- **Sakuga completion reaction allowed to finish even when essential assets are cached** (genuine set(1) -> vendor eases p -> sakuga:done + completion reaction; no fake increments/artificial delays; no artificial minimum).
- **Design:** full-viewport **`#0D0C0A`, `#F5EFE3`, `#D4F25A`**; `VAISAKH` top-left; `PORTFOLIO / 2026` top-right; **Big Shoulders Display `GETTING THINGS READY.`**; **JetBrains Mono**; centred `<sakuga-progress>` beneath; width **clamp(280px,78vw,350px)**; **space for clouds/particles/ground/percentage**; **supported `--sk-*` only**; minimal editorial; `role=status`, `aria-live`, `aria-label`, `.sr-only`; no horizontal overflow/layout shift. 
- **Real readiness (not fake):** `document.fonts.ready` + `document.fonts.load` required fonts; **hero `/images/profile/hero-portrait.png` on Home**; essential only; **not all/lazy project images**; genuine progress **`set(n)` 0..1** (completed/total; `set(1)` when essentials finish); **no random/artificial progress; no artificial minimum; no `demo`**. 
- **Exit:** `sakuga:done` listener → **short opacity fade `data-leaving` ~380ms** → reveal; **no artificial delay; if already ready skip**; **no focus steal**. 
- **Reliability:** **bounded fail-open `setTimeout` ~3000ms**; **failed image `onerror`→resolve; font failure `allSettled`/`catch`; missing vendor (`customElements.get`)→skip+dismiss; missing `sakuga:done`→fail-open + `!sakugaReady` dismiss; `set()` try/catch**; **`cancelled`,`dismissed`; clear timers; remove listeners; restore `overflow`; remove `inert`. Phase 3B.4.1 StrictMode root cause + fix: React19 `<StrictMode>` setup->cleanup->setup; previously `started` gate + `cancelled=true` in cleanup -> 2nd setup early-return, no re-`cancelled=false`, no re-schedule, first `cancelled` made `bump`/`set(1)`/`sakuga:done`->`dismiss` no-op + `failOpen` `clearTimeout` -> stuck 0%, no effects, no dismiss; FIX no `started`, always (re)run with fresh local `cancelled=false`, cleanup scoped per invocation, re-schedule `failOpen`, independent 3s fail-open; StrictMode-safe; verified `npm run dev` + prod.**; reduced motion bypass (+ runtime); restore scroll/interaction immediately. 
- **Scroll/interaction:** scroll lock `html/body overflow:hidden` + **`inert` on `.mx-auto`** restored; loader `pointer-events`; `canvas.sakuga-fx pointer-events:none`; no `z-index` hack needed beyond loader above content. 
- **Preserved:** route transitions, scroll-story, sticky, footer, Back-to-top, `.scroll-progress`, **Sakuga About CTA**, **Phase 3B.3.2 heading-focus**, routes/content/design; no Contact form; **no new runtime dep**; **vendor unmodified**. 
- **Customisations:** `--sk-card/--sk-ink/--sk-acc/--sk-pri/--sk-pri-ink/--sk-on-pri/--sk-track/--sk-soft/--sk-tick/--sk-fill` (+ `--sk-line` harmless); **hardcoded canvas `P` effects + `sfx` colours NOT recolourable (vendor); reported, not modified.** 

## 8. Ventures page

### Layout structure (observed from ventures.md and screenshot)

- Centered heading and description
- Four-column statistics row with a subtle top divider
- Large product cards with rounded borders and generous spacing
- Product information on one side and product imagery on the other
- Strong contrast between large product titles and smaller metadata

## 9. Work page

### Layout structure (observed from work.md and screenshot)

- Centered heading and description
- Rounded category filter pills beneath the introduction, with visual distinction
- Project entries use a two-column image-and-content layout with consistent spacing and visual hierarchy
- Large project imagery on one side, project information on the other
- Serif project titles and compact metadata labels

### Text-only project card direction (design guidance, not observed in screenshots)

Some projects will not have screenshots. These cards should look intentional rather than unfinished.

- Keep the same rounded card language, border treatment and spacing used by image cards.
- Create visual interest with typography rather than imagery:
  - Project title in the serif face
  - A small category or status label in mono/uppercase
  - Technology tags shown as outlined pills
  - A short description in Instrument Sans at readable size
- Use the lime accent sparingly for the primary action (e.g. "View project") and for tag emphasis.
- Do not render empty image frames, grey placeholder boxes or screenshot-dependent styling.
- Maintain consistent card heights and alignment within the grid using content structure, not fixed image dimensions.
- These details are guidance only and require design review once implemented.

### 9.1 Implemented Work index & project detail pages (Phase 3A)

- **`/work`** (replaces placeholder): cream canvas, oversized Big Shoulders Display `SELECTED WORK`, Bodoni Moda project titles, JetBrains Mono metadata; **all projects rendered dynamically from `src/content/projects.ts`**; each entry shows chapter number, category, title, name, summary, project type/status, real imagery, and a **View case study** link; editorial layout, not generic dashboard cards. No pinning.
- **`/work/:slug`** reusable `ProjectDetailPage` (`initial-d`, `travelease`, `ads-venture`): project overview, status, technologies, implemented features (`verifiedFunctionality`), modules (`implementedModules`), showcase images (`screenshots`), limitations/notes, available repository links (`links.github` / `links.liveDemo`, only when present); **AI-generated concept image disclosure preserved**; no invented features/screenshots/deployment/technical details; **no pinning**; back-to-work + next-project navigation; project-specific `PageMeta` title/description.
#### 9.1.1 Phase 3A.1 visual refinement
- **Work index:** consistent **landscape** media frames (`aspect-[3/2]`) + `object-contain` (no stretch/crop; resolves INITIAL-D portrait vertical whitespace); complete originals retained on case studies; **project name = primary heading (Bodoni Moda), descriptive title secondary**; AI disclosure visible.
- **Detail:** project **name oversized Bodoni Moda**, descriptive title beneath; **duplicated name removed** (e.g. TravelEase); leading name stripped from title; **single-image showcase larger + centred** (no empty second column); INITIAL-D two-image showcase kept; limitations professional + concise, **all material disclosures kept**; unnecessary **“Not specified” metadata omitted**; `locationFocus`/`designDirection` not shown when unspecified. Factual data unchanged.
- **Invalid slug** renders the existing `NotFoundPage`.
- **Route-change heading focus** reusable `useRouteFocus` hook focuses `<main h1>` (tabindex=-1) on route/slug change; reuses `ScrollToTop`; keyboard accessible; visible focus; WCAG AA on cream.

## 10. Reusable component guidelines

### Common component patterns (observed)

- Navigation: consistent styling across pages, with items added as sections ship
- Footer: Identical structure with copyright, location, contact
- Cards: reusable layout with rounded corners; both image-and-content and text-only variants

### Technical implementation (estimated)

- TypeScript with proper interfaces for all components
- Tailwind CSS utility-first approach
- Component-based architecture with data-driven patterns

## 11. Scroll-driven experience

### 11.1 Direction and relationship to the reference

The portfolio should follow the reference website's visual language and scroll-story model closely:

- An inset, near-black frame containing a warm editorial canvas.
- Oversized condensed display typography with serif accents.
- Full-screen scenes that behave like chapters.
- Restrained motion and colour changes that mark transitions.
- A persistent sense of progress through the page.
- Project imagery presented as large, confident compositions.

This is an adaptation, not a copy. The existing palette, fonts, content and routes remain authoritative. The scroll story applies primarily to the Home page; other pages inherit the same visual language without forcing a pinned narrative.

### 11.2 Narrative sequence

The Home scroll story uses only existing launch content:

1. **Hello / identity** — name, role, availability, short introduction and scroll cue.
2. **Selected work** — a chapter for each of INITIAL-D, TravelEase and Ads Venture.
3. **About and capabilities** — personal narrative, education and focus, grouped skills and availability.
4. **Contact close** — oversized invitation and a link or email action leading to the existing Contact page.

No new sections or pages are introduced. Notes and Ventures remain outside the launch Home story until those sections ship.

### 11.3 Full-screen scenes

- The hero, selected-work introduction, each project chapter, the About/capabilities section and the Contact close use at least `100svh` on large screens.
- Content sits inside the same inset frame; section padding scales with the viewport.
- Each scene has a chapter label, an oversized heading and a short supporting line; body copy stays at a readable measure.
- Do not force every section to full height on short or mobile viewports. Allow natural height where content would otherwise be cramped.
- Avoid empty viewport-height sections; every full-screen scene must contain meaningful content.

### 11.4 Pinned sections

- Use pinning selectively, primarily for desktop project chapters. The project visual can remain sticky while the title, metadata and description scroll past it; once the chapter ends, the page continues normally.
- The selected-work introduction may use a short pinned transition. About and Contact should not be pinned.
- Pinning must use normal document scroll. Never hijack the wheel, keyboard or touch gestures.
- Keep the pinned distance to roughly one viewport or less beyond what is needed to read the content. Do not create long empty scroll runways.
- On tablet and mobile, replace pinning with a stacked editorial layout.

### 11.5 Background colour transitions

- Each scene declares a background and text colour from the approved palette.
- Background colour changes as a scene becomes active, using a slow crossfade rather than an abrupt swap.
- Proposed scene script:
  - Hello: Paper `#F5EFE3` with Paper Ink `#1B1915`.
  - Selected-work introduction: Scene Products `#2B3F96` with Ink `#F5F0E6`.
  - INITIAL-D chapter: Frame `#0D0C0A` with Ink `#F5F0E6`; Sun `#FF8A5C` may support the project's motorsport tone.
  - TravelEase chapter: Scene City `#155A5E` with Ink `#F5F0E6`.
  - Ads Venture chapter: Scene Kind Words `#6E2B36` with Ink `#F5F0E6`.
  - About and capabilities: Scene Hello `#B9492B` with Ink `#F5F0E6`.
  - Contact close: Frame `#0D0C0A` with Ink `#F5F0E6`; Accent `#D4F25A` for the primary action.
- Text, borders and controls must meet contrast in every scene. Never animate through an unreadable colour combination.
- Lime accent is reserved for labels, progress, focus and actions.
- Scene colours are portfolio presentation choices, not claims about each project's own interface.

### 11.6 Typography at scroll scale

- **Display:** Big Shoulders Display for hero and section headings; uppercase, tight leading and slightly negative tracking. Hero type may reach `clamp(4rem, 14vw, 13rem)`; section headings may reach `clamp(3rem, 9vw, 9rem)`.
- **Serif:** Bodoni Moda for project titles and key italic phrases; project titles may reach `clamp(2.5rem, 6vw, 6rem)`.
- **Body:** Instrument Sans at approximately `1rem` to `1.25rem`, with a line height of `1.5` to `1.7` and a maximum measure of about `65ch`.
- **Mono:** JetBrains Mono for chapter numbers, metadata, progress labels and technology labels; small uppercase sizes with generous letter spacing.
- Avoid stacking multiple oversized headings in one viewport. The scene needs breathing room.
- Keep the DOM reading order logical even when the visual layout alternates sides.

### 11.7 Project showcase treatment

- Each project receives a chapter numbered `01`, `02` and `03`.
- Use the project's AI-generated showcase image at large scale, with a visible label or adjacent note that it is an AI-generated visual concept, not an actual application screenshot.
- If a project has no image, use the documented text-only card treatment; do not invent or download media.
- Alternate the composition: image left/text right, then image right/text left, then a full-bleed image with overlaid metadata, while keeping text readable.
- Show the project name, title, category, status, a short summary and a restrained technology list. Do not fabricate links, metrics or outcomes.
- Use the serif face for the project title and mono type for metadata.
- On mobile, place the image first, then the content. Never require hover to reveal information.
- Project chapters are data-driven from the project content module; design does not hardcode project content.

### 11.8 Distinctive About, capabilities and Contact sections

- **About:** an editorial split with an oversized personal statement, short narrative and availability line. A portrait is optional; if no portrait exists, use typography and the frame rather than a placeholder portrait.
- **Capabilities:** full-width list rows separated by thin rules. Use display or serif type for the group name, sans/mono type for the skills and index numbers, and a lime hover/focus state. Avoid a dense card grid.
- **Contact:** a full-screen closing scene with a large "Let's talk" statement, short availability line, primary email/action and a link to the Contact page. Do not duplicate the full form here if the Contact route owns it.
- These sections must feel distinct through composition and background, not by adding new content.

### 11.9 Scroll progress indicator

- The Home page uses a bottom section navigation with a lime progress line, following the reference.
- It lists the existing chapters (Hello, Work, About, Contact) and marks the active chapter.
- The progress line reflects overall Home scroll position; active labels reflect the section currently in view.
- Desktop: fixed inside the content frame with compact labels. Mobile: condensed, with safe-area padding and no overlap with content.
- Progress is not the only way to navigate; the main header remains available.
- The indicator must be keyboard accessible when it contains links and must not rely on colour alone.

#### 11.9a Implemented scroll progress navigation (Phase 2D)

- Reusable `ScrollProgress` component (`src/components/story/ScrollProgress.tsx`) + `useScrollProgress` hook (`src/hooks/useScrollProgress.ts`); rendered on the Home page only, persistent fixed bottom.
- Chapters: **HELLO → #hello, WORK → #work-intro, ABOUT → #about, CONTACT → #contact**; all three project chapters (INITIAL-D, TravelEase, Ads Venture) plus the selected-work introduction count as **WORK**.
- Thin horizontal track + **lime (#D4F25A) progress line** + **diamond-shaped indicator**; line `scaleX` reflects overall Home story scroll position (0 at story start, 1 at story end); updates continuously during native scrolling via `requestAnimationFrame`.
- Active chapter highlighted with `aria-current="location"` **and** non-colour cues (weight + underline); keyboard accessible with visible `:focus-visible`; anchors are native (no scroll hijacking); `scroll-margin`/`scroll-padding` keep targets clear of the nav.
- **Contrast adaptation:** foreground, track and scrim switch between light/dark (`data-on-light`) based on the active scene's background luminance; lime accent constant; reserved bottom padding prevents obscuring content; mobile condensed with safe-area inset.
- **Reduced motion:** no scroll-linked scrubbing transitions; smooth scroll disabled; nav and progress remain functional; pinning already disabled under reduced motion; responds to `prefers-reduced-motion` changes at runtime.
- **Scene transition reliability:** full-page screenshot bleeding is a capture artifact of the single shared background layer + frozen in-progress crossfade; a real transient defect (incoming text on the neighbouring scene's colour) was verified and fixed by giving each non-pinned scene an opaque background in its approved colour; smooth 700 ms transitions, approved scene colours and project pinning are preserved.

### 11.10 Responsive behaviour

- **Desktop (1024px and wider, with sufficient height):** full-screen scenes, sticky project visuals and the bottom progress navigation.
- **Tablet (768px–1023px):** full-screen scenes where they fit, shortened or removed pinning, stacked project layouts and a compact progress navigation.
- **Mobile (below 768px):** natural vertical flow, no pinning or horizontal scroll, images full width, type scaled down and the progress navigation minimised. Reserve `100svh` for the hero and Contact close.
- Use `svh` and `dvh` carefully around mobile browser chrome; do not trap content behind fixed UI.
- Touch targets should be at least `44 x 44px`; no hover-dependent information; test portrait and landscape.

### 11.11 Motion and reduced motion

- Motion character: slow, confident and restrained. No bounce, spin or decorative parallax; transitions should clarify chapter changes.
- Default transitions: approximately `500ms` to `800ms` for background and opacity changes, shorter for small UI feedback.
- Content must be visible by default. Scroll effects are enhancements and must never gate access to text, links or forms.
- Under `prefers-reduced-motion: reduce`: disable pinning, parallax, scroll-linked scrubbing and smooth scrolling; use static scene backgrounds and instant or very short fades; keep all content in normal document flow; keep the progress indicator functional.
- Respond if the preference changes at runtime.
- Never hijack scroll or intercept wheel, touch or keyboard scrolling.
- Ensure focus is not moved unexpectedly during section changes and headings remain in logical order.
- Approved initial implementation approach: native CSS (including sticky positioning and optional scroll-driven animation), IntersectionObserver and `requestAnimationFrame`, with no animation library for the MVP.

## 12. Pending visual verification

The following visual aspects cannot be verified from the available screenshots:

**Interactive elements**
- Hover states on buttons and navigation
- Micro-interactions outside the scroll story
- Exact timing, easing and distance of scroll transitions

**Responsive design**
- Exact breakpoint tuning
- Breakpoint behaviour and navigation collapse
- Touch interaction patterns

**Advanced features**
- Scroll performance on low-end devices
- Progress indicator behaviour across browsers
- Image lazy loading behaviour

The scroll-driven direction itself is specified in section 11. What remains is implementation tuning and device/browser verification rather than an unresolved design decision.

## 13. Personal Developer Portfolio Adaptation

**Adapted from Thomas Brandon template:

- Replaced template name with personal portfolio name
- Changed mission statement to "designing digital experiences"
- Adapted ventures to show developer tools and projects
- Modified work examples for technical showcase
- Adapted call-to-action language for developer opportunities
- Maintained calm, minimalist design philosophy
- Adopted the reference's scroll-story pacing, full-screen scenes, selective pinned project chapters and progress indicator

**Key adaptations**:
- Portfolio focuses on technical skills and development experience
- Projects showcase technical capabilities and tools
- Ventures represent personal developer tools and libraries
- Notes section for technical insights and tutorials
- Contact focused on developer opportunities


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
