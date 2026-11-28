import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/**
 * Premium initial-loading experience (Phase 3B.4).
 *
 * Reusable; plays on EVERY full document load incl. refresh + direct route;
 * NOT shown on React Router navigation. Official
 * `<sakuga-progress>` (unmodified vendor `progress.js`), `set(genuine 0..1)`,
 * no `demo`, listens `sakuga:done`. Real readiness (document.fonts +
 * required fonts + hero portrait on Home; essential assets only; no waiting
 * on every/lazy image). No random/artificial progress; no artificial minimum
 * duration; `set(1)` when essentials finish. Bounded fail-open ~3s. Reduced
 * motion bypass. Scroll lock + interaction shield restored. StrictMode safe.
 * Coexists with Sakuga button (shared window.SakugaFX; separate canvas usage;
 * vendor `disconnectedCallback` cleans its own layer).
 */
const FAIL_OPEN_MS = 3000;
const FADE_MS = 380;
const HERO_PORTRAIT = "/images/profile/hero-portrait.webp";


function prefersReducedMotionNow(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function isHomePath(): boolean {
  return window.location.pathname === "/" || window.location.pathname === "";
}

function loadImageSettled(src: string): Promise<void> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve(); // failed image load: graceful, fail-open
      img.src = src;
    } catch {
      resolve();
    }
  });
}

async function waitFontsSettled(): Promise<void> {
  try {
    if (typeof document !== "undefined" && document.fonts) {
      // Required fonts + overall readiness; never reject.
      await Promise.allSettled([
        document.fonts.load('1em "Big Shoulders Display"'),
      ]);
    }
  } catch {
    /* font failure: graceful */
  }
}

export function InitialLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Decide synchronously on first render; never re-show on router navigation.
  const [active, setActive] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (prefersReducedMotionNow()) return false; // reduced motion: bypass
    return true;
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!active) return;

    // StrictMode (setup -> cleanup -> setup) SAFE:
    //  - NO `started` gate; always (re)run with FRESH local `cancelled=false`.
    //  - cleanup `cancelled=true` only affects THIS invocation's promises/timer.
    //  - asset promises + `sakuga:done` + fail-open work on the 2nd setup.
    let cancelled = false;
    let dismissed = false;

    const sakugaReady =
      typeof customElements !== "undefined" && !!customElements.get("sakuga-progress");
    const el = sakugaReady
      ? (document.querySelector("sakuga-progress.initial-loader__progress") as
          | (HTMLElement & { set?: (n: number) => void; reset?: () => void })
          | null)
      : null;

    // Scroll lock + interaction shield while active.
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    // Shield obscured page controls (not the loader itself).
    const shieldTarget = document.querySelector(".mx-auto");
    const prevInert = shieldTarget?.hasAttribute("inert");
    shieldTarget?.setAttribute("inert", "");

    const restore = () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      if (shieldTarget) {
        if (prevInert) shieldTarget.setAttribute("inert", "");
        else shieldTarget.removeAttribute("inert");
      }
    };

    const dismiss = () => {
      if (dismissed || cancelled) return;
      dismissed = true;
      setLeaving(true);
      // short smooth opacity fade reveal; restore immediately; no focus steal
      window.setTimeout(() => {
        if (cancelled) return;
        setActive(false);
        restore();
      }, FADE_MS);
    };

    const onDone = () => dismiss();
    el?.addEventListener("sakuga:done", onDone);

    // Bounded fail-open timeout (~3s): loader can never trap visitors.
    const failOpen = window.setTimeout(dismiss, FAIL_OPEN_MS);

    // ---- Genuine readiness, real progress (no random, no artificial min) ----
    const tasks: Array<Promise<void>> = [waitFontsSettled()];
    const onHome = isHomePath();
    if (onHome) {
      // track the ACTUAL responsive `<picture>` selection; avoid duplicate download
      const heroImg = document.querySelector("img.hero-portrait") as HTMLImageElement | null;
      const actual = heroImg?.currentSrc || HERO_PORTRAIT;
      // if hero already loaded, no extra request; else load the ACTUAL selected variant
      tasks.push(heroImg?.complete && heroImg.naturalWidth > 0 ? Promise.resolve() : loadImageSettled(actual));
    }

    // Vendor must be present for `set()`; if missing, treat as ready (fail-open).
    const sakugaGate: Promise<void> = sakugaReady
      ? Promise.resolve()
      : new Promise((resolve) => {
          // `sakuga:done` can't fire without vendor; still bounded by failOpen.
          resolve();
        });

    // Genuine progress: total = essential tasks + sakuga presence gate.
    // No random increments, no artificial timers; each real completion `set()`s.
    let completed = 0;
    const total = tasks.length + 1;
    const bump = () => {
      completed += 1;
      const progress = Math.min(1, completed / total);
      try {
        el?.set?.(progress);
      } catch {
        /* ignore; fail-open */
      }
    };

    // sakuga presence gate contributes genuine progress once known.
    void sakugaGate.then(() => {
      if (!cancelled) bump();
    });

    // each essential task contributes genuine progress as it settles.
    const wrapped = tasks.map((t) =>
      t.then(() => undefined).catch(() => undefined).then(() => {
        if (!cancelled) bump();
      }),
    );

    void Promise.allSettled(wrapped).then(() => {
      if (cancelled) return;
      // Set progress to 1 when essential loading tasks finish.
      try {
        el?.set?.(1);
      } catch {
        /* missing vendor / missing event -> graceful; still dismiss via timeout */
      }
      // If vendor can't emit sakuga:done, don't trap: short safety dismiss.
      if (!sakugaReady) dismiss();
    });

    return () => {
      cancelled = true;
      window.clearTimeout(failOpen);
      el?.removeEventListener("sakuga:done", onDone);
      restore();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Reduced-motion reactivity: bypass animated loader.
  useEffect(() => {
    if (active && prefersReducedMotion) {
      setActive(false);
    }
  }, [active, prefersReducedMotion]);

  if (!active) return null;

  return (
    <div
      className="initial-loader"
      data-leaving={leaving ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <span className="initial-loader__wordmark">VAISAKH</span>
      <span className="initial-loader__meta">PORTFOLIO / 2026</span>

      <div className="initial-loader__center">
        <h1 className="initial-loader__heading">GETTING THINGS READY.</h1>
        <sakuga-progress
          className="initial-loader__progress"
          label="Loading portfolio"
          aria-label="Loading portfolio"
        />
      </div>

      <span className="sr-only">Loading portfolio</span>
    </div>
  );
}





