import type { Project } from "../content/projects";

export function getPrimaryProjectScreenshot(project: Project) {
  return project.screenshots[0] ?? null;
}

export function getProjectImageDisclosure(project: Project) {
  return project.notes.find((note) => /ai-generated/i.test(note)) ?? null;
}

const UNSPECIFIED = /^\s*not specified\s*$/i;

/** True for empty / "Not specified" metadata values. */
export function isUnspecified(value: string | null | undefined): boolean {
  return value == null || value.trim() === "" || UNSPECIFIED.test(value.trim());
}

/**
 * Descriptive project title with any leading project name (and separator)
 * removed, so the name isn't duplicated when shown as the primary heading.
 */
export function getProjectDisplayTitle(project: Project): string {
  const name = (project.name ?? "").trim();
  let title = (project.title ?? "").trim();

  if (name && title.toLowerCase().startsWith(name.toLowerCase())) {
    title = title.slice(name.length).trim();
    title = title.replace(/^[\s—–\-:|·]+/, "").trim();
  }

  return title || project.title;
}

/** Material limitations/notes; drops unnecessary "not specified" noise. */
export function getProjectLimitations(project: Project): string[] {
  return project.notes.filter((note) => !/not specified/i.test(note));
}
