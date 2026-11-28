import { Link } from "react-router-dom";
import type { Project } from "../../content/projects";
import { getPrimaryProjectScreenshot, getProjectDisplayTitle } from "../../lib/projects";
import { ProjectFigure } from "./ProjectFigure";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Premium editorial project index entry (not a generic dashboard card). */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const screenshot = getPrimaryProjectScreenshot(project);
  const chapterNumber = String(index + 1).padStart(2, "0");
  const displayTitle = getProjectDisplayTitle(project);

  return (
    <article className="grid grid-cols-1 gap-6 border-t border-paper-ink/12 py-10 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
      <div className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-paper-ink lg:pt-1">
        {chapterNumber}
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-paper-ink">
          {project.category}
        </p>
        {/* Primary editorial heading: project name (Bodoni Moda). */}
        <h2 className="mt-3 font-serif text-4xl leading-[0.95] text-paper-ink sm:text-5xl">
          {project.name}
        </h2>
        {/* Secondary: descriptive project title. */}
        {displayTitle ? (
          <p className="mt-3 max-w-[55ch] font-serif text-lg italic leading-snug text-paper-ink/85">
            {displayTitle}
          </p>
        ) : null}
        <p className="mt-4 max-w-[60ch] text-base leading-7 text-paper-ink">
          {project.summary}
        </p>
        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper-ink">
          {project.projectType} · {project.status}
        </p>
        <Link
          to={`/work/${project.slug}`}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-frame focus-visible:outline-paper-ink"
        >
          View case study
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>

      {screenshot ? (
        <ProjectFigure
          project={project}
          src={screenshot.src}
          alt={screenshot.alt}
          showDisclosure
          className="lg:pt-1"
          frameClassName="aspect-[3/2]"
          imageClassName="object-contain"
          sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 600px"
        />
      ) : (
        <div
          aria-hidden="true"
          className="hidden aspect-[3/2] items-end rounded-[1.25rem] border border-paper-ink/12 bg-paper-ink/5 p-6 lg:flex"
        >
          <span className="font-display text-5xl font-bold uppercase leading-none text-paper-ink/30">
            {project.name}
          </span>
        </div>
      )}
    </article>
  );
}

