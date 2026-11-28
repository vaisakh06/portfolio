import type { Project } from "../../content/projects";
import { ChapterLabel } from "./ChapterLabel";
import { StoryScene } from "./StoryScene";

interface SelectedWorkIntroProps {
  projects: Project[];
}

export function SelectedWorkIntro({ projects }: SelectedWorkIntroProps) {
  return (
    <StoryScene
      id="work-intro"
      scene="work-intro"
      labelledBy="selected-work-title"
      minHeightClassName="min-h-0 lg:min-h-svh"
      className="justify-between text-ink"
    >
      <div className="flex items-center justify-between gap-4 border-b border-ink/20 pb-4">
        <ChapterLabel label="Selected work" accentClassName="text-accent" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink/80 sm:text-[0.68rem]">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center py-12">
        <h2
          id="selected-work-title"
          className="font-display text-[clamp(3.4rem,11vw,11rem)] font-bold uppercase leading-[0.82] tracking-[-0.035em]"
        >
          SELECTED WORK.
        </h2>

        <p className="mt-8 max-w-[60ch] text-lg leading-8 text-ink/80 sm:text-xl">
          Three projects across full-stack web, Android and database-driven
          platforms.
        </p>
      </div>

      <div className="border-t border-ink/20 pt-4">
        <ol className="grid gap-2 sm:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <a
                href={`#${project.slug}`}
                className="group flex min-h-11 items-center justify-between gap-3 border-b border-ink/20 py-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-accent sm:border-b-0"
              >
                <span className="flex items-center gap-3">
                  <span className="text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{project.name}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-y-0.5"
                >
                  &darr;
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </StoryScene>
  );
}
