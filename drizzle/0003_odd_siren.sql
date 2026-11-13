CREATE TABLE "research_papers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"subtitle" text,
	"slug" text NOT NULL,
	"category" text NOT NULL,
	"authors" text[] NOT NULL,
	"affiliations" text[] NOT NULL,
	"publication_venue" text,
	"doi" text,
	"abstract" text NOT NULL,
	"content" text NOT NULL,
	"pdf_url" text,
	"cover_media_id" uuid,
	"status" "content_status" DEFAULT 'published' NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reading_time_minutes" integer DEFAULT 12 NOT NULL,
	"citation_bibtex" text,
	"keywords" text[] NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" uuid,
	CONSTRAINT "research_papers_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_cover_media_id_media_id_fk" FOREIGN KEY ("cover_media_id") REFERENCES "public"."media"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "research_papers_slug_idx" ON "research_papers" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "research_papers_category_idx" ON "research_papers" USING btree ("category");--> statement-breakpoint
CREATE INDEX "research_papers_status_idx" ON "research_papers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "research_papers_published_at_idx" ON "research_papers" USING btree ("published_at");