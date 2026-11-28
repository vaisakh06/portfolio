import { PageContainer } from "../components/layout/PageContainer";
import { PageMeta } from "../components/seo/PageMeta";
import { ProjectCard } from "../components/work/ProjectCard";
import { projects } from "../content/projects";
import { useRouteFocus } from "../hooks/useRouteFocus";

export function WorkPage() {
  useRouteFocus();

  return (
    <>
      <PageMeta
        title="Work — Vaisakh TG"
        path="/work"
        description="Selected software projects and case studies by Vaisakh, a software developer."
      />
      <PageContainer>
        <header className="max-w-4xl">
          <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-paper-ink">
            Work
          </p>
          <h1 className="mt-4 font-display text-[clamp(3rem,9vw,9rem)] font-bold uppercase leading-[0.84] tracking-[-0.035em] text-paper-ink">
            SELECTED WORK
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-paper-ink sm:text-xl">
            {projects.length} projects across full-stack web, mobile and academic
            software — each with a case study, implemented modules, technologies
            and honest notes on limitations.
          </p>
        </header>

        <div className="mt-14">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </PageContainer>
    </>
  );
}
