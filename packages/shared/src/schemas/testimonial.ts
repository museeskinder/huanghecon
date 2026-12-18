import { z } from "zod";

const testimonialFields = {
  projectId: z.string().uuid().nullable(),
  quote: z.string().trim().min(1).max(2_000),
  authorName: z.string().trim().min(1).max(160),
  authorRole: z.string().trim().min(1).max(160),
  organization: z.string().trim().max(160).nullable(),
  status: z.enum(["draft", "published"]),
  sortOrder: z.number().int().min(0).max(1_000_000),
};

export const TestimonialCreateSchema = z
  .object({
    ...testimonialFields,
    projectId: testimonialFields.projectId.default(null),
    organization: testimonialFields.organization.default(null),
    status: testimonialFields.status.default("draft"),
    sortOrder: testimonialFields.sortOrder.default(0),
  })
  .strict();

export const TestimonialUpdateSchema = z
  .object(testimonialFields)
  .partial()
  .strict()
  .refine((testimonial) => Object.keys(testimonial).length > 0, {
    message: "At least one testimonial field must be provided.",
  });

export const TestimonialRecordSchema = z
  .object({
    id: z.string().min(1).max(64),
    ...testimonialFields,
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .strict();

export type TestimonialCreate = z.infer<typeof TestimonialCreateSchema>;
export type TestimonialUpdate = z.infer<typeof TestimonialUpdateSchema>;
export type TestimonialRecord = z.infer<typeof TestimonialRecordSchema>;
