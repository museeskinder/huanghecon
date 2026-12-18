import type { TestimonialRow } from "./db/schema.js";

export function toPublicTestimonial(testimonial: TestimonialRow) {
  const { projectId, ...publicTestimonial } = testimonial;
  return publicTestimonial;
}
