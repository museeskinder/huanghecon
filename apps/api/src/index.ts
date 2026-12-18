import { zValidator } from "@hono/zod-validator";
import {
  ContactRequestSchema,
  ProjectCreateSchema,
  ProjectUpdateSchema,
  TestimonialCreateSchema,
  TestimonialUpdateSchema,
  z,
} from "@huang-he/shared";
import { and, asc, desc, eq, isNull } from "drizzle-orm";
import { Hono } from "hono";
import { createDb } from "./db/client.js";
import {
  contactSubmissions,
  projects,
  testimonials,
} from "./db/schema.js";
import { accessAuth } from "./middleware/access.js";
import { toPublicProject } from "./project-response.js";
import { toPublicTestimonial } from "./testimonial-response.js";

interface Bindings {
  ACCESS_AUD?: string;
  ACCESS_TEAM_DOMAIN?: string;
  CONTACT_RECIPIENT_EMAIL?: string;
  CONTACT_SENDER_EMAIL?: string;
  DB: D1Database;
  EMAIL: SendEmail;
  PROJECT_IMAGES: R2Bucket;
  TURNSTILE_SECRET_KEY?: string;
}

type AppEnv = { Bindings: Bindings };

const app = new Hono<AppEnv>();
const admin = new Hono<AppEnv>();
const maxImageBytes = 5 * 1024 * 1024;
const allowedImageTypes = {
  "image/jpeg": { extension: "jpg", signature: (bytes: Uint8Array) =>
    bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff },
  "image/png": { extension: "png", signature: (bytes: Uint8Array) =>
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a },
  "image/webp": { extension: "webp", signature: (bytes: Uint8Array) =>
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP" },
} as const;

app.get("/health", async (c) => {
  await createDb(c.env.DB)
    .select({ id: projects.id })
    .from(projects)
    .limit(1);

  return c.json({ status: "ok" });
});

app.get("/api/projects", async (c) => {
  const requestedLimit = c.req.query("limit");
  const limit = requestedLimit === undefined ? 50 : Number(requestedLimit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    return c.json({ error: "Limit must be an integer from 1 to 50." }, 400);
  }

  const featuredOnly = c.req.query("featured") === "true";
  const conditions = [eq(projects.status, "published")];
  if (featuredOnly) conditions.push(eq(projects.isFeatured, true));

  const rows = await createDb(c.env.DB)
    .select({
      project: projects,
      testimonial: {
        quote: testimonials.quote,
        authorName: testimonials.authorName,
        authorRole: testimonials.authorRole,
        organization: testimonials.organization,
      },
    })
    .from(projects)
    .leftJoin(
      testimonials,
      and(
        eq(projects.selectedTestimonialId, testimonials.id),
        eq(projects.id, testimonials.projectId),
      ),
    )
    .where(and(...conditions))
    .orderBy(desc(projects.isFeatured), asc(projects.sortOrder))
    .limit(featuredOnly ? Math.min(limit, 3) : limit);

  return c.json({
    data: rows.map(({ project, testimonial }) =>
      toPublicProject(project, testimonial),
    ),
  });
});

app.get("/api/projects/:slug", async (c) => {
  const [project] = await createDb(c.env.DB)
    .select({
      project: projects,
      testimonial: {
        quote: testimonials.quote,
        authorName: testimonials.authorName,
        authorRole: testimonials.authorRole,
        organization: testimonials.organization,
      },
    })
    .from(projects)
    .leftJoin(
      testimonials,
      and(
        eq(projects.selectedTestimonialId, testimonials.id),
        eq(projects.id, testimonials.projectId),
      ),
    )
    .where(
      and(
        eq(projects.slug, c.req.param("slug")),
        eq(projects.status, "published"),
      ),
    )
    .limit(1);

  if (!project) return c.json({ error: "Project not found." }, 404);
  return c.json({
    data: toPublicProject(project.project, project.testimonial),
  });
});

app.get("/api/testimonials", async (c) => {
  const rows = await createDb(c.env.DB)
    .select()
    .from(testimonials)
    .where(eq(testimonials.status, "published"))
    .orderBy(asc(testimonials.sortOrder))
    .limit(50);

  return c.json({
    data: rows.map(toPublicTestimonial),
  });
});

app.get("/api/project-images/:projectId", async (c) => {
  const projectId = c.req.param("projectId");
  if (!isUuid(projectId)) return c.json({ error: "Image not found." }, 404);

  const [project] = await createDb(c.env.DB)
    .select({
      key: projects.coverImageKey,
    })
    .from(projects)
    .where(
      and(
        eq(projects.id, projectId),
        eq(projects.status, "published"),
      ),
    )
    .limit(1);
  if (!project?.key) return c.json({ error: "Image not found." }, 404);

  const image = await c.env.PROJECT_IMAGES.get(project.key);
  if (!image) return c.json({ error: "Image not found." }, 404);

  return new Response(image.body, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Content-Type": image.httpMetadata?.contentType ?? "application/octet-stream",
      ETag: image.httpEtag,
      "X-Content-Type-Options": "nosniff",
    },
  });
});

