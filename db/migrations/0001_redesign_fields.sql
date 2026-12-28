ALTER TABLE "experience" ADD COLUMN "points" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "label" text;--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN "role_highlight" text;