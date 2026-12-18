import { describe, expect, it } from "vitest";
import type { ProjectRow } from "./db/schema.js";
import { toPublicProject } from "./project-response.js";

const project: ProjectRow = {
  id: "5d5ef916-11fb-40de-a65d-488724a03e2a",
  slug: "sample-project",
  name: "Sample Project",
  location: "Addis Ababa",
  year: 2024,
  shortDescription: "A verified short description.",
  description: "A verified project description.",
  coverImageKey: "projects/sample/cover.webp",
  coverImageAlt: "Completed project site",
  selectedTestimonialId: "cdd2a74e-e30d-45da-8a5c-b6e040f7d8f6",
  isFeatured: true,
  status: "published",
  sortOrder: 0,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("toPublicProject", () => {
  it("embeds testimonial labels without exposing internal relationship keys", () => {
    const response = toPublicProject(project, {
      quote: "The team delivered the work as promised.",
      authorName: "Client Representative",
      authorRole: "Project Manager",
      organization: null,
    });

    expect(response.testimonial).toEqual({
      quote: "The team delivered the work as promised.",
      authorName: "Client Representative",
      authorRole: "Project Manager",
      organization: null,
    });
    expect(response.coverImageUrl).toBe(
      "/api/project-images/5d5ef916-11fb-40de-a65d-488724a03e2a",
    );
    expect(response).not.toHaveProperty("coverImageKey");
    expect(response).not.toHaveProperty("selectedTestimonialId");
  });

  it("returns null when the project has no selected testimonial", () => {
    expect(toPublicProject({ ...project, selectedTestimonialId: null }, null))
      .toHaveProperty("testimonial", null);
  });
});
