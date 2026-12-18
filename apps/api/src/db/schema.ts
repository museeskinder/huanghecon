import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const projects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    location: text("location").notNull(),
    year: integer("year"),
    shortDescription: text("short_description").notNull(),
    description: text("description").notNull(),
    coverImageKey: text("cover_image_key"),
    coverImageAlt: text("cover_image_alt"),
    selectedTestimonialId: text("selected_testimonial_id"),
    isFeatured: integer("is_featured", { mode: "boolean" })
      .notNull()
      .default(false),
    status: text("status", { enum: ["draft", "published"] })
      .notNull()
      .default("draft"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (table) => [
    uniqueIndex("projects_slug_unique").on(table.slug),
    uniqueIndex("projects_selected_testimonial_unique").on(
      table.selectedTestimonialId,
    ),
    index("projects_public_order_idx").on(
      table.status,
      table.isFeatured,
      table.sortOrder,
    ),
    check("projects_status_check", sql`${table.status} in ('draft', 'published')`),
    check("projects_year_check", sql`${table.year} is null or ${table.year} between 1900 and 9999`),
    check("projects_featured_check", sql`${table.isFeatured} in (0, 1)`),
    check("projects_sort_order_check", sql`${table.sortOrder} >= 0`),
    check(
      "projects_image_alt_pair_check",
      sql`(${table.coverImageKey} is null and ${table.coverImageAlt} is null) or (${table.coverImageKey} is not null and ${table.coverImageAlt} is not null)`,
    ),
    check(
      "projects_published_image_check",
      sql`${table.status} != 'published' or (${table.coverImageKey} is not null and ${table.coverImageAlt} is not null)`,
    ),
  ],
);

export const testimonials = sqliteTable(
  "testimonials",
  {
    id: text("id").primaryKey(),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "set null",
    }),
    quote: text("quote").notNull(),
    authorName: text("author_name").notNull(),
    authorRole: text("author_role").notNull(),
    organization: text("organization"),
    status: text("status", { enum: ["draft", "published"] })
      .notNull()
      .default("draft"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (table) => [
    index("testimonials_project_created_idx").on(
      table.projectId,
      table.createdAt,
    ),
    index("testimonials_public_order_idx").on(
      table.status,
      table.sortOrder,
    ),
    check(
      "testimonials_status_check",
      sql`${table.status} in ('draft', 'published')`,
    ),
    check("testimonials_sort_order_check", sql`${table.sortOrder} >= 0`),
  ],
);

export const contactSubmissions = sqliteTable(
  "contact_submissions",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    message: text("message").notNull(),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  },
  (table) => [index("contact_submissions_created_at_idx").on(table.createdAt)],
);

export type ProjectRow = typeof projects.$inferSelect;
export type NewProjectRow = typeof projects.$inferInsert;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type NewTestimonialRow = typeof testimonials.$inferInsert;
export type ContactSubmissionRow = typeof contactSubmissions.$inferSelect;
export type NewContactSubmissionRow = typeof contactSubmissions.$inferInsert;
