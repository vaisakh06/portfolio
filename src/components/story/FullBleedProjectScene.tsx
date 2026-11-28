import type { Project } from "../../content/projects";
import { getPrimaryProjectScreenshot } from "../../lib/projects";
import { ChapterLabel } from "./ChapterLabel";
import { ImageDisclosure } from "./ImageDisclosure";
import { ProjectChapterContent } from "./ProjectChapterContent";
import { StoryScene } from "./StoryScene";

interface FullBleedProjectSceneProps {
  project: Project;
  index: number;
}

export function FullBleedProjectScene({
  project,
  index,
}: FullBleedProjectSceneProps) {
  const chapterNumber = String(index + 1).padStart(2, "0");
  const headingId = `${project.slug}-title`;
  const screenshot = getPrimaryProjectScreenshot(project);

  return (
    <StoryScene
      id={project.slug}
      scene={project.slug}
      labelledBy={headingId}
      minHeightClassName="min-h-0 lg:min-h-svh"
      className="justify-between text-ink"
    >
      <div className="flex items-center justify-between gap-6 border-b border-ink/16 pb-8">
        <ChapterLabel
          number={chapterNumber}
          label={project.category}
          accentClassName="text-accent"
        />
        <span className="hidden text-right font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink/80 sm:block">
          {project.projectType}
        </span>
      </div>

      <div className="relative mt-12 flex-1 overflow-hidden rounded-[1.25rem] border border-ink/15 bg-frame/55">
        {screenshot ? (
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
            className="h-[52svh] w-full object-cover lg:absolute lg:inset-0 lg:h-full"
          />
        ) : null}

        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-t from-frame/75 via-frame/22 to-transparent lg:block"
        />

        <div className="relative p-10 sm:p-12 lg:flex lg:min-h-[80svh] lg:flex-col lg:justify-end lg:p-14">
          <div className="w-full max-w-[90rem] lg:rounded-[1rem] lg:border lg:border-ink/16 lg:bg-frame/85 lg:p-10 lg:backdrop-blur-md">
            <ProjectChapterContent
              project={project}
              headingId={headingId}
              accentClassName="text-accent"
              variant="overlay"
              className="max-w-none"
            />
            <ImageDisclosure project={project} className="mt-6" />
          </div>
        </div>
      </div>
    </StoryScene>
  );
}
