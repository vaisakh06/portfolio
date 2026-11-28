import { useRef, type ReactNode } from "react";
import { useActiveScene } from "../../hooks/useActiveScene";
import { SceneBackground } from "./SceneBackground";

interface ScrollStoryProps {
  children: ReactNode;
}

export function ScrollStory({ children }: ScrollStoryProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const activeScene = useActiveScene(storyRef, "hello");

  return (
    <div
      ref={storyRef}
      data-active-scene={activeScene}
      className="scroll-story relative isolate"
    >
      <SceneBackground />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
