ALTER TABLE `projects` ADD `selected_testimonial_id` text;--> statement-breakpoint
CREATE UNIQUE INDEX `projects_selected_testimonial_unique` ON `projects` (`selected_testimonial_id`);--> statement-breakpoint
ALTER TABLE `testimonials` ADD `project_id` text REFERENCES projects(id) ON DELETE SET NULL;--> statement-breakpoint
CREATE INDEX `testimonials_project_created_idx` ON `testimonials` (`project_id`,`created_at`);