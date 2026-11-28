import type { Project } from "../../content/projects";

interface ProjectChapterContentProps {
  project: Project;
  headingId: string;
  accentClassName?: string;
  variant?: "default" | "overlay";
  className?: string;
}

export function ProjectChapterContent({
  project,
  headingId,
  accentClassName = "",
  variant = "default",
  className = "",
}: ProjectChapterContentProps) {
  const isOverlay = variant === "overlay";
  const headingClassName = isOverlay
    ? "text-[clamp(2.25rem,4.2vw,4.5rem)]"
    : "text-[clamp(2.5rem,5.4vw,5.5rem)]";
  const sectionSpacing = isOverlay ? "mt-6" : "mt-8";
  const hasLinks = Boolean(project.links.github || project.links.liveDemo);

  return (
    <div className={`min-w-0 ${className}`}>
      <div
        className={
          isOverlay
            ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end"
            : ""
        }
      >
        <div>
          <h3
            id={headingId}
            className={`font-serif ${headingClassName} leading-[0.95] tracking-[-0.03em]`}
          >
            {project.name}
          </h3>

          <p className="mt-4 max-w-[32rem] text-lg leading-7 text-ink/80">
            {project.title}
          </p>

          <p
            className={`${sectionSpacing} max-w-[65ch] text-xl leading-8 text-ink/90`}
          >
            {project.summary}
          </p>

          {!isOverlay ? (
            <p
              className={`${sectionSpacing} max-w-[65ch] text-base leading-7 text-ink/80`}
            >
              {project.overview}
            </p>
          ) : null}
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ink/15 py-5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink/80">
            <div>
              <dt>Type</dt>
              <dd className="mt-1.5 text-ink/90">{project.projectType}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd className="mt-1.5 text-ink/90">{project.category}</dd>
            </div>
            <div className="col-span-2">
              <dt>Status</dt>
              <dd className="mt-1.5 normal-case tracking-normal text-ink/90">
                {project.status}
              </dd>
            </div>
            {project.locationFocus !== "Not specified" ? (
              <div className="col-span-2">
                <dt>Focus</dt>
                <dd className="mt-1.5 text-ink/90">{project.locationFocus}</dd>
              </div>
            ) : null}
          </dl>

          {!isOverlay ? (
            <div className={sectionSpacing}>
              <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink/80">
                Key features
              </h4>
              <ul className="mt-4 grid gap-2">
                {project.implementedModules.map((feature, index) => (
                  <li
                    key={feature}
                    className="flex gap-3 border-t border-ink/10 py-2 text-sm leading-6 text-ink/80"
                  >
                    <span
                      className={`shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.14em] ${accentClassName}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className={sectionSpacing}>
            <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ink/80">
              Technologies
            </h4>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/80">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>

          <div className={`${sectionSpacing} flex flex-wrap items-center gap-3`}>
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} repository on GitHub in a new tab`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/25 px-4 py-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                GitHub repository{" "}
                <span aria-hidden="true">{"\u2197"}</span>
              </a>
            ) : null}

            {project.links.liveDemo ? (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} live demo in a new tab`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/25 px-4 py-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Live demo{" "}
                <span aria-hidden="true">{"\u2197"}</span>
              </a>
            ) : null}

            {!hasLinks ? (
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/80">
                No public link listed
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
