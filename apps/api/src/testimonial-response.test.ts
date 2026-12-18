import { describe, expect, it } from "vitest";
import type { TestimonialRow } from "./db/schema.js";
import { toPublicTestimonial } from "./testimonial-response.js";

const testimonial: TestimonialRow = {
  id: "cdd2a74e-e30d-45da-8a5c-b6e040f7d8f6",
  projectId: "5d5ef916-11fb-40de-a65d-488724a03e2a",
  quote: "The team delivered the work as promised.",
  authorName: "Client Representative",
  authorRole: "Project Manager",
  organization: null,
  status: "published",
  sortOrder: 0,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("toPublicTestimonial", () => {
  it("omits the internal project association from the public feed", () => {
    const response = toPublicTestimonial(testimonial);
    expect(response).not.toHaveProperty("projectId");
    expect(response).toMatchObject({
      quote: testimonial.quote,
      authorName: testimonial.authorName,
      authorRole: testimonial.authorRole,
    });
  });
});
