import { Link } from "react-router-dom";
import { PageMeta } from "../components/seo/PageMeta";
import { AboutScene } from "../components/story/AboutScene";
import { ContactClose } from "../components/story/ContactClose";
import { FullBleedProjectScene } from "../components/story/FullBleedProjectScene";
import { ScrollProgress } from "../components/story/ScrollProgress";
import { ScrollStory } from "../components/story/ScrollStory";
import { SelectedWorkIntro } from "../components/story/SelectedWorkIntro";
import { StickyProjectScene } from "../components/story/StickyProjectScene";
import { StoryScene } from "../components/story/StoryScene";
import { projects } from "../content/projects";

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Vaisakh TG — Software Developer & Portfolio"
        description="Software developer and MCA student passionate about building useful applications, solving problems and exploring new technologies. Explore my projects, skills and experience."
        path="/"
      />
      <ScrollStory>
        <StoryScene
          id="hello"
          scene="hello"
          labelledBy="home-hero-title"
          className="justify-between"
        >
          <div className="flex items-center justify-between gap-4 border-b border-paper-ink/10 pb-4 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-paper-ink/80 sm:text-[0.68rem]">
            <span>01 / Hello</span>
            <span>Software Developer</span>
          </div>

          <div className="grid flex-1 grid-cols-1 py-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <div className="flex flex-col justify-center">
              <p className="font-serif text-2xl italic leading-tight text-paper-ink/80 sm:text-3xl">
                Hello, I'm Vaisakh.
              </p>

              <h1
                id="home-hero-title"
                className="mt-5 font-display text-[clamp(3rem,12vw,12rem)] font-bold uppercase leading-[0.82] tracking-[-0.035em]"
              >
                BUILDING IDEAS
                <br />
                INTO DIGITAL
                <br />
                EXPERIENCES.
              </h1>

              <div className="mt-8 flex items-center gap-3 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-paper-ink/80 sm:text-[0.68rem]">
                <span>Scroll to explore</span>
                <span aria-hidden="true">&darr;</span>
              </div>
            </div>

            <div className="flex items-end justify-center lg:self-end">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/profile/hero-portrait-480.webp 480w, /images/profile/hero-portrait-640.webp 640w, /images/profile/hero-portrait-768.webp 768w, /images/profile/hero-portrait-1024.webp 1024w, /images/profile/hero-portrait.webp 1199w"
                  sizes="(max-width: 1023px) 90vw, 480px"
                />
                <img
                  src="/images/profile/hero-portrait.png"
                  alt="Portrait of Vaisakh, software developer"
                  width={1199}
                  height={1312}
                  fetchPriority="high"
                  className="hero-portrait block h-auto w-full max-w-[30rem]"
                />
              </picture>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-paper-ink/10 pt-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <p className="max-w-[65ch] text-lg leading-8 text-paper-ink/80 sm:text-xl">
              I'm a software developer passionate about building useful
              applications, solving problems and exploring new technologies.
            </p>

            <div className="flex flex-wrap gap-3 sm:justify-end">
              <Link
                to="/work"
                className="inline-flex items-center justify-center rounded-full bg-paper-ink px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-frame"
              >
                View work
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-paper-ink/25 px-5 py-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper-ink transition-colors hover:border-paper-ink hover:bg-paper-ink hover:text-paper"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </StoryScene>

        <SelectedWorkIntro projects={projects} />

        {projects.map((project, index) => {
          if (index === 0) {
            return (
              <StickyProjectScene
                key={project.slug}
                project={project}
                index={index}
                imageSide="left"
              />
            );
          }

          if (index === 1) {
            return (
              <StickyProjectScene
                key={project.slug}
                project={project}
                index={index}
                imageSide="right"
              />
            );
          }

          return (
            <FullBleedProjectScene
              key={project.slug}
              project={project}
              index={index}
            />
          );
        })}

        <AboutScene />
        <ContactClose />
        <ScrollProgress />
      </ScrollStory>
    </>
  );
}
