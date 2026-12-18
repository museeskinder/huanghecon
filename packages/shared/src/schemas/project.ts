import { z } from "zod";

const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const projectFields = {
  slug: slugSchema,
  name: z.string().trim().min(1).max(160),
  location: z.string().trim().min(1).max(160),
  year: z.number().int().min(1900).max(9999).nullable(),
  shortDescription: z.string().trim().min(1).max(280),
  description: z.string().trim().min(1).max(10_000),
  coverImageKey: z.string().trim().min(1).max(512).nullable(),
  coverImageAlt: z.string().trim().min(1).max(200).nullable(),
  isFeatured: z.boolean(),
  status: z.enum(["draft", "published"]),
  sortOrder: z.number().int().min(0).max(1_000_000),
};

const selectedTestimonialId = z.string().uuid().nullable();

export const ProjectCreateSchema = z
  .object({
    ...projectFields,
    year: projectFields.year.default(null),
    coverImageKey: projectFields.coverImageKey.default(null),
    coverImageAlt: projectFields.coverImageAlt.default(null),
    isFeatured: projectFields.isFeatured.default(false),
    status: projectFields.status.default("draft"),
    sortOrder: projectFields.sortOrder.default(0),
  })
  .strict()
  .superRefine((project, context) => {
    if (Boolean(project.coverImageKey) !== Boolean(project.coverImageAlt)) {
      context.addIssue({
        code: "custom",
        message: "Cover image and alternative text must be provided together.",
        path: ["coverImageAlt"],
      });
    }

    if (
      project.status === "published" &&
      (!project.coverImageKey || !project.coverImageAlt)
    ) {
      context.addIssue({
        code: "custom",
        message: "Published projects require a cover image and alternative text.",
        path: ["coverImageKey"],
      });
    }
  });

export const ProjectUpdateSchema = z
  .object({
    ...projectFields,
    selectedTestimonialId,
  })
  .partial()
  .strict()
  .superRefine((project, context) => {
    const hasImageKey = Object.hasOwn(project, "coverImageKey");
    const hasImageAlt = Object.hasOwn(project, "coverImageAlt");
    if (hasImageKey !== hasImageAlt) {
      context.addIssue({
        code: "custom",
        message: "Cover image and alternative text must be updated together.",
        path: [hasImageKey ? "coverImageAlt" : "coverImageKey"],
      });
    }

    if (
      hasImageKey &&
      Boolean(project.coverImageKey) !== Boolean(project.coverImageAlt)
    ) {
      context.addIssue({
        code: "custom",
        message: "Cover image and alternative text must be provided together.",
        path: ["coverImageAlt"],
      });
    }
  })
  .refine((project) => Object.keys(project).length > 0, {
    message: "At least one project field must be provided.",
  });

export const ProjectRecordSchema = z
  .object({
    id: z.string().min(1).max(64),
    ...projectFields,
    selectedTestimonialId,
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .strict();

export type ProjectCreate = z.infer<typeof ProjectCreateSchema>;
export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>;
export type ProjectRecord = z.infer<typeof ProjectRecordSchema>;
