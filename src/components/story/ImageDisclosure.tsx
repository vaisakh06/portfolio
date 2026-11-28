import type { Project } from "../../content/projects";
import { getProjectImageDisclosure } from "../../lib/projects";

interface ImageDisclosureProps {
  project: Project;
  className?: string;
}

export function ImageDisclosure({
  project,
  className = "",
}: ImageDisclosureProps) {
  const disclosure = getProjectImageDisclosure(project);

  if (!disclosure) {
    return null;
  }

  return (
    <p
      className={`flex max-w-[65ch] gap-3 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.14em] text-ink/80 ${className}`}
    >
      <span className="shrink-0">AI visual</span>
      <span className="normal-case tracking-normal text-ink/80">
        {disclosure}
      </span>
    </p>
  );
}
