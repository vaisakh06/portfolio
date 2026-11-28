# Personal Developer Portfolio — Requirements

## 1. Project overview

A personal portfolio website for a student developer, used to present professional identity, software and AI projects, developer tools, and written notes. Visually inspired by the calm, editorial style of the Thomas Brandon Webflow template, but populated entirely with original personal content.

The site's primary purpose is to help recruiters, hiring managers, collaborators and peers quickly understand who the developer is, what they can build, and how to get in touch. A secondary purpose is to demonstrate engineering ability through the portfolio itself.

### Status of this document
- This document defines requirements and scope. Architecture, hosting and technology details are recorded in `architecture.md`.
- Items marked **TBD** are genuinely undecided.

### Confirmed scope decisions
- Initial project showcase: three launch projects — INITIAL-D, TravelEase and Ads Venture.
- Project media: each project may have an optional screenshot/image; text-only presentation must also look intentional and good.
- AI portfolio assistant: **post-launch**; excluded from the initial MVP.
- Developer tools: a mixture of in-browser utilities and links to external tools.
- Contact: a functional contact form is **required for launch**.
- Frontend direction: React + TypeScript with Tailwind CSS.

## 2. Goals and objectives

### Goals
1. Present a clear, credible professional identity and skill set.
2. Showcase three real software and AI projects with evidence (descriptions, technologies, and screenshots or links where available).
3. Provide a low-friction way for visitors to explore work and contact the developer.
4. Demonstrate technical capability through the quality of the site itself.
5. Publish technical writing that reinforces practical expertise.
6. (Post-launch) Offer an AI assistant that helps visitors find relevant information quickly.

### Objectives (measurable, launch-level)
- A visitor can understand the developer's focus within ~10 seconds on the home page.
- A visitor can reach any project detail page in at most two clicks from the home page.
- Every listed project exposes its technology stack and a GitHub or live link where available.
- The site is usable and legible on mobile, tablet and desktop.
- Pages meet agreed performance and accessibility targets (see sections 6 and 8).

### Non-goals
- Building a personal brand agency site.
- Supporting user accounts, comments or community features at launch.
- Being a comprehensive blog platform or CMS product.

## 3. Target users

### Primary
- Recruiters and hiring managers screening candidates.
- Technical interviewers reviewing evidence of skills.
- Potential collaborators and clients.
- Other developers looking for tools or articles.

### Secondary
- Career advisors, mentors and academic staff.
- Conference or community organisers.
- Curious visitors arriving from social or search.

### User needs
- Fast assessment of skills, projects and credibility.
- Easy navigation to relevant work.
- Clear, honest descriptions rather than marketing claims.
- Reliable contact method.
- Accessible content on any device.

## 4. Functional requirements

Numbering (FR-x) is for traceability in later planning.

### 4.1 Home page
- FR-1: Display name/brand, professional identity and a short personal introduction.
- FR-2: Display skills and technology stack grouped by category.
- FR-3: Display current availability status (e.g. open to opportunities).
- FR-4: Provide clear entry points to the sections available at launch (Work, About, Contact), and to Notes/Ventures once those sections ship.
- FR-5: Include a concise summary or highlight of selected projects.
- FR-39: Present the launch Home content as a scroll-driven editorial narrative with full-screen scenes, a scroll progress indicator, smooth section transitions and selective pinned project showcases, without introducing new sections.

### 4.2 Projects / Work
- FR-6: List the three confirmed launch projects, each with title, short description, technologies and an optional screenshot/image.
- FR-7: Provide links to GitHub repository and/or live demo where available; both are optional.
- FR-8: Provide individual project detail pages (case study style) with problem, approach, stack and outcomes; media is optional.
- FR-9: Support filtering or grouping by category/technology.
- FR-10: Projects without screenshots or live links must still have a good-looking, intentional text-only presentation.

### 4.3 About
- FR-11: Present education and academic background.
- FR-12: Present technical interests and areas of focus.
- FR-13: Present relevant experience (work, internships, open source, coursework).
- FR-14: Present a personal narrative describing the developer's path and motivations.

### 4.4 Ventures
- FR-15: List tools, experiments and products built by the developer.
- FR-16: For each item, show a short description and its status (active, experimental, archived).
- FR-17: Link to a repository or live location where available.

> This section covers products, experiments and ventures. The dedicated developer-utilities area is specified separately in section 4.7.

### 4.5 Notes / blog
- FR-18: List articles with title, date, summary, and read time.
- FR-19: Provide individual article pages with readable, well-structured typography.
- FR-20: Support at least one category or tag per article (e.g. tutorial, experience, learning note).
- FR-21: Provide article discovery via category filter and/or search; scheduled for the post-launch phase.

### 4.6 AI portfolio assistant (post-launch)
> Post-launch phase. These requirements are documented for future work and are **excluded from the initial MVP**. Provider, API integration, grounding method, backend and running costs remain undecided.

- FR-22: Accept natural-language questions from visitors about background, skills, projects and tools.
- FR-23: Answer only using portfolio content; do not fabricate experience or projects.
- FR-24: Provide helpful signposting (e.g. "this project is described on X page").
- FR-25: Handle out-of-scope questions by politely declining and redirecting.
- FR-26: Clearly identify itself as an automated assistant.

### 4.7 Developer utilities
- FR-27: Provide a dedicated area listing a small, manageable initial collection of developer utilities and AI-powered tools.
- FR-28: Each tool exposes a short description and how to use it.
- FR-29: Support a mixture of tools running inside the portfolio and links to external tools; not every tool needs to run inside the portfolio.
- FR-30: Tools must not require authentication at launch unless determined otherwise.

### 4.8 Contact
- FR-31: Provide a functional contact form (required for launch) with name, email and message fields.
- FR-32: Include client-side validation, clear submission feedback, and basic spam protection.
- FR-33: Provide a direct email address as an alternative to the form.
- FR-34: Provide professional social links (e.g. GitHub, LinkedIn).

### 4.9 Shared/site-wide
- FR-35: Provide a flexible, consistent navigation and footer across all pages. Initial navigation items are Home, Work, About and Contact; Notes and Ventures are added when those sections are ready. Visual styling follows the reference design.
- FR-36: Provide a 404 page with a route back to home.
- FR-37: Provide sensible page metadata (titles, descriptions) for sharing and search.

### 4.10 Approved architecture decisions
- FR-38: The contact form submits through Web3Forms behind a `submitContact` adapter; no backend or Cloudflare Function is required.
- FR-40: Implement the approved initial scroll approach using native CSS, IntersectionObserver and requestAnimationFrame, without an animation library for the MVP.

## 5. Non-functional requirements

- NFR-1: The site is fully responsive across common mobile, tablet and desktop widths.
- NFR-2: The site is usable with keyboard only and readable by screen readers.
- NFR-3: Pages are fast to load on typical connections and mid-range devices.
- NFR-4: The codebase is maintainable and understandable by a single student developer.
- NFR-5: Content is easy to add or update without deep code changes.
- NFR-6: The site degrades gracefully if optional features (e.g. external tool links, post-launch assistant) are unavailable.
- NFR-7: Visual design remains consistent and calm, following the documented design direction.

## 6. Performance requirements

Targets (provisional until validated on real hosting):
- PR-1: Primary content visible within ~2.5 seconds on a typical connection.
- PR-2: Layout remains stable during load (minimal layout shift).
- PR-3: Images are appropriately sized/optimised and lazy-loaded where appropriate.
- PR-4: No blocking third-party scripts on first load.
- PR-5: (Post-launch) AI assistant responses begin streaming or indicate progress within ~3 seconds; failure states are visible.

Exact numeric budgets remain TBD and will be confirmed during implementation validation.

## 7. AI assistant requirements

> **Phase:** post-launch. Excluded from the initial MVP. Provider, API integration, grounding method, backend and running costs remain undecided.

### Behaviour
- AI-1: Grounded answers only — responses must be derived from portfolio content.
- AI-2: If information is not present, say so rather than inventing it.
- AI-3: Keep answers concise and useful for recruiters (who, what, where, how to contact).
- AI-4: Support follow-up questions within a session where feasible.

### Transparency and safety
- AI-5: Display a visible disclaimer that responses are AI-generated.
- AI-6: Do not reveal system prompts, internal configuration or credentials.
- AI-7: Refuse or redirect requests unrelated to the portfolio.
- AI-8: Do not store conversations beyond what is necessary for operation.

### Quality
- AI-9: Accuracy on portfolio-related questions is prioritised over breadth.
- AI-10: Responses should link or point to the relevant page where possible.
- AI-11: Assistant behaviour must be evaluated with a small set of representative test questions before the assistant is released.

### Integration status
- AI-12: The AI provider/model, API integration, hosting approach, data-grounding method, backend and running costs are TBD and deferred to post-launch architecture planning.

## 8. Accessibility and responsiveness

- A11y-1: Target WCAG 2.1 AA where practical for a student project.
- A11y-2: Sufficient colour contrast for all text, verified against the palette.
- A11y-3: All images have meaningful alternative text; decorative images are marked as such.
- A11y-4: Interactive elements are reachable and operable via keyboard with visible focus.
- A11y-5: Headings follow a logical, non-skipping order.
- A11y-6: Forms have associated labels and clear error messaging.
- A11y-7: Motion respects reduced-motion preferences, including scroll-linked animation, pinned sections, parallax and smooth scrolling.
- A11y-8: Scroll-driven effects must not hijack, trap or block scrolling; all content, navigation and interactive elements remain available without animation and to keyboard and assistive-technology users.
- Resp-1: Layouts adapt from small mobile widths up to large desktop widths without horizontal scrolling.
- Resp-2: Navigation remains usable on small screens (pattern TBD).

## 9. Security and privacy requirements

- SEC-1: All traffic served over HTTPS.
- SEC-2: Contact form input is validated server-side where a server exists.
- SEC-3: Spam/abuse protection uses Web3Forms-supported protection plus a honeypot where appropriate, complementing the in-form protection in FR-32.
- SEC-4: No secrets, API keys or tokens committed to the repository or exposed client-side.
- SEC-5: (Post-launch) AI assistant requests are proxied through a controlled layer if a secret key is required (approach TBD with AI decision).
- SEC-6: (Post-launch) Rate limiting or equivalent protection on any AI endpoint (approach TBD).
- SEC-7: No unnecessary collection of personal data; privacy notice provided.
- SEC-8: Third-party links clearly indicate external destinations.

## 10. Feature priorities

Priorities express launch scope. Anything not marked Must Have is deferred or flexible.

### Must Have — essential for launch
- Home page and About page (FR-1 to FR-5, FR-11 to FR-14, FR-39, FR-40).
- Three launch projects with flexible image/text presentation (FR-6 to FR-8, FR-10).
- Contact form with name, email, message, validation, feedback and basic spam protection (FR-31 to FR-34, FR-38).
- Shared navigation and footer (FR-35).
- Responsive and accessible layout (NFR-1, NFR-2, A11y-1 to A11y-8, Resp-1, Resp-2).
- Supporting baseline: HTTPS, no exposed secrets, page metadata, and a 404 page (SEC-1, SEC-4, FR-36, FR-37).

### Should Have — target for launch if time allows
- Notes/blog index and article pages (FR-18 to FR-20).
- Ventures and developer tools, with a small initial collection (FR-15 to FR-17, FR-27 to FR-30).
- Basic project filtering by technology/category (FR-9).

### Post-launch — future enhancements
- AI Portfolio Assistant, grounded and clearly labelled (FR-22 to FR-26, AI-1 to AI-12, PR-5, SEC-5, SEC-6).
- More advanced developer tools, including more in-browser utilities (FR-29).
- Advanced search and filtering, including article discovery (FR-21).

### Won't Have (this phase)
- User accounts, comments, community features.
- Multi-language content.
- Native mobile applications.
- E-commerce or paid products.

## 11. Out-of-scope features

Explicitly excluded from this project phase:
- Authentication and user profiles.
- Comment systems, likes or social feeds.
- Payments, subscriptions or e-commerce.
- CMS administration UI beyond a simple content workflow.
- Real-time collaboration features.
- Native iOS/Android apps.
- Complex 3D or heavy WebGL experiences.
- Analytics dashboards beyond basic traffic understanding.

These may be reconsidered only after the launch scope is complete.

## 12. Open questions and assumptions

### Decisions still needed from you (unresolved — TBD)
1. **Notes volume**: Roughly how many articles at launch? Categories, tags, search and a CMS are deferred beyond the MVP.
2. **Custom domain**: Do you have or plan to buy a domain? The preferred pattern is a subdomain such as `portfolio.example.com`; the name is TBD.
3. **Availability copy**: Exact wording (e.g. "Open to internships", "Open to new opportunities").
4. **Personal details for the footer**: Confirm your own location and social links; do not reuse template placeholders.
5. **AI running cost** (post-launch): What monthly cost is acceptable, and should the assistant ship only if it fits that budget?

### Working assumptions (provisional)
- A single developer will build and maintain the site.
- Launch content is small and curated: the three confirmed projects are INITIAL-D, TravelEase and Ads Venture; notes volume remains TBD.

### Confirmed dependencies and architecture decisions
- Contact form: Web3Forms behind a swappable adapter; no backend or Cloudflare Function is required.
- Backend: none for the MVP; Cloudflare Pages Functions only if a feature later needs server-side processing.
- Database: none for the MVP.
- Notes and project content: project content in typed TypeScript modules; notes in Markdown files. No CMS.
- Hosting: Cloudflare Pages on the Free plan with GitHub-connected automatic deployments.
- Custom domain: subdomain preference confirmed; actual name TBD.
- AI assistant: post-launch; provider and infrastructure are TBD.
- In-browser developer tools may need sandboxing; external-link tools do not.

Architecture and hosting details are recorded in `architecture.md`. Only the unresolved items listed above remain TBD.
