import { describe, expect, it } from "vitest";
import {
  TestimonialCreateSchema,
  TestimonialUpdateSchema,
} from "./testimonial.js";

describe("Testimonial schemas", () => {
  it("defaults new testimonials to unpublished drafts", () => {
    expect(
      TestimonialCreateSchema.parse({
        quote: "Verified testimonial text.",
        authorName: "Client Name",
        authorRole: "Project Manager",
      }),
    ).toMatchObject({
      status: "draft",
      sortOrder: 0,
      organization: null,
    });
  });

  it("rejects empty updates and unknown fields", () => {
    expect(TestimonialUpdateSchema.safeParse({}).success).toBe(false);
    expect(
      TestimonialCreateSchema.safeParse({
        quote: "Quote",
        authorName: "Name",
        authorRole: "Role",
        inventedClient: true,
      }).success,
    ).toBe(false);
  });
});
