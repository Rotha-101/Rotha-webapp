ALTER TYPE "public"."storage_kind" ADD VALUE 'r2' BEFORE 'blob';--> statement-breakpoint
CREATE TABLE "capabilities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"title_km" text,
	"body" text NOT NULL,
	"body_km" text,
	"icon" text DEFAULT 'layers' NOT NULL,
	"href" text DEFAULT '#services' NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" uuid,
	CONSTRAINT "capabilities_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "organization_subtitle" text;--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "stage_tag" text;--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "learned" text;--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "achieved" text;--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "tags" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
ALTER TABLE "experience_roles" ADD COLUMN "is_active_role" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorial_chapters" ADD COLUMN "code" text;--> statement-breakpoint
ALTER TABLE "tutorial_chapters" ADD COLUMN "title_km" text;--> statement-breakpoint
ALTER TABLE "tutorial_chapters" ADD COLUMN "kicker" text;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "title_km" text;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "content_format" text DEFAULT 'markdown' NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "reading_minutes" integer DEFAULT 10 NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "svg_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "mermaid_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorial_lessons" ADD COLUMN "outline" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "tutorials" ADD COLUMN "cover_media_id" uuid;--> statement-breakpoint
ALTER TABLE "tutorials" ADD COLUMN "cover_url" text;--> statement-breakpoint
ALTER TABLE "capabilities" ADD CONSTRAINT "capabilities_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tutorials" ADD CONSTRAINT "tutorials_cover_media_id_media_id_fk" FOREIGN KEY ("cover_media_id") REFERENCES "public"."media"("id") ON DELETE restrict ON UPDATE no action;