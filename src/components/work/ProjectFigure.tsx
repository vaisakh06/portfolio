import { webpSrcSet } from "../../lib/imageSrcset";
import type { Project } from "../../content/projects";
import { getProjectImageDisclosure } from "../../lib/projects";

interface ProjectFigureProps {
  project: Project;
  src: string;
  alt: string;
  className?: string;
  /** Show the project's AI-generated concept disclosure under the image. */
  showDisclosure?: boolean;
  sizes?: string;
  /** Frame classes, e.g. aspect ratio + background. */
  frameClassName?: string;
  /** Image fit class. `object-contain` preserves full proportions, no crop. */
  imageClassName?: string;
}

/**
 * Editorial project imagery on the cream canvas. Renders the real asset with
 * intentional framing; preserves proportions; preserves the AI-generated
 * concept disclosure. No invented media.
 */
export function ProjectFigure({
  project,
  src,
  alt,
  className = "",
  showDisclosure = true,
  sizes,
  frameClassName = "",
  imageClassName = "object-contain",
}: ProjectFigureProps) {
  const disclosure = getProjectImageDisclosure(project);

  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`overflow-hidden rounded-[1.25rem] border border-paper-ink/12 bg-paper-ink/5 ${frameClassName}`}
      >
        <picture>
          <source type="image/webp" srcSet={webpSrcSet(src)} sizes={sizes ?? "(max-width: 767px) 90vw, 640px"} />
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            sizes={sizes}
            className={`block h-full w-full ${imageClassName}`}
          />
        </picture>
      </div>
      {showDisclosure ? (
        <figcaption className="mt-3 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.14em] text-paper-ink">
          <span>AI visual</span>
          <span className="normal-case tracking-normal">
            {" — "}
            {disclosure ?? "AI-generated concept, not an actual application screenshot."}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