app.post(
  "/api/contact",
  zValidator("json", ContactRequestSchema),
  async (c) => {
    const submission = c.req.valid("json");
    if (submission.website.trim()) {
      return c.json({ error: "Submission could not be processed." }, 400);
    }

    const { CONTACT_RECIPIENT_EMAIL, CONTACT_SENDER_EMAIL, TURNSTILE_SECRET_KEY } =
      c.env;
    if (!CONTACT_RECIPIENT_EMAIL || !CONTACT_SENDER_EMAIL || !TURNSTILE_SECRET_KEY) {
      return c.json({ error: "Contact service is not configured." }, 503);
    }

    let turnstileResponse: Response;
    try {
      turnstileResponse = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: TURNSTILE_SECRET_KEY,
            response: submission.turnstileToken,
          }),
        },
      );
    } catch {
      return c.json({ error: "Spam verification is temporarily unavailable." }, 502);
    }

    if (!turnstileResponse.ok) {
      return c.json({ error: "Spam verification is temporarily unavailable." }, 502);
    }
    let responseBody: unknown;
    try {
      responseBody = await turnstileResponse.json();
    } catch {
      return c.json({ error: "Spam verification is temporarily unavailable." }, 502);
    }
    const verification = z
      .object({ success: z.boolean() })
      .passthrough()
      .safeParse(responseBody);
    if (!verification.success) {
      return c.json({ error: "Spam verification is temporarily unavailable." }, 502);
    }
    if (!verification.data.success) {
      return c.json({ error: "Spam verification failed." }, 400);
    }

    const id = crypto.randomUUID();
    await createDb(c.env.DB).insert(contactSubmissions).values({
      id,
      name: submission.name,
      email: submission.email,
      phone: submission.phone ?? null,
      message: submission.message,
    });

    try {
      await c.env.EMAIL.send({
        from: CONTACT_SENDER_EMAIL,
        to: CONTACT_RECIPIENT_EMAIL,
        replyTo: submission.email,
        subject: "New website contact submission",
        text: [
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Phone: ${submission.phone ?? "Not provided"}`,
          "",
          submission.message,
        ].join("\n"),
      });
    } catch {
      return c.json(
        { error: "The message was archived, but email delivery failed." },
        502,
      );
    }

    return c.json({ status: "accepted", id }, 202);
  },
);

admin.use("*", accessAuth);

admin.post("/projects", zValidator("json", ProjectCreateSchema), async (c) => {
  const values = c.req.valid("json");
  if (values.coverImageKey || values.coverImageAlt) {
    return c.json(
      { error: "Upload cover images after creating the project." },
      400,
    );
  }

  const [project] = await createDb(c.env.DB)
    .insert(projects)
    .values({
      id: crypto.randomUUID(),
      ...values,
      coverImageKey: null,
      coverImageAlt: null,
    })
    .onConflictDoNothing({ target: projects.slug })
    .returning();

  if (!project) return c.json({ error: "A project with this slug already exists." }, 409);
  return c.json({ data: project }, 201);
});

admin.patch(
  "/projects/:id",
  zValidator("json", ProjectUpdateSchema),
  async (c) => {
    const id = c.req.param("id");
    const changes = c.req.valid("json");
    const db = createDb(c.env.DB);
    const [existing] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1);
    if (!existing) return c.json({ error: "Project not found." }, 404);

    if (changes.selectedTestimonialId) {
      const [linkedTestimonial] = await db
        .select({ id: testimonials.id })
        .from(testimonials)
        .where(
          and(
            eq(testimonials.id, changes.selectedTestimonialId),
            eq(testimonials.projectId, id),
          ),
        )
        .limit(1);
      if (!linkedTestimonial) {
        return c.json(
          { error: "Selected testimonial must be linked to this project." },
          400,
        );
      }
    }

    if (
      (changes.coverImageKey !== undefined && changes.coverImageKey !== null) ||
      (changes.coverImageAlt !== undefined && changes.coverImageAlt !== null)
    ) {
      return c.json(
        { error: "Use the cover image upload route to set project images." },
        400,
      );
    }

    if (
      changes.slug &&
      changes.slug !== existing.slug &&
      (await db
        .select({ id: projects.id })
        .from(projects)
        .where(eq(projects.slug, changes.slug))
        .limit(1))[0]
    ) {
      return c.json({ error: "A project with this slug already exists." }, 409);
    }

    const nextStatus = changes.status ?? existing.status;
    const nextImageKey =
      "coverImageKey" in changes ? changes.coverImageKey : existing.coverImageKey;
    const nextImageAlt =
      "coverImageAlt" in changes ? changes.coverImageAlt : existing.coverImageAlt;
    if (nextStatus === "published" && (!nextImageKey || !nextImageAlt)) {
      return c.json(
        { error: "Published projects require a cover image and alternative text." },
        400,
      );
    }

    const [project] = await db
      .update(projects)
      .set({ ...changes, updatedAt: new Date().toISOString() })
      .where(eq(projects.id, id))
      .returning();
    return c.json({ data: project });
  },
);

admin.delete("/projects/:id", async (c) => {
  const id = c.req.param("id");
  const db = createDb(c.env.DB);
  const [existing] = await db
    .select({ key: projects.coverImageKey })
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);
  if (!existing) return c.json({ error: "Project not found." }, 404);

  await db.delete(projects).where(eq(projects.id, id));
  if (existing.key) {
    try {
      await c.env.PROJECT_IMAGES.delete(existing.key);
    } catch {
      return c.json(
        { error: "Project was deleted, but image cleanup failed." },
        502,
      );
    }
  }
  return c.body(null, 204);
});

admin.post("/projects/:id/cover", async (c) => {
  const id = c.req.param("id");
  if (!isUuid(id)) return c.json({ error: "Project not found." }, 404);

  const contentLength = Number(c.req.header("content-length"));
  if (
    !Number.isFinite(contentLength) ||
    contentLength < 1 ||
    contentLength > maxImageBytes + 64 * 1024
  ) {
    return c.json({ error: "Image upload must not exceed 5 MB." }, 413);
  }

  const [project] = await createDb(c.env.DB)
    .select({ id: projects.id, coverImageKey: projects.coverImageKey })
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);
  if (!project) return c.json({ error: "Project not found." }, 404);

  let form: FormData;
  try {
    form = await c.req.formData();
  } catch {
    return c.json({ error: "A valid multipart image upload is required." }, 400);
  }
  const file = form.get("file");
  const altResult = z.string().trim().min(1).max(200).safeParse(form.get("alt"));
  if (!(file instanceof File) || !altResult.success) {
    return c.json({ error: "Image file and alternative text are required." }, 400);
  }
  if (file.size < 1 || file.size > maxImageBytes) {
    return c.json({ error: "Image upload must not exceed 5 MB." }, 413);
  }

  const imageType =
    Object.hasOwn(allowedImageTypes, file.type) &&
    allowedImageTypes[file.type as keyof typeof allowedImageTypes];
  if (!imageType) {
    return c.json({ error: "Only JPEG, PNG, and WebP images are supported." }, 415);
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!imageType.signature(bytes)) {
    return c.json({ error: "Image content does not match its file type." }, 415);
  }

  const key = `projects/${id}/cover.${imageType.extension}`;
  await c.env.PROJECT_IMAGES.put(key, bytes, {
    httpMetadata: {
      contentType: file.type,
      cacheControl: "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
  const [updated] = await createDb(c.env.DB)
    .update(projects)
    .set({
      coverImageKey: key,
      coverImageAlt: altResult.data,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(projects.id, id))
    .returning({ id: projects.id });
  if (!updated) {
    try {
      await c.env.PROJECT_IMAGES.delete(key);
    } catch {
      return c.json(
        { error: "Project was not found and the uploaded image could not be cleaned up." },
        502,
      );
    }
    return c.json({ error: "Project not found." }, 404);
  }
  if (project.coverImageKey && project.coverImageKey !== key) {
    try {
      await c.env.PROJECT_IMAGES.delete(project.coverImageKey);
    } catch {
      return c.json(
        { error: "Image was updated, but the previous image could not be cleaned up." },
        502,
      );
    }
  }

  return c.json(
    { data: { coverImageUrl: `/api/project-images/${encodeURIComponent(id)}` } },
    project.coverImageKey ? 200 : 201,
  );
});

admin.post(
  "/testimonials",
  zValidator("json", TestimonialCreateSchema),
  async (c) => {
    const values = c.req.valid("json");
    const db = createDb(c.env.DB);
    if (values.projectId) {
      const [project] = await db
        .select({ id: projects.id })
        .from(projects)
        .where(eq(projects.id, values.projectId))
        .limit(1);
      if (!project) return c.json({ error: "Project not found." }, 404);
    }

    const id = crypto.randomUUID();
    const [testimonial] = await db
      .insert(testimonials)
      .values({ id, ...values })
      .returning();
    let selectedForProject = false;
    if (values.projectId) {
      const [selectedProject] = await db
        .update(projects)
        .set({
          selectedTestimonialId: id,
          updatedAt: new Date().toISOString(),
        })
        .where(
          and(
            eq(projects.id, values.projectId),
            isNull(projects.selectedTestimonialId),
          ),
        )
        .returning({ id: projects.id });
      selectedForProject = Boolean(selectedProject);
    }

    return c.json(
      { data: { ...testimonial, isSelectedForProject: selectedForProject } },
      201,
    );
  },
);

admin.get("/testimonials", async (c) => {
  const projectId = c.req.query("projectId");
  if (!projectId || !isUuid(projectId)) {
    return c.json({ error: "A valid projectId query is required." }, 400);
  }

  const db = createDb(c.env.DB);
  const [project] = await db
    .select({
      id: projects.id,
      selectedTestimonialId: projects.selectedTestimonialId,
    })
    .from(projects)
    .where(eq(projects.id, projectId))
    .limit(1);
  if (!project) return c.json({ error: "Project not found." }, 404);

  const rows = await db
    .select()
    .from(testimonials)
    .where(eq(testimonials.projectId, projectId))
    .orderBy(desc(testimonials.createdAt), desc(testimonials.id))
    .limit(50);

  return c.json({
    data: rows.map((testimonial) => ({
      ...testimonial,
      isSelectedForProject: testimonial.id === project.selectedTestimonialId,
    })),
  });
});

admin.patch(
  "/testimonials/:id",
  zValidator("json", TestimonialUpdateSchema),
  async (c) => {
    const id = c.req.param("id");
    const changes = c.req.valid("json");
    const db = createDb(c.env.DB);
    const [existing] = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.id, id))
      .limit(1);
    if (!existing) return c.json({ error: "Testimonial not found." }, 404);

    const nextProjectId =
      "projectId" in changes ? changes.projectId : existing.projectId;
    if (nextProjectId) {
      const [project] = await db
        .select({ id: projects.id })
        .from(projects)
        .where(eq(projects.id, nextProjectId))
        .limit(1);
      if (!project) return c.json({ error: "Project not found." }, 404);
    }

    const [testimonial] = await db
      .update(testimonials)
      .set({
        ...changes,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(testimonials.id, id))
      .returning();
    if (!testimonial) return c.json({ error: "Testimonial not found." }, 404);

    const projectChanged = nextProjectId !== existing.projectId;
    if (projectChanged && existing.projectId) {
      await db
        .update(projects)
        .set({
          selectedTestimonialId: null,
          updatedAt: new Date().toISOString(),
        })
        .where(
          and(
            eq(projects.id, existing.projectId),
            eq(projects.selectedTestimonialId, id),
          ),
        );
    }

    let selectedForProject = false;
    if (projectChanged && nextProjectId) {
      const [selectedProject] = await db
        .update(projects)
        .set({
          selectedTestimonialId: id,
          updatedAt: new Date().toISOString(),
        })
        .where(
          and(
            eq(projects.id, nextProjectId),
            isNull(projects.selectedTestimonialId),
          ),
        )
        .returning({ id: projects.id });
      selectedForProject = Boolean(selectedProject);
    } else if (nextProjectId) {
      const [project] = await db
        .select({ selectedTestimonialId: projects.selectedTestimonialId })
        .from(projects)
        .where(eq(projects.id, nextProjectId))
        .limit(1);
      selectedForProject = project?.selectedTestimonialId === id;
    }

    return c.json({
      data: { ...testimonial, isSelectedForProject: selectedForProject },
    });
  },
);

admin.delete("/testimonials/:id", async (c) => {
  const db = createDb(c.env.DB);
  const id = c.req.param("id");
  const [existing] = await db
    .select({ id: testimonials.id })
    .from(testimonials)
    .where(eq(testimonials.id, id))
    .limit(1);
  if (!existing) return c.json({ error: "Testimonial not found." }, 404);

  await db
    .update(projects)
    .set({
      selectedTestimonialId: null,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(projects.selectedTestimonialId, id));

  const [testimonial] = await db
    .delete(testimonials)
    .where(eq(testimonials.id, id))
    .returning({ id: testimonials.id });
  if (!testimonial) return c.json({ error: "Testimonial not found." }, 404);
  return c.body(null, 204);
});

app.route("/api/admin", admin);

function isUuid(value: string): boolean {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}

export { app };
export default app;
