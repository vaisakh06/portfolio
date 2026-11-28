import { Link, useParams } from "react-router-dom";
import { PageContainer } from "../components/layout/PageContainer";
import { PageMeta } from "../components/seo/PageMeta";
import { ProjectFigure } from "../components/work/ProjectFigure";
import { projects } from "../content/projects";
import { useRouteFocus } from "../hooks/useRouteFocus";
import {
  getProjectDisplayTitle,
  getProjectLimitations,
  isUnspecified,
} from "../lib/projects";
import { NotFoundPage } from "./NotFoundPage";

const FOCUS_RING =
  "focus-visible:outline-paper-ink focus-visible:outline-offset-3";

const MONO_LABEL =
  "font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper-ink";

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  // Hooks must run unconditionally; pass slug so focus re-runs per route.
  useRouteFocus(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const index = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const chapterNumber = String(index + 1).padStart(2, "0");
  const displayTitle = getProjectDisplayTitle(project);
  const limitations = getProjectLimitations(project);
  const showProjectType = !isUnspecified(project.projectType);
  const showStatus = !isUnspecified(project.status);
  const showCategory = !isUnspecified(project.category);
  const multipleShots = project.screenshots.length > 1;

  return (
    <>
      <PageMeta
        title={`${project.name} — Vaisakh TG`}
        path={`/work/${project.slug}`}
        description={project.summary}
      />
      <PageContainer>
        <Link
          to="/work"
          className={`inline-flex items-center gap-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper-ink underline underline-offset-4 hover:text-frame ${FOCUS_RING}`}
        >
          <span aria-hidden="true">←</span> Back to work
        </Link>

        <header className="mt-8 max-w-4xl">
          <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-paper-ink">
            {chapterNumber}
            {showCategory ? ` · ${project.category}` : ""}
          </p>
          {/* Primary oversized Bodoni Moda heading: project name. */}
          <h1 className="mt-4 font-serif text-[clamp(3rem,9vw,8rem)] leading-[0.9] text-paper-ink">
            {project.name}
          </h1>
          {/* Secondary: descriptive project title. */}
          {displayTitle ? (
            <p className="mt-4 max-w-2xl font-serif text-[clamp(1.25rem,2.5vw,2rem)] italic leading-snug text-paper-ink/85">
              {displayTitle}
            </p>
          ) : null}
          {showProjectType ? (
            <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper-ink">
              {project.projectType}
            </p>
          ) : null}
        </header>

        {/* Status */}
        {showStatus ? (
          <section className="mt-10 border-t border-paper-ink/12 pt-6" aria-labelledby="status-heading">
            <h2 id="status-heading" className={MONO_LABEL}>
              Status
            </h2>
            <p className="mt-2 max-w-[65ch] text-base leading-7 text-paper-ink">
              {project.status}
            </p>
          </section>
        ) : null}

        {/* Overview */}
        <section className="mt-10 border-t border-paper-ink/12 pt-6" aria-labelledby="overview-heading">
          <h2 id="overview-heading" className={MONO_LABEL}>
            Project overview
          </h2>
          <p className="mt-2 max-w-[65ch] text-lg leading-8 text-paper-ink">
            {project.overview}
          </p>
        </section>

        {/* Showcase images (complete originals; single image larger + centred) */}
        {project.screenshots.length > 0 ? (
          <section className="mt-12 border-t border-paper-ink/12 pt-6" aria-labelledby="showcase-heading">
            <h2 id="showcase-heading" className={MONO_LABEL}>
              Showcase
            </h2>
            <div
              className={`mt-6 grid grid-cols-1 gap-8 ${
                multipleShots ? "lg:grid-cols-2" : "mx-auto max-w-3xl"
              }`}
            >
              {project.screenshots.map((shot) => (
                <ProjectFigure
                  key={shot.src}
                  project={project}
                  src={shot.src}
                  alt={shot.alt}
                  showDisclosure
                  imageClassName="object-contain"
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Technologies + implemented features */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-paper-ink/12 pt-6 lg:grid-cols-2">
          <section aria-labelledby="tech-heading">
            <h2 id="tech-heading" className={MONO_LABEL}>
              Technologies
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-paper-ink/20 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {project.verifiedFunctionality.length > 0 ? (
            <section aria-labelledby="features-heading">
              <h2 id="features-heading" className={MONO_LABEL}>
                Implemented features
              </h2>
              <ul className="mt-4 max-w-[60ch] list-disc space-y-2 pl-5 text-base leading-7 text-paper-ink marker:text-paper-ink">
                {project.verifiedFunctionality.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {/* Modules */}
        {project.implementedModules.length > 0 ? (
          <section className="mt-12 border-t border-paper-ink/12 pt-6" aria-labelledby="modules-heading">
            <h2 id="modules-heading" className={MONO_LABEL}>
              Modules
            </h2>
            <ul className="mt-4 grid max-w-[75ch] list-disc gap-2 pl-5 text-base leading-7 text-paper-ink marker:text-paper-ink sm:grid-cols-2">
              {project.implementedModules.map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Limitations & material disclosures */}
        {limitations.length > 0 ? (
          <section className="mt-12 border-t border-paper-ink/12 pt-6" aria-labelledby="limitations-heading">
            <h2 id="limitations-heading" className={MONO_LABEL}>
              Limitations &amp; notes
            </h2>
            <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 text-base leading-7 text-paper-ink marker:text-paper-ink">
              {limitations.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Repository links (only those that exist) */}
        <section className="mt-12 border-t border-paper-ink/12 pt-6" aria-labelledby="links-heading">
          <h2 id="links-heading" className={MONO_LABEL}>
            Links
          </h2>
          {project.links.github || project.links.liveDemo ? (
            <ul className="mt-4 flex flex-wrap gap-3">
              {project.links.github ? (
                <li>
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center rounded-full bg-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-frame ${FOCUS_RING}`}
                  >
                    GitHub repository
                  </a>
                </li>
              ) : null}
              {project.links.liveDemo ? (
                <li>
                  <a
                    href={project.links.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center rounded-full border border-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper-ink transition-colors hover:bg-paper-ink hover:text-paper ${FOCUS_RING}`}
                  >
                    Live demo
                  </a>
                </li>
              ) : null}
            </ul>
          ) : (
            <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper-ink">
              No public repository or live demo link available.
            </p>
          )}
        </section>

        {/* Back + next project navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-14 grid grid-cols-1 gap-6 border-t border-paper-ink/12 pt-8 sm:grid-cols-2"
        >
          <Link
            to="/work"
            className={`group font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper-ink underline underline-offset-4 hover:text-frame ${FOCUS_RING}`}
          >
            <span aria-hidden="true">←</span> Back to work
          </Link>

          {nextProject && nextProject.slug !== project.slug ? (
            <Link
              to={`/work/${nextProject.slug}`}
              className={`group rounded-[1.25rem] border border-paper-ink/12 p-5 transition-colors hover:border-paper-ink sm:text-right ${FOCUS_RING}`}
            >
              <span className="block font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper-ink">
                Next project <span aria-hidden="true">→</span>
              </span>
              <span className="mt-2 block font-serif text-xl leading-tight text-paper-ink">
                {nextProject.name}
              </span>
              <span className="mt-1 block font-serif text-sm italic leading-snug text-paper-ink/80">
                {getProjectDisplayTitle(nextProject)}
              </span>
            </Link>
          ) : null}
        </nav>
      </PageContainer>
    </>
  );
}
