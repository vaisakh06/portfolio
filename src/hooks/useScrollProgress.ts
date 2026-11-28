import { useCallback, useEffect, useState } from "react";

export type ChapterId = "hello" | "work" | "about" | "contact";

/** Scenes that belong to the WORK chapter (the three project chapters). */
const WORK_SCENES = new Set(["work-intro", "initial-d", "travelease", "ads-venture"]);

const SCENE_TO_CHAPTER: Record<string, ChapterId> = {
  hello: "hello",
  about: "about",
  contact: "contact",
};

/** Scene background colours (kept in sync with index.css) for contrast adaptation. */
const SCENE_BG: Record<string, string> = {
  hello: "#f5efe3",
  "work-intro": "#2b3f96",
  "initial-d": "#0d0c0a",
  travelease: "#155a5e",
  "ads-venture": "#6e2b36",
  about: "#b9492b",
  contact: "#0d0c0a",
};

export function sceneToChapter(scene: string | undefined | null): ChapterId {
  if (!scene) return "hello";
  if (WORK_SCENES.has(scene)) return "work";
  return SCENE_TO_CHAPTER[scene] ?? "hello";
}

/** WCAG relative luminance for a #rrggbb colour. */
export function relativeLuminance(hex: string): number {
  const value = hex.replace("#", "");
  if (value.length !== 6) return 0;
  const channel = (start: number) => {
    const c = parseInt(value.slice(start, start + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const r = channel(0);
  const g = channel(2);
  const b = channel(4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** True when the scene background is light enough to need dark foreground. */
export function isLightBackground(scene: string | undefined | null): boolean {
  const bg = (scene && SCENE_BG[scene]) || SCENE_BG.hello;
  return relativeLuminance(bg) > 0.45;
}

function readReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface ScrollProgressState {
  /** Overall progress through the story, 0..1. */
  progress: number;
  /** Scene currently active in the story. */
  activeScene: string;
  /** Active chapter for navigation highlighting. */
  activeChapter: ChapterId;
  /** True when the active scene has a light background. */
  onLightBackground: boolean;
  /** True when prefers-reduced-motion is set (kept in sync at runtime). */
  reducedMotion: boolean;
}

const SCENE_SELECTOR = "[data-story-scene]";

export function useScrollProgress(selector = ".scroll-story"): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    activeScene: "hello",
    activeChapter: "hello",
    onLightBackground: true,
    reducedMotion: readReducedMotion(),
  });

  const measure = useCallback(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    const story = document.querySelector<HTMLElement>(selector);
    if (!story) return;

    const rect = story.getBoundingClientRect();
    const storyTop = rect.top + window.scrollY;
    const storyHeight = story.offsetHeight;
    const viewport = window.innerHeight;
    const scrollable = storyHeight - viewport;
    const scrolled = window.scrollY - storyTop;

    let progress: number;
    if (scrollable > 0) {
      progress = scrolled / scrollable;
    } else {
      progress = scrolled > 0 ? 1 : 0;
    }
    progress = Math.min(1, Math.max(0, progress));

    const activeScene =
      story.getAttribute("data-active-scene") ??
      story.querySelector<HTMLElement>(SCENE_SELECTOR)?.getAttribute("data-story-scene") ??
      "hello";

    setState((prev) => {
      const next: ScrollProgressState = {
        progress,
        activeScene,
        activeChapter: sceneToChapter(activeScene),
        onLightBackground: isLightBackground(activeScene),
        reducedMotion: prev.reducedMotion,
      };
      // Avoid re-render churn when nothing meaningful changed.
      if (
        prev.activeScene === next.activeScene &&
        prev.activeChapter === next.activeChapter &&
        prev.onLightBackground === next.onLightBackground &&
        Math.abs(prev.progress - next.progress) < 0.0005
      ) {
        return prev;
      }
      return next;
    });
  }, [selector]);

  // Continuous progress during native scrolling + layout changes.
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    // Re-read active scene whenever ScrollStory updates data-active-scene.
    const story = document.querySelector<HTMLElement>(selector);
    const observer =
      story && typeof MutationObserver !== "undefined"
        ? new MutationObserver(schedule)
        : null;
    observer?.observe(story!, { attributes: true, attributeFilter: ["data-active-scene"] });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [measure, selector]);

  // Respond to prefers-reduced-motion changes at runtime; keep progress working.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setState((prev) => ({ ...prev, reducedMotion: mql.matches }));
    onChange();
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  return state;
}
