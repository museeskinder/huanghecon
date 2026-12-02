CREATE TABLE `contact_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text,
	`message` text NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `contact_submissions_created_at_idx` ON `contact_submissions` (`created_at`);--> statement-breakpoint
CREATE TABLE `projects` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`location` text NOT NULL,
	`year` integer,
	`short_description` text NOT NULL,
	`description` text NOT NULL,
	`cover_image_key` text,
	`cover_image_alt` text,
	`is_featured` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	CONSTRAINT "projects_status_check" CHECK("projects"."status" in ('draft', 'published')),
	CONSTRAINT "projects_year_check" CHECK("projects"."year" is null or "projects"."year" between 1900 and 9999),
	CONSTRAINT "projects_featured_check" CHECK("projects"."is_featured" in (0, 1)),
	CONSTRAINT "projects_sort_order_check" CHECK("projects"."sort_order" >= 0),
	CONSTRAINT "projects_image_alt_pair_check" CHECK(("projects"."cover_image_key" is null and "projects"."cover_image_alt" is null) or ("projects"."cover_image_key" is not null and "projects"."cover_image_alt" is not null)),
	CONSTRAINT "projects_published_image_check" CHECK("projects"."status" != 'published' or ("projects"."cover_image_key" is not null and "projects"."cover_image_alt" is not null))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `projects_slug_unique` ON `projects` (`slug`);--> statement-breakpoint
CREATE INDEX `projects_public_order_idx` ON `projects` (`status`,`is_featured`,`sort_order`);--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` text PRIMARY KEY NOT NULL,
	`quote` text NOT NULL,
	`author_name` text NOT NULL,
	`author_role` text NOT NULL,
	`organization` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	CONSTRAINT "testimonials_status_check" CHECK("testimonials"."status" in ('draft', 'published')),
	CONSTRAINT "testimonials_sort_order_check" CHECK("testimonials"."sort_order" >= 0)
);
--> statement-breakpoint
CREATE INDEX `testimonials_public_order_idx` ON `testimonials` (`status`,`sort_order`);