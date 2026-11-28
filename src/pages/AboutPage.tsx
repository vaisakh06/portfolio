import { useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageContainer } from "../components/layout/PageContainer";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { PageMeta } from "../components/seo/PageMeta";
import { skillGroups } from "../content/skills";
import { useRouteFocus } from "../hooks/useRouteFocus";

const MONO_LABEL =
  "font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper-ink";
const FOCUS_RING =
  "focus-visible:outline-paper-ink focus-visible:outline-offset-3";
const GITHUB_URL = "https://github.com/vaisakh06";

interface EducationItem {
  period: string;
  qualification: string;
  institution: string;
  status: string;
}

const education: EducationItem[] = [
  {
    period: "2025–2027 · Expected",
    qualification: "Master of Computer Applications",
    institution: "Union Christian College, Aluva",
    status: "Currently pursuing",
  },
  {
    period: "Completed",
    qualification: "Bachelor of Computer Applications",
    institution: "SNGIST Arts & Science College, North Paravoor",
    status: "Completed",
  },
];

export function AboutPage() {
  useRouteFocus();
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();

  // --- Sakuga navigation timing -------------------------------------
  // ROOT CAUSE (Phase 3B.2.1): immediate React Router navigation unmounted
  // <sakuga-button> on click, so Sakuga's `impact()` animation was lost.
  // Standalone (no navigation) confirms the full original animation plays.
  // FIX: defer navigation until the main visual reaction has played, using
  // the shortest suitable delay from actual vendor timing. Reduced-motion
  // users navigate immediately. Repeated clicks can't duplicate navigation.
  const navTimer = useRef<number | null>(null);
  const navigated = useRef(false);

  const clearNavTimer = useCallback(() => {
    if (navTimer.current != null) {
      window.clearTimeout(navTimer.current);
      navTimer.current = null;
    }
  }, []);

  // Cancel any pending navigation + cleanup listener/timer on unmount.
  useEffect(() => clearNavTimer, [clearNavTimer]);

  // Sakuga `impact()` main reaction timing (vendor button.js, unmodified):
  //   - impact-frame inversion `.inv`: 190ms
  //   - squash spring `sq.s.x=0.6` then overshoot `sq.s.x=1.22` at `later(200)` + spring settle
  //   - hit effects: `burst(life .48)`, `shards(life .95)`, 4x `puff(life ~.75-1.05)`, `sfx 'don'(life 1.05)`, `ticks(life .45)`
  //   - `later(200)` -> `donut(1.25)`, +`later(90)`->`donut(1.1)`, +`later(170)`->`donut(.95)`, extra `shards`, `wob`
  //   - NOT calling `done()`, so no `sakuga:done`.
  //   Main reaction (inversion + squash/overshoot + lettering + burst/shards/clouds) plays in ~1.05s;
  //   complete incl. smoke-ring tail + recovery ~1.3s. Shortest suitable nav delay = 1050ms.
  const SAKUGA_NAV_DELAY_MS = 1050;

  // Sakuga fires an ordinary click; we keep React Router navigation.
  // We do NOT call el.done(). React 19 + StrictMode manage listener cleanup for `onClick`.
  const handleContact = useCallback(() => {
    if (navigated.current) return; // prevent duplicate navigation from repeated clicks
    navigated.current = true;

    const sakugaReady =
      typeof customElements !== "undefined" && !!customElements.get("sakuga-button");

    // Reduced motion: Sakuga plays no effects; navigate immediately.
    // Custom element failed to load: no animation; navigate immediately.
    if (prefersReducedMotion || !sakugaReady) {
      navigate("/contact");
      return;
    }

    clearNavTimer();
    navTimer.current = window.setTimeout(() => {
      navTimer.current = null;
      navigate("/contact");
    }, SAKUGA_NAV_DELAY_MS);
  }, [navigate, prefersReducedMotion, clearNavTimer]);

  return (
    <>
      <PageMeta
        title="About — Vaisakh TG"
        path="/about"
        description="Vaisakh TG is a software developer who enjoys solving problems, building useful applications and learning by doing. Background, education and technical capabilities."
      />
      <PageContainer>
        {/* Typography-led editorial introduction (no portrait) */}
        <section className="max-w-5xl">
          <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-paper-ink">About</p>
          <h1 className="mt-5 font-display text-[clamp(3.25rem,9vw,9rem)] font-bold uppercase leading-[0.82] tracking-[-0.035em] text-paper-ink">
            CURIOUS BY NATURE.
            <br />
            BUILDER BY CHOICE.
          </h1>
          <div className="mt-8 max-w-[60ch]">
            <p className="text-lg leading-8 text-paper-ink sm:text-xl">
              I'm a software developer who enjoys solving problems, building
              things and exploring how technology can turn ideas into
              meaningful solutions.
            </p>
            <p className="mt-4 text-base leading-7 text-paper-ink">
              I believe in learning by doing, experimenting with new
              technologies, and getting better with every project. Currently
              pursuing my MCA, I'm always looking for the next challenge worth
              exploring.
            </p>
          </div>
        </section>

        {/* Education timeline */}
        <section className="mt-20 border-t border-paper-ink/12 pt-8" aria-labelledby="education-heading">
          <p className={MONO_LABEL}>ACADEMIC JOURNEY</p>
          <h2
            id="education-heading"
            className="mt-3 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-paper-ink"
          >
            EDUCATION
          </h2>

          <ol className="mt-10 max-w-4xl">
            {education.map((item) => (
              <li
                key={item.qualification}
                className="grid grid-cols-1 gap-2 border-t border-paper-ink/12 py-6 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] sm:gap-8"
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper-ink">
                  {item.period}
                </p>
                <div>
                  <p className="font-serif text-2xl leading-tight text-paper-ink">
                    {item.qualification}
                  </p>
                  <p className="mt-2 text-base leading-7 text-paper-ink">
                    {item.institution}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Technical capabilities — single source of truth: skills.ts */}
        <section className="mt-20 border-t border-paper-ink/12 pt-8" aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading" className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-paper-ink">MY TOOLKIT.</h2>

          <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
            {skillGroups.map((group) => (
              <li key={group.name} className="border-t border-paper-ink/12 pt-5">
                <p className={MONO_LABEL}>{group.name}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="font-mono text-[0.78rem] tracking-[0.06em] text-paper-ink">
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          {/* shared learning-status label (not repeated per individual skill) */}
          <p className={`${MONO_LABEL} mt-8`}>Currently exploring · React · TypeScript</p>
        </section>

        {/* Closing */}
        <section className="mt-20 border-t border-paper-ink/12 pt-8" aria-labelledby="closing-heading">
          <h2
            id="closing-heading"
            className="font-display text-[clamp(2.5rem,7vw,7rem)] font-bold uppercase leading-[0.86] tracking-[-0.035em] text-paper-ink"
          >
            LET'S BUILD SOMETHING.
          </h2>
          <p className="mt-6 max-w-[60ch] text-lg leading-8 text-paper-ink">
            Have an idea, an opportunity, or just want to connect? Let's talk.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <sakuga-button
              className="sakuga-cta"
              variant="primary"
              type="button"
              onClick={handleContact}
            >
              GET IN TOUCH
            </sakuga-button>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center rounded-full border border-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper-ink transition-colors hover:bg-paper-ink hover:text-paper ${FOCUS_RING}`}
            >
              GitHub
            </a>
          </div>
        </section>
      </PageContainer>
    </>
  );
}
