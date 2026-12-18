import type { ProjectRow } from "./db/schema.js";

export interface ProjectTestimonialView {
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string | null;
}

export function toPublicProject(
  project: ProjectRow,
  testimonial: ProjectTestimonialView | null,
) {
  const { coverImageKey, selectedTestimonialId, ...publicProject } = project;

  return {
    ...publicProject,
    coverImageUrl: coverImageKey
      ? `/api/project-images/${encodeURIComponent(project.id)}`
      : null,
    testimonial,
  };
}
