import { useEffect, useState, type RefObject } from "react";

export function useActiveScene(
  containerRef: RefObject<HTMLElement | null>,
  initialScene: string,
) {
  const [activeScene, setActiveScene] = useState(initialScene);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || typeof IntersectionObserver === "undefined") {
      return;
    }

    const scenes = Array.from(
      container.querySelectorAll<HTMLElement>("[data-story-scene]"),
    );

    if (scenes.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        const nextScene =
          visibleEntry?.target.getAttribute("data-story-scene");

        if (nextScene) {
          setActiveScene(nextScene);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    scenes.forEach((scene) => observer.observe(scene));

    return () => observer.disconnect();
  }, [containerRef, initialScene]);

  return activeScene;
}
