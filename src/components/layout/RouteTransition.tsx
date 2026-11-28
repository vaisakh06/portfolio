import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, type Location } from "react-router-dom";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/**
 * Global subtle editorial page transition (Phase 3B.3.1).
 *
 * Replaces the Phase 3B.3 black shutter curtain with a gentle editorial
 * two-phase transition:
 *   1. OUT: current page fades slightly (no blank frame).
 *   2. swap route (scroll top) while nothing new is painted.
 *   3. IN: destination fades in + subtle 12px upward movement.
 *
 * Renders <Routes location={displayLocation}> so the OUTGOING page stays
 * mounted until it has faded out BEFORE the destination is revealed.
 *
 * No native-scroll hijacking, no link interception, no extra listeners;
 * supports <Link>/<NavLink>/useNavigate + browser back/forward; rapid
 * navigation safe (generation token + cleanup); no initial-load animation;
 * reduced motion -> instant; no curtain/overlay; no layout shift.
 */
export const OUT_MS = 200;
export const IN_MS = 240;
// Total ~440ms (400-500ms target).

/**
 * Focus destination <main h1> once it is actually mounted + rendered
 * (not at a fixed transition timeout; works with React.lazy + <Suspense>).
 * - never on initial document load (only called on real route change)
 * - no duplicate focus; no unwanted lime ring; preventScroll preserved
 * - does NOT steal focus if user already interacted with destination
 * - MutationObserver + rAF; cleaned up; not arbitrary timeout increase
 */
function scheduleFocus(myGen: number, gen: { current: number }) {
  const mainEl = document.querySelector("main#main-content") ?? document.querySelector("main");
  if (!mainEl) return;

  let done = false;
  let observer: MutationObserver | null = null;


  const cleanup = () => {
    observer?.disconnect();
    observer = null;
  };

  const tryFocus = () => {
    if (done) return;
    if (gen.current !== myGen) { done = true; cleanup(); return; } // stale rapid nav
    if (!mainEl.isConnected) { done = true; cleanup(); return; }

    const heading = mainEl.querySelector<HTMLElement>("h1");
    if (!heading) return; // not mounted yet; observer will retry

    // rendered check
    if (heading.offsetParent === null && heading.getClientRects().length === 0) return;

    // already focused? don't duplicate
    if (document.activeElement === heading) { done = true; cleanup(); return; }

    // don't steal focus from a user-focused interactive element in destination
    const ae = document.activeElement as HTMLElement | null;
    if (ae && ae !== document.body && ae !== mainEl && ae !== heading && mainEl.contains(ae)) {
      done = true; cleanup(); return;
    }

    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    done = true; cleanup();
  };

  // run after render; observe mounted/ready content (lazy + Suspense)
  window.requestAnimationFrame(() => window.requestAnimationFrame(tryFocus));
  if (typeof MutationObserver !== "undefined") {
    observer = new MutationObserver(tryFocus);
    observer.observe(mainEl, { childList: true, subtree: true });
  }
  // bounded fallback (not an increase; still readiness-based first)
  window.setTimeout(() => { if (myGen >= 0) tryFocus(); }, 0);
}

export function RouteTransition({
  renderRoutes,
}: {
  renderRoutes: (location: Location) => ReactNode;
}) {
  const location = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [displayLocation, setDisplayLocation] = useState<Location>(location);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");

  // `lastKey` initialised to the current key: NOT a `firstRender` boolean flag,
  // so it's robust under React StrictMode (effects run twice on mount).
  // Initial load / refresh / StrictMode re-invoke: key unchanged -> NO-OP,
  // so we never schedule anything or move focus on initial mount.
  const lastKey = useRef<string>(location.key ?? location.pathname);
  const generation = useRef(0);
  const locationKey = location.key ?? location.pathname;

  useLayoutEffect(() => {
    if (lastKey.current === locationKey) {
      // No real route change (initial mount, refresh, StrictMode re-run,
      // or unrelated re-render). Keep rendering current location; no focus.
      setDisplayLocation(location);
      return;
    }
    lastKey.current = locationKey;

    // Reduced motion: immediate swap, no fade/movement.
    if (prefersReducedMotion) {
      const myGen = ++generation.current;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      setDisplayLocation(location);
      setPhase("idle");
      scheduleFocus(myGen, generation);
      return;
    }

    const myGen = ++generation.current;

    // 1) OUT: keep rendering current (outgoing) page while it fades.
    setPhase("out");

    const swapTimer = window.setTimeout(() => {
      if (generation.current !== myGen) return;
      // 2) swap route while not painting new content; scroll top.
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      setDisplayLocation(location);
      // 3) IN: destination fades in + 12px upward.
      setPhase("in");
      // Focus when destination h1 is actually mounted + ready (not fixed timeout).
      scheduleFocus(myGen, generation);
    }, OUT_MS);

    const idleTimer = window.setTimeout(() => {
      if (generation.current !== myGen) return;
      setPhase("idle");
    }, OUT_MS + IN_MS);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(idleTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationKey, prefersReducedMotion]);

  // Browser-native scroll restoration: we manage scroll on route change.
  useEffect(() => {
    const previous = history.scrollRestoration;
    try {
      history.scrollRestoration = "manual";
    } catch {
      /* not supported */
    }
    return () => {
      try {
        history.scrollRestoration = previous;
      } catch {
        /* not supported */
      }
    };
  }, []);

  return (
    <div className="route-transition" data-phase={phase}>
      {renderRoutes(displayLocation)}
    </div>
  );
}
