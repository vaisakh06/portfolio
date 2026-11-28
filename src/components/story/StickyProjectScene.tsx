import type { Project } from "../../content/projects";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { ChapterLabel } from "./ChapterLabel";
import { ProjectChapterContent } from "./ProjectChapterContent";
import { ProjectMedia } from "./ProjectMedia";
import { StoryScene } from "./StoryScene";

interface StickyProjectSceneProps {
  project: Project;
  index: number;
  imageSide: "left" | "right";
}

export function StickyProjectScene({
  project,
  index,
  imageSide,
}: StickyProjectSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const pinningEnabled = !prefersReducedMotion;
  const chapterNumber = String(index + 1).padStart(2, "0");
  const headingId = `${project.slug}-title`;
  const accentClassName =
    project.slug === "initial-d" ? "text-sun" : "text-accent";
  const mediaOnLeft = imageSide === "left";
  const mediaOrder = mediaOnLeft ? "lg:order-1" : "lg:order-2";
  const contentOrder = mediaOnLeft ? "lg:order-2" : "lg:order-1";
  const mediaVariant = project.slug === "initial-d" ? "portrait" : "landscape";
  const mediaStickyClassName = pinningEnabled ? "lg:sticky lg:top-8" : "";

  return (
    <StoryScene
      id={project.slug}
      scene={project.slug}
      labelledBy={headingId}
      minHeightClassName={
        pinningEnabled ? "min-h-0 lg:min-h-[140vh]" : "min-h-0 lg:min-h-svh"
      }
      className="justify-between text-ink"
    >
      <div className="flex items-center justify-between gap-6 border-b border-ink/16 pb-8">
        <ChapterLabel
          number={chapterNumber}
          label={project.category}
          accentClassName={accentClassName}
        />
        <span className="hidden text-right font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink/80 sm:block">
          {project.projectType}
        </span>
      </div>

      <div className="mt-8 grid flex-1 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14">
        <ProjectMedia
          project={project}
          variant={mediaVariant}
          className={`order-1 ${mediaOrder} ${mediaStickyClassName}`}
        />
        <ProjectChapterContent
          project={project}
          headingId={headingId}
          accentClassName={accentClassName}
          className={`order-2 ${contentOrder}`}
        />
      </div>
    </StoryScene>
  );
}
