import type { Project } from "../../content/projects";
import { getPrimaryProjectScreenshot } from "../../lib/projects";
import { webpSrcSet } from "../../lib/imageSrcset";
import { ImageDisclosure } from "./ImageDisclosure";

interface ProjectMediaProps {
  project: Project;
  variant?: "portrait" | "landscape";
  className?: string;
}

export function ProjectMedia({
  project,
  variant = "landscape",
  className = "",
}: ProjectMediaProps) {
  const screenshot = getPrimaryProjectScreenshot(project);
  const isPortrait = variant === "portrait";

  if (!screenshot) {
    return (
      <div
        className={`flex min-w-0 items-end overflow-hidden rounded-[1.25rem] border border-ink/15 bg-ink/10 p-6 ${
          isPortrait ? "aspect-[9/16]" : "aspect-[3/2]"
        } ${className}`}
      >
        <p className="font-display text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-none text-ink">
          {project.name}
        </p>
      </div>
    );
  }

  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`overflow-hidden rounded-[1.25rem] border border-ink/15 bg-frame/40 ${
          isPortrait
            ? "aspect-[9/16] lg:aspect-auto lg:h-[72svh]"
            : "aspect-[3/2]"
        }`}
      >
        <picture>
          <source type="image/webp" srcSet={webpSrcSet(screenshot.src)} sizes={isPortrait ? "(max-width: 1023px) 90vw, 480px" : "(max-width: 767px) 90vw, 640px"} />
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full ${
              isPortrait ? "object-cover lg:object-contain" : "object-cover"
            }`}
          />
        </picture>
      </div>
      <ImageDisclosure project={project} className="mt-3" />
    </figure>
  );
}
