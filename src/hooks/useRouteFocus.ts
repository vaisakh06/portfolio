import { useEffect, useRef } from "react";

/**
 * Route-change heading focus management.
 *
 * Moves keyboard focus to the page's primary heading (`<main h1>`) so
 * screen-reader and keyboard users start at the new route's title; heading is
 * made programmatically focusable without adding it to the tab order.
 *
 * Phase 3B.3.2: does NOT focus on initial page load / browser refresh /
 * React StrictMode re-runs (keyed `lastResetKey`, not a boolean flag); only
 * re-focuses when `resetKey` actually changes after mount (e.g. route/slug
 * change). Internal-navigation focus is coordinated with <RouteTransition>.
 * Non-interactive focused headings don't render a decorative focus ring
 * (CSS `[tabindex="-1"]:focus-visible`); keyboard focus on interactive
 * elements is unaffected.
 */
export function useRouteFocus(resetKey?: string | number) {
  const lastResetKey = useRef<string | number | undefined>(resetKey);

  useEffect(() => {
    // No focus on initial mount / refresh / StrictMode re-invoke; keyed.
    if (lastResetKey.current === resetKey) return;
    lastResetKey.current = resetKey;

    let frame = 0;
    const focusHeading = () => {
      const main = document.querySelector("main#main-content") ?? document.querySelector("main");
      const heading = main?.querySelector<HTMLElement>("h1");
      if (!heading) return;
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      heading.focus();
    };

    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(focusHeading);
    });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [resetKey]);
}
