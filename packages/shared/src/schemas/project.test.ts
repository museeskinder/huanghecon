import { describe, expect, it } from "vitest";
import { ProjectCreateSchema, ProjectUpdateSchema } from "./project.js";

const validDraft = {
  slug: "yeka-road-project",
  name: "Yeka Road Project",
  location: "Yeka, Addis Ababa",
  year: 2022,
  shortDescription: "Road construction and drainage works.",
  description: "Verified project scope details.",
};

describe("ProjectCreateSchema", () => {
  it("applies safe draft defaults while allowing missing source details", () => {
    expect(ProjectCreateSchema.parse(validDraft)).toMatchObject({
      status: "draft",
      sortOrder: 0,
      isFeatured: false,
      coverImageKey: null,
      coverImageAlt: null,
    });
  });

  it("requires an image and alternative text before publishing", () => {
    const result = ProjectCreateSchema.safeParse({
      ...validDraft,
      status: "published",
    });

    expect(result.success).toBe(false);
    expect(
      ProjectCreateSchema.safeParse({
        ...validDraft,
        coverImageKey: "projects/yeka/cover.jpg",
      }).success,
    ).toBe(false);
  });

  it("rejects malformed slugs and empty updates", () => {
    expect(
      ProjectCreateSchema.safeParse({ ...validDraft, slug: "Yeka Road" }).success,
    ).toBe(false);
    expect(ProjectUpdateSchema.safeParse({}).success).toBe(false);
  });

  it("requires cover image and alt text to change together", () => {
    expect(
      ProjectUpdateSchema.safeParse({
        coverImageKey: "projects/id/cover.webp",
      }).success,
    ).toBe(false);
    expect(
      ProjectUpdateSchema.safeParse({
        coverImageKey: null,
        coverImageAlt: null,
      }).success,
    ).toBe(true);
  });

  it("allows an optional selected testimonial when updating a project", () => {
    expect(
      ProjectUpdateSchema.safeParse({
        selectedTestimonialId: "5d5ef916-11fb-40de-a65d-488724a03e2a",
      }).success,
    ).toBe(true);
    expect(
      ProjectUpdateSchema.safeParse({ selectedTestimonialId: null }).success,
    ).toBe(true);
    expect(
      ProjectUpdateSchema.safeParse({ selectedTestimonialId: "not-a-uuid" })
        .success,
    ).toBe(false);
  });
});
