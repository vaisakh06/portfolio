import type { ReactNode } from "react";

interface StorySceneProps {
  id: string;
  scene: string;
  labelledBy?: string;
  minHeightClassName?: string;
  className?: string;
  children: ReactNode;
}

export function StoryScene({
  id,
  scene,
  labelledBy,
  minHeightClassName = "min-h-svh",
  className = "",
  children,
}: StorySceneProps) {
  return (
    <section
      id={id}
      data-story-scene={scene}
      aria-labelledby={labelledBy}
      className={`relative flex flex-col px-5 py-6 sm:px-8 lg:px-10 ${minHeightClassName} ${className}`}
    >
      {children}
    </section>
  );
}
