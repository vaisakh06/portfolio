import { useEffect, useState } from "react";
import { useScrollProgress, type ChapterId } from "../../hooks/useScrollProgress";

interface Chapter {
  id: ChapterId;
  label: string;
  href: string;
}

/** Persistent bottom chapter navigation. WORK covers all three project chapters. */
const CHAPTERS: Chapter[] = [
  { id: "hello", label: "HELLO", href: "#hello" },
  { id: "work", label: "WORK", href: "#work-intro" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

export function ScrollProgress() {
  const { progress, activeChapter, onLightBackground } = useScrollProgress(".scroll-story");
  const pct = Math.round(progress * 1000) / 10;

  // Fade progress out as the footer enters viewport; restore on scrolling
  // back into the homepage story. Hidden controls can't be focused/clicked.
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting && entry.intersectionRatio > 0),
      { threshold: [0, 0.01] },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const hidden = footerVisible;

  return (
    <nav
      aria-label="Chapters"
      className="scroll-progress"
      data-on-light={onLightBackground ? "true" : "false"}
      data-visible={hidden ? "false" : "true"}
      aria-hidden={hidden ? true : undefined}
      inert={hidden ? true : undefined}
      style={{ ["--progress" as string]: `${progress}` }}
    >
      <ul className="scroll-progress__chapters">
        {CHAPTERS.map((chapter) => {
          const active = chapter.id === activeChapter;
          return (
            <li key={chapter.id}>
              <a
                href={chapter.href}
                aria-current={active ? "location" : undefined}
                className="scroll-progress__link"
                data-active={active ? "true" : "false"}
              >
                {chapter.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="scroll-progress__track" role="presentation">
        <span className="scroll-progress__rail" />
        <span className="scroll-progress__line" style={{ transform: `scaleX(${progress})` }} />
        <span
          className="scroll-progress__diamond"
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {Math.round(pct)}% through the story
      </p>
    </nav>
  );
}
