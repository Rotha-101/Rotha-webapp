CREATE TABLE `article_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `article_categories_slug_unique` ON `article_categories` (`slug`);
CREATE TABLE `articles` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`summary` text NOT NULL,
	`content` text NOT NULL,
	`cover_media_id` text,
	`category_id` text,
	`tags` text DEFAULT '[]' NOT NULL,
	`author_id` text,
	`reading_time_minutes` integer DEFAULT 5 NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`published_at` integer,
	`view_count` integer DEFAULT 0 NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`category_id`) REFERENCES `article_categories`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`author_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `articles_slug_unique` ON `articles` (`slug`);
CREATE INDEX `articles_slug_idx` ON `articles` (`slug`);
CREATE INDEX `articles_status_idx` ON `articles` (`status`);
CREATE INDEX `articles_published_at_idx` ON `articles` (`published_at`);
CREATE TABLE `audit_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`user_name` text NOT NULL,
	`action` text NOT NULL,
	`module` text NOT NULL,
	`record_id` text,
	`change_summary` text NOT NULL,
	`details` text,
	`ip` text,
	`user_agent` text,
	`status` text DEFAULT 'SUCCESS' NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `audit_logs_created_at_idx` ON `audit_logs` (`created_at`);
CREATE INDEX `audit_logs_module_idx` ON `audit_logs` (`module`);
CREATE INDEX `audit_logs_user_idx` ON `audit_logs` (`user_id`);
CREATE TABLE `comments` (
	`id` text PRIMARY KEY NOT NULL,
	`target_type` text NOT NULL,
	`target_id` text NOT NULL,
	`author_name` text NOT NULL,
	`author_email` text NOT NULL,
	`content` text NOT NULL,
	`status` text DEFAULT 'approved' NOT NULL,
	`created_at` integer NOT NULL
);

CREATE INDEX `comments_target_idx` ON `comments` (`target_type`,`target_id`);
CREATE INDEX `comments_status_idx` ON `comments` (`status`);
CREATE TABLE `course_chapters` (
	`id` text PRIMARY KEY NOT NULL,
	`course_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `course_chapters_course_idx` ON `course_chapters` (`course_id`,`sort_order`);
CREATE TABLE `course_enrollments` (
	`id` text PRIMARY KEY NOT NULL,
	`course_id` text NOT NULL,
	`user_id` text,
	`guest_token` text,
	`progress_percent` integer DEFAULT 0 NOT NULL,
	`completed_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `course_enrollments_course_idx` ON `course_enrollments` (`course_id`);
CREATE INDEX `course_enrollments_user_idx` ON `course_enrollments` (`user_id`);
CREATE INDEX `course_enrollments_guest_idx` ON `course_enrollments` (`guest_token`);
CREATE TABLE `course_lessons` (
	`id` text PRIMARY KEY NOT NULL,
	`chapter_id` text NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`content` text NOT NULL,
	`video_url` text,
	`duration_minutes` integer DEFAULT 10 NOT NULL,
	`code_snippet` text,
	`language` text DEFAULT 'python' NOT NULL,
	`exercise_prompt` text,
	`quiz` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`chapter_id`) REFERENCES `course_chapters`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `course_lessons_chapter_idx` ON `course_lessons` (`chapter_id`,`sort_order`);
CREATE UNIQUE INDEX `course_lessons_chapter_slug_idx` ON `course_lessons` (`chapter_id`,`slug`);
CREATE TABLE `courses` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`description` text NOT NULL,
	`cover_media_id` text,
	`instructor_name` text DEFAULT 'Chea Rotha' NOT NULL,
	`instructor_title` text DEFAULT 'Data Scientist & ML Engineer' NOT NULL,
	`difficulty` text DEFAULT 'intermediate' NOT NULL,
	`estimated_duration` text DEFAULT '2 hours' NOT NULL,
	`prerequisites` text DEFAULT '[]' NOT NULL,
	`objectives` text DEFAULT '[]' NOT NULL,
	`category` text DEFAULT 'Machine Learning' NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `courses_slug_unique` ON `courses` (`slug`);
CREATE INDEX `courses_slug_idx` ON `courses` (`slug`);
CREATE TABLE `experience_roles` (
	`id` text PRIMARY KEY NOT NULL,
	`company` text NOT NULL,
	`position` text NOT NULL,
	`logo_media_id` text NOT NULL,
	`start_month` text NOT NULL,
	`end_month` text NOT NULL,
	`bullets` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`logo_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE TABLE `faq_items` (
	`id` text PRIMARY KEY NOT NULL,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE TABLE `learning_resources` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`category` text DEFAULT 'cheatsheet' NOT NULL,
	`url` text NOT NULL,
	`media_id` text,
	`is_free` integer DEFAULT true NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE TABLE `lesson_progress` (
	`id` text PRIMARY KEY NOT NULL,
	`enrollment_id` text NOT NULL,
	`lesson_id` text NOT NULL,
	`completed` integer DEFAULT true NOT NULL,
	`completed_at` integer NOT NULL,
	FOREIGN KEY (`enrollment_id`) REFERENCES `course_enrollments`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE UNIQUE INDEX `lesson_progress_enrollment_lesson_idx` ON `lesson_progress` (`enrollment_id`,`lesson_id`);
CREATE TABLE `login_attempts` (
	`id` text PRIMARY KEY NOT NULL,
	`email_lower` text NOT NULL,
	`ip` text,
	`success` integer NOT NULL,
	`created_at` integer NOT NULL
);

CREATE INDEX `login_attempts_email_idx` ON `login_attempts` (`email_lower`,`created_at`);
CREATE INDEX `login_attempts_ip_idx` ON `login_attempts` (`ip`,`created_at`);
CREATE TABLE `media` (
	`id` text PRIMARY KEY NOT NULL,
	`storage` text DEFAULT 'r2' NOT NULL,
	`key` text NOT NULL,
	`url` text NOT NULL,
	`original_filename` text NOT NULL,
	`mime` text NOT NULL,
	`bytes` integer NOT NULL,
	`width` integer NOT NULL,
	`height` integer NOT NULL,
	`blur_data_url` text,
	`alt` text DEFAULT '' NOT NULL,
	`created_by` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `media_key_unique` ON `media` (`key`);
CREATE TABLE `newsletter_subscribers` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`is_active` integer DEFAULT true NOT NULL,
	`source` text DEFAULT 'website' NOT NULL,
	`created_at` integer NOT NULL
);

CREATE UNIQUE INDEX `newsletter_subscribers_email_unique` ON `newsletter_subscribers` (`email`);
CREATE TABLE `projects` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`domain` text NOT NULL,
	`href` text NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`description` text NOT NULL,
	`role` text NOT NULL,
	`stack` text NOT NULL,
	`screenshot_media_id` text NOT NULL,
	`screenshot_alt` text NOT NULL,
	`link_label` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`screenshot_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `projects_one_featured` ON `projects` (`featured`) WHERE "projects"."featured" = 1;
CREATE TABLE `research_papers` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`subtitle` text,
	`slug` text NOT NULL,
	`category` text NOT NULL,
	`authors` text NOT NULL,
	`affiliations` text NOT NULL,
	`publication_venue` text,
	`doi` text,
	`abstract` text NOT NULL,
	`content` text NOT NULL,
	`pdf_url` text,
	`cover_media_id` text,
	`status` text DEFAULT 'published' NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`published_at` integer NOT NULL,
	`reading_time_minutes` integer DEFAULT 12 NOT NULL,
	`citation_bibtex` text,
	`keywords` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `research_papers_slug_unique` ON `research_papers` (`slug`);
CREATE INDEX `research_papers_slug_idx` ON `research_papers` (`slug`);
CREATE INDEX `research_papers_category_idx` ON `research_papers` (`category`);
CREATE INDEX `research_papers_status_idx` ON `research_papers` (`status`);
CREATE INDEX `research_papers_published_at_idx` ON `research_papers` (`published_at`);
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`expires_at` integer NOT NULL,
	`ip` text,
	`user_agent` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE INDEX `sessions_user_idx` ON `sessions` (`user_id`);
CREATE TABLE `site_settings` (
	`id` integer PRIMARY KEY DEFAULT 1 NOT NULL,
	`profile` text NOT NULL,
	`seo` text NOT NULL,
	`hero` text NOT NULL,
	`about` text NOT NULL,
	`cta` text NOT NULL,
	`trust_bar` text NOT NULL,
	`section_headers` text NOT NULL,
	`hero_portrait_media_id` text NOT NULL,
	`about_photo_media_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`hero_portrait_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`about_photo_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "site_settings_singleton" CHECK("site_settings"."id" = 1)
);

CREATE TABLE `tech_groups` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`descriptor` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE TABLE `tech_items` (
	`id` text PRIMARY KEY NOT NULL,
	`group_id` text NOT NULL,
	`name` text NOT NULL,
	`href` text NOT NULL,
	`logo_media_id` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`group_id`) REFERENCES `tech_groups`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`logo_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `tech_items_group_idx` ON `tech_items` (`group_id`,`sort_order`);
CREATE TABLE `tech_news` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`summary` text NOT NULL,
	`content` text NOT NULL,
	`cover_media_id` text,
	`category` text NOT NULL,
	`source_name` text,
	`source_url` text,
	`is_curated_summary` integer DEFAULT true NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`published_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `tech_news_slug_unique` ON `tech_news` (`slug`);
CREATE INDEX `tech_news_slug_idx` ON `tech_news` (`slug`);
CREATE INDEX `tech_news_category_idx` ON `tech_news` (`category`);
CREATE TABLE `testimonials` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`title` text NOT NULL,
	`quote` text NOT NULL,
	`avatar_media_id` text,
	`initials` text,
	`tone` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`avatar_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "testimonials_avatar" CHECK("testimonials"."avatar_media_id" IS NOT NULL OR ("testimonials"."initials" IS NOT NULL AND "testimonials"."tone" IS NOT NULL))
);

CREATE TABLE `trust_marks` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`href` text,
	`logo_media_id` text,
	`size` text DEFAULT 'md' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`logo_media_id`) REFERENCES `media`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE TABLE `tutorial_chapters` (
	`id` text PRIMARY KEY NOT NULL,
	`tutorial_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`tutorial_id`) REFERENCES `tutorials`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `tutorial_chapters_tutorial_idx` ON `tutorial_chapters` (`tutorial_id`,`sort_order`);
CREATE TABLE `tutorial_lessons` (
	`id` text PRIMARY KEY NOT NULL,
	`chapter_id` text NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`content` text NOT NULL,
	`code_snippet` text,
	`language` text DEFAULT 'python' NOT NULL,
	`expected_output` text,
	`is_interactive` integer DEFAULT true NOT NULL,
	`quiz` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`chapter_id`) REFERENCES `tutorial_chapters`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `tutorial_lessons_chapter_idx` ON `tutorial_lessons` (`chapter_id`,`sort_order`);
CREATE UNIQUE INDEX `tutorial_lessons_chapter_slug_idx` ON `tutorial_lessons` (`chapter_id`,`slug`);
CREATE TABLE `tutorials` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`description` text NOT NULL,
	`category` text NOT NULL,
	`icon` text DEFAULT 'code' NOT NULL,
	`difficulty` text DEFAULT 'beginner' NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`updated_by` text,
	FOREIGN KEY (`updated_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX `tutorials_slug_unique` ON `tutorials` (`slug`);
CREATE INDEX `tutorials_slug_idx` ON `tutorials` (`slug`);
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`role` text DEFAULT 'editor' NOT NULL,
	`password_hash` text NOT NULL,
	`is_active` integer DEFAULT true NOT NULL,
	`last_login_at` integer,
	`password_changed_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);

CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);
-- Cloudflare D1 Data Export
-- Generated on 2026-11-13T02:14:02.480Z
PRAGMA foreign_keys = OFF;
BEGIN TRANSACTION;

-- Table: users (1 rows)
INSERT OR REPLACE INTO `users` (`id`, `email`, `name`, `role`, `password_hash`, `is_active`, `last_login_at`, `password_changed_at`, `created_at`, `updated_at`) VALUES ('ab272db9-d15b-4e55-a1f2-01990d95f4f8', 'admin.chearotha@gmail.com', 'Chea Rotha', 'admin', 'scrypt$32768$8$1$/jF2H5/f1PhLR7VZ9+iySA==$qSMkQ7UNUxjrDYJ7oFBilOFdEa2r3xh/qVG3CUkvVjq+eQ1/I+uhT0KOgPxO6jDYnNpk/SMj1PMedpS5aWm1Eg==', 1, 1793683011374, 1793596725188, 1793594251935, 1793596725188);

-- Table: media (40 rows)
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('e950ea3a-af50-4415-977a-b309cb967ac5', 'local', 'media/2026/41bbda76-792f-4101-ae14-9dd3f7639491.jpg', '/uploads/media/2026/41bbda76-792f-4101-ae14-9dd3f7639491.jpg', 'chea-rotha-avatar.jpg', 'image/jpeg', 96197, 960, 960, 'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoKAAoAAsBMJagCdADdnFGmsAD+awmXa0bapw+tMEZEOO0bgbuLgF1oQJ1W24E58jjHqf5ISoqjeyShqrZ8cd/CTgJI1dvXOj36MT8AAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('310a7913-9a53-4d1f-a68f-fbcbfa6065d2', 'local', 'media/2026/dbb691bf-6d4c-4d21-9760-98acd3974894.png', '/uploads/media/2026/dbb691bf-6d4c-4d21-9760-98acd3974894.png', 'chea-rotha-portrait.png', 'image/png', 1206603, 824, 896, 'data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACwAQCdASoJAAoAAsBMJYwAAlqwMkAAAP74qcaLQz4+p/NOw/YWRn7uqdWRp5vxZRrpcWvBTLhSa9BMaSQAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('5d0ab41c-08ca-4752-b7f7-d6bc3ba758e7', 'local', 'media/2026/e75c845c-7982-4ae7-8852-5b2abb07671e.png', '/uploads/media/2026/e75c845c-7982-4ae7-8852-5b2abb07671e.png', 'swg-dispatch-ems.png', 'image/png', 152300, 1911, 649, 'data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAACQAQCdASoKAAMAAsBMJZwAAudZuFQA/vizJqrHAwCS0swA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('cd684d45-3b61-4394-822a-43b395fc1dbf', 'local', 'media/2026/92bdfd41-7120-4bfa-ba00-c55b38bb00b4.jpg', '/uploads/media/2026/92bdfd41-7120-4bfa-ba00-c55b38bb00b4.jpg', 'laptop-price.jpg', 'image/jpeg', 188111, 1800, 1012, 'data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoKAAYAAsBMJYgCsAEVIt0AwAD+67ztPrAjAU0Rh/kntVuTnBADcJbZGH5tNJSKvWOALFwOeyoBLbn8rjS/ybpaZ2fAAi2AAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('fd1d8052-9b3a-4619-a24a-f3b0a1a1b5a6', 'local', 'media/2026/0d2bd74c-e9d6-447c-b87f-763263231036.webp', '/uploads/media/2026/0d2bd74c-e9d6-447c-b87f-763263231036.webp', 'tourism-forecast.webp', 'image/webp', 102680, 1024, 614, 'data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAwAgCdASoKAAYAAsBMJbACdGuAAuGSydsJgADOKeeEqOFoLJeraW7VNYo5yES5eDk7PnnN/4j+euED9sauGQuUm+NEZMYOUAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('9657b418-ca23-4db2-92e4-cca40dd5e9c6', 'local', 'media/2026/4f0699a6-37da-4415-8a68-0957a4704423.jpg', '/uploads/media/2026/4f0699a6-37da-4415-8a68-0957a4704423.jpg', 'crop-yield.jpg', 'image/jpeg', 219056, 1200, 600, 'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACwAQCdASoKAAUAAsBMJbACdADWdDTgAPZGxjMgmghFeQMd+E6qwjOh6scja+lg/Y3uESr8mSlyyGwZTAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('cb6ee4c8-dbfe-4e4d-9caf-72fadf776604', 'local', 'media/2026/0958d939-5be8-4e87-943c-0d549990c6c2.jpg', '/uploads/media/2026/0958d939-5be8-4e87-943c-0d549990c6c2.jpg', 'hotel-db.jpg', 'image/jpeg', 1473241, 3840, 2160, 'data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAQCdASoKAAYAAsBMJZACdAEfbeeM9+AA/pgqGGo4tMjvJNbBQdoO4Kw8JHgMYinLg73XKaQX1NLaerxkGAAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('b916d04b-be90-4fc5-99a1-4fc01d2ca340', 'local', 'media/2026/66505667-05a8-4a0c-8983-6629a91b1234.png', '/uploads/media/2026/66505667-05a8-4a0c-8983-6629a91b1234.png', 'schniectech.png', 'image/png', 7439, 200, 40, 'data:image/webp;base64,UklGRmQAAABXRUJQVlA4WAoAAAAQAAAACQAAAQAAQUxQSBUAAAAAUyxNMik3VlErKX9yYI99hVxVfmoAVlA4ICgAAABwAQCdASoKAAIAAsBMJaACdAFAAAD+5s7ZZnCvZf/zBP/f7/v964gA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('76a36a7b-10a2-488d-a6ba-eeb4f2dafb71', 'local', 'media/2026/87b6b63d-e0e3-42d8-b388-c98718f8f2ea.svg', '/uploads/media/2026/87b6b63d-e0e3-42d8-b388-c98718f8f2ea.svg', 'ministry-of-planning.svg', 'image/svg+xml', 1272, 220, 48, NULL, '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('cbb02ffb-26cd-4780-b7d1-3b7a624dd493', 'local', 'media/2026/fb692400-4242-41c5-be0a-5734da0317f2.svg', '/uploads/media/2026/fb692400-4242-41c5-be0a-5734da0317f2.svg', 'sunrise-institute.svg', 'image/svg+xml', 1063, 200, 48, NULL, '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('2b3e60f4-52d2-47c0-8778-ad36b0500cf8', 'local', 'media/2026/b1dc20e6-23d6-4928-a784-2acdf67d5d57.png', '/uploads/media/2026/b1dc20e6-23d6-4928-a784-2acdf67d5d57.png', 'phauk-sokkhey.png', 'image/png', 138842, 379, 339, 'data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoKAAkAAsBMJQBOgB8xlTr/1QAA/soePuIHX7tzqjys8AJDLorfEataoiPx3MvTlsZXTy44k9ci0Yd2kDOrU7dZ72bocHmsy23QAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('12e1a075-381e-4dfc-bf53-3e5705e320cc', 'local', 'media/2026/63bce65c-72e4-4991-9342-46c6f9d7ffcb.png', '/uploads/media/2026/63bce65c-72e4-4991-9342-46c6f9d7ffcb.png', 'pakrina-long.png', 'image/png', 545331, 758, 700, 'data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoKAAkAAsBMJYwCdAYqXkfDdhPgAP75q1hjP+j1KESDry2sZ7yKOaT4loSVXmMGYTfWn5bmBfDglEJ7hvKAU0+zf5AG+QD+AAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('dc73bd3d-88e2-43f8-a6b9-210bae16ca06', 'local', 'media/2026/b1901deb-414d-4492-ae12-dd41647c4605.png', '/uploads/media/2026/b1901deb-414d-4492-ae12-dd41647c4605.png', 'antigravity.png', 'image/png', 10206, 512, 512, 'data:image/webp;base64,UklGRqQAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAAEADn6BEQABAAABAJ///6QAAQACACz4/Pz5MQACBAB4//f3/3kAAwEAtv/8/P++AAEAGvHscW/q8CAAAF//SgAARf9gAADMrQAFBQCnzwCF3RgAAQEAFNuEjiMAAgAAAQAkgQBWUDggGAAAADABAJ0BKgoACgACwEwlpAADcAD++B+AAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('eeaa02f9-2f3c-4f37-8a25-74c616ebd5ff', 'local', 'media/2026/0ed0dd2a-5ad8-439f-8f8c-747def9e2a31.png', '/uploads/media/2026/0ed0dd2a-5ad8-439f-8f8c-747def9e2a31.png', 'cursor.png', 'image/png', 2981, 225, 256, 'data:image/webp;base64,UklGRrIAAABXRUJQVlA4WAoAAAAQAAAACAAACQAAQUxQSFsAAAAAAgAJfOp7CQACBGXo//3/5mYIpaigo6OerKmG+6ojAAEBAA3M+f/4lRUCAID/+fz6/3wAJ/D1/f34/4AAof/0u//7/3My//+yAVTX/4K/5VIBAgALf8N9CwACAFZQOCAwAAAAMAEAnQEqCQAKAALATCWkAANwAP72Zd/9U4AqiZ5r6CdnmqGzjqRgxzwdzdzgAAAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('18bf8df2-d80b-4549-b86a-558dc29a9cb2', 'local', 'media/2026/6697bc77-e4bb-4da5-8b08-90ed1f0d30b9.svg', '/uploads/media/2026/6697bc77-e4bb-4da5-8b08-90ed1f0d30b9.svg', 'vscode.svg', 'image/svg+xml', 3345, 100, 100, NULL, '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('b4265c1e-89b2-483b-a623-530806cd9755', 'local', 'media/2026/a298e63a-e9e2-4bd6-86d5-60df10bc13f6.png', '/uploads/media/2026/a298e63a-e9e2-4bd6-86d5-60df10bc13f6.png', 'codex.png', 'image/png', 12395, 512, 512, 'data:image/webp;base64,UklGRqIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGQAAAABcBvbtqpcrAto5VsJuNMDtbinnpFRgDuhO6E773LaiIgwkjJFxaUYiMwbMBhZUo8QYMFQJkj2IfgLxwO1EP4QKFRR9+KwOuHoRqSNsDWPhgb8BBg7lXL4g7G0EJkkW+E8UMgAVlA4IBgAAAAwAQCdASoKAAoAAsBMJaQAA3AA/vgfgAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('3e1df266-2e29-4e53-a9a3-eabd2abaefbd', 'local', 'media/2026/51a16988-a366-4698-847d-9eab1d73c941.svg', '/uploads/media/2026/51a16988-a366-4698-847d-9eab1d73c941.svg', 'jupyter.svg', 'image/svg+xml', 914, 24, 24, NULL, '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('8fa03309-72c2-47fc-b673-6648b8b96427', 'local', 'media/2026/0acc1ddc-ecbf-49d4-a2b7-0e6e6c266e97.png', '/uploads/media/2026/0acc1ddc-ecbf-49d4-a2b7-0e6e6c266e97.png', 'rstudio.png', 'image/png', 16645, 512, 512, 'data:image/webp;base64,UklGRsoAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSF8AAAABcGLb1rK8b4y/DIRK9aRZJkB3d3cnOSTal345iTlERBmUmD2te4YoieODT1xsvGIm+wW7DZXCJglV7TMPxMfw1D6jfOIIzxbkQvfgh4qNe7s6jx/WP4qJErP+eNUNUQBWUDggRAAAADACAJ0BKgoACgACwEwloAJ0ugADHWdCoB9AAP6ztmDzUZy6iChwcZdO7VMgQ4Vnk9+Pmx9LlI3/FAKRw538Vk+K4IAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('87a0e796-7708-4bcd-be99-cf5cef038d9b', 'local', 'media/2026/36ed44e9-0215-4cd9-ab5f-4d014b5fd140.png', '/uploads/media/2026/36ed44e9-0215-4cd9-ab5f-4d014b5fd140.png', 'pycharm.png', 'image/png', 39714, 512, 512, 'data:image/webp;base64,UklGRgQBAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAAABRmsBISQAAQJgyP3/vN1rAAQe+P/9/P3/ygkANfz9/v/8+/+3F0r//v7////8/05f//3////9/9QFd//5//3//f/lGHj/+/z//fv6/04EX+L94Pv//e5aAQAbWhI3d1cRAABWUDggeAAAADACAJ0BKgoACgACwEwlsAJ0ugAC/i0FIhogAMlkSXi4cGT3T+aFoCE5H/9A6cOjik8oR3rxsNlbbM/Jp6Z5pD3zuGNcsIhxivq3W4n8GpCRltXZsOlW1//Ti1/qb9/ll+r50/geu4nXyVX1d73//RxuoPz8cWoAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('00f75c10-178a-4c6a-bd14-a196f7ceea40', 'local', 'media/2026/3bbe6482-c502-49ce-88b4-b26c78ee887e.png', '/uploads/media/2026/3bbe6482-c502-49ce-88b4-b26c78ee887e.png', 'spyder.png', 'image/png', 21128, 512, 512, 'data:image/webp;base64,UklGRsIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAZKqcsHmmpYKlReh/irdLfnIBKJfeQ35oLKKpcYSntsNwACeDBAATWLODVgCbImq9t3iQAIOHRg3bPRUkw17CkgAFr7c8AacfI4YLAApexqGhAgBjWQAeAzXeZJp/kKwyo7XChABWUDggNgAAAJABAJ0BKgoACgACwEwloAJ0ugADmAD+8fGdAmNkrdOQQkRP6iiW67xaUa/+Wf+f3xd6MAAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('dfeaf83e-fc92-4795-a2f0-a0db0d7b77dc', 'local', 'media/2026/d09c08b2-5144-43d1-8a09-5f7bc6840265.png', '/uploads/media/2026/d09c08b2-5144-43d1-8a09-5f7bc6840265.png', 'eclipse.png', 'image/png', 21633, 512, 480, 'data:image/webp;base64,UklGRtAAAABXRUJQVlA4WAoAAAAQAAAACQAACAAAQUxQSFsAAAABcFzbttL8MVCAdwlD1qsGRizmkBTg7p4C0sCX+9AiImIWRBgX5/uGHOHmr4YbNJVNOwUDIxuaHhsNQDWL2a8BM5vmNj02ZmRFew0wZENu9hw3S0RJef5fUkcAAFZQOCBOAAAA0AEAnQEqCgAJAALATCWwAnQBDqrhicAA/DMbmevV0OGrNIirvm0Eea2camSAuOCDwq9r74uqADfqqHuVgmapt/w03yR4gSQ/GHsmAAAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('cd196b51-d681-4605-bd97-71721a91ea4c', 'local', 'media/2026/7d0bf958-db48-4eab-bf25-e29bfce08fb5.png', '/uploads/media/2026/7d0bf958-db48-4eab-bf25-e29bfce08fb5.png', 'python.png', 'image/png', 37750, 512, 512, 'data:image/webp;base64,UklGRvAAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAwAvo/T9xyUAAwQAaqTb//9tAAQYYYi4t/P/kG0jtP/9///+/67/tvf/89PW3Lun/+f1/6iuzMbK8//nvP+3/v////z/rCVllf/xq7GAXRgFAHD//+OtaAAEAwAmu+7ily4AAwBWUDggZAAAABACAJ0BKgoACgACwEwlsAJ0ARfpWusWcxwA/heWSSQbkQjNuNR35QPUiCi8ytmEEkDMZkPzW6ZbWGCHFhrKR1ff3QPa13kx/kEuLig//iHYatwW77udEXI6DkeahPpTIJKAAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('661250ba-a845-4da7-a753-785ce406e8b2', 'local', 'media/2026/94a98a7b-e8f0-466b-b230-2bf2d92f0b46.png', '/uploads/media/2026/94a98a7b-e8f0-466b-b230-2bf2d92f0b46.png', 'numpy.png', 'image/png', 18286, 512, 512, 'data:image/webp;base64,UklGRsQAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAQIAHM7WIgABAQBSuXhfYm24UwAsf+GGUll00HkitZwAKuHnNgCqr6//KGZZPcJn4qOq/4Wsp5T/WFU7ubS74KFxghmsr6Z6cv+bL8Jj46cNFBf7mZb/X04WAQEAUXF9fgYAAQBWUDggOAAAANABAJ0BKgoACgACwEwlkAJ0APRxpPwAAP73x3KGnJbjIdwj0qVhRUJqsmWlzsdTkLdeunu/7gAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('e5e6cb32-72d9-4e68-a07b-f1ec869f7ebb', 'local', 'media/2026/b20369e3-066e-4599-aa8e-7ffc1a95542e.png', '/uploads/media/2026/b20369e3-066e-4599-aa8e-7ffc1a95542e.png', 'pandas.png', 'image/png', 4863, 512, 512, 'data:image/webp;base64,UklGRtgAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAAIAME8AFdo3AAAEAHO9ABTbNwAAH3FbgFdV0DkAADbbS1Sxj8c7AAA111FnZ1/POgAANdlVbW1jyzkAADfTfbBaWdA5AAA13EVPgWVnIAAAM+UMALx8AAMAADPlCwBIMAACAABWUDggTAAAADACAJ0BKgoACgACwEwlsAAPgBFwfyncolnAAP73yMjiVOdFu5XCBPsAp/1E3udYQcIGhYkZm499KU7Ngp//FLOeKO78Pd/GF4wAAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('18b23f52-5832-47e1-a67f-a72d6217f333', 'local', 'media/2026/42e2b359-eae0-4921-a5d4-b1782d2b6d09.png', '/uploads/media/2026/42e2b359-eae0-4921-a5d4-b1782d2b6d09.png', 'scikit-learn.png', 'image/png', 37141, 512, 512, 'data:image/webp;base64,UklGRgYBAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGEAAAABcFtr25q87/fFqnQBat2ABRjLHZYIKzgskAGwGSitdaJDREQCAA1VAgAJgBBD4XWWDQckCufwE3ZR77uN8PkMd3iEwTx8vUK/uA8vQfgNr7121R/WZstpkSaRJURFRFRAAFZQOCB+AAAA8AEAnQEqCgAKAALATCWwAnQBH6vJX1hYAPlewDn76I4G5biB6EqVK6bHJLeEMWHxQsMnhfkuRtelVtNGXbklyESEf3aa582ojExYv6QyjE3IXOf+qZcgfun3688rG38AR5vycVx/intR6IM3UEW/9GT58wtpyv3dX9AAAAAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('12475bd4-28b4-4936-8730-e8fedd32a9a2', 'local', 'media/2026/7acd6722-ec7b-41d8-942f-6deafc98dcdf.png', '/uploads/media/2026/7acd6722-ec7b-41d8-942f-6deafc98dcdf.png', 'tensorflow.png', 'image/png', 17589, 512, 512, 'data:image/webp;base64,UklGRvgAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAQMAAVfbkBEAAQEAOL7//f/kZgYcnvv//Pz//P+etv/8+v+0evP/rI3/2fP/wQAucxMDNift///MDgABAgAW8P//6BoAAwEAFuv/2zsAAQABABXt/6oAAgAAAAAAfdJJAAEAAABWUDggbAAAAFACAJ0BKgoACgACwEwlsAJ0ugH4AAMeyMb+AAD+5+3YkA9SkFhC2zC21eUpK8uhTNB9zJWkfoKtNGBZ5u8DtCYfG0OT5OAWyYiTHv/9Q8m25IL/8p0y6hUCMtpIf/jnJwkl0IOMstry4AAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('d238d9d0-5f00-4691-b46d-12c2c157885e', 'local', 'media/2026/c226686b-ceea-481c-bf49-ea3238771fe7.png', '/uploads/media/2026/c226686b-ceea-481c-bf49-ea3238771fe7.png', 'pytorch.png', 'image/png', 13548, 512, 512, 'data:image/webp;base64,UklGRuAAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAAECAHEfAAEAAAADAI3XEE8JAAABAInqHA2REwABAGzpIgAFAId2AAndTwAEAwBP2wsx4AoAAAEADdE2KeMTAAMEABXTLQDMdgADAwBwyQAAP/GFJiWB7DoAAgA2wd3cvTMAAgBWUDggVAAAAPABAJ0BKgoACgACwEwlsAJ0ugACdUSYAAD+P19mH/UecwRAxwhnZYpAephglRNnZiSa4w+NFp4aFp/uZ0fxUzXFs7v/oSfe87//k5Ms3+tvUAAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('c0124350-cfb3-4eb9-b1c4-5c6be94df70b', 'local', 'media/2026/d782ad9e-d2b9-40ad-affc-e5692c919ce0.png', '/uploads/media/2026/d782ad9e-d2b9-40ad-affc-e5692c919ce0.png', 'keras.png', 'image/png', 10725, 512, 512, 'data:image/webp;base64,UklGRqQAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSFIAAAABcFPbthMpQQAaWFigpKKljApYyEABJqDOUDJCcrrvTBIRERPAr4xfe4nTHcRc0UZHTLTZwd8Qovechic/bh2cMEQXUyQIMZYcwx3xa68n/80AVlA4ICwAAACQAQCdASoKAAoAAsBMJaACdLoAA5gA/vAb3+tQjDmc3/1aH/q0P/Voft2AAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('e7972314-4b72-4286-8fda-b849e28515e0', 'local', 'media/2026/42c62824-945a-492c-956c-431eb4233f61.png', '/uploads/media/2026/42c62824-945a-492c-956c-431eb4233f61.png', 'matlab.png', 'image/png', 35608, 512, 512, 'data:image/webp;base64,UklGRgABAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGQAAAABcFpt27Lcn8Vf8p/oPxOwAMk7jfQPgMs2jEHkkNkBEofk+tkSEZFE08wRgKGyaxTSUD/bUwGS1tG+bYWuza7297Vb+jf7+dmvfZRicLhZe1nsR0j6bzskaaAEuw1KAoIyASEBVlA4IHYAAAAwAgCdASoKAAoAAsBMJbACdLoAAnPhQCUx4ADb/Yov1Zv2FJVTKst0/IDhw79G9Q9m0vT4CC+Lbmh+2UHclbeoUajv6VmCpbxJHRL0QMX9rzWMZoyv+f3IFX5jkD+wCJ56f+ub//BYSHg4ME4NOuX/x1/qAAAA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('c28217d1-6003-4a23-a8ba-7e1a74c50994', 'local', 'media/2026/0fb1e049-b48d-40f2-b642-8675ea58fde0.png', '/uploads/media/2026/0fb1e049-b48d-40f2-b642-8675ea58fde0.png', 'powerbi.png', 'image/png', 35538, 512, 512, 'data:image/webp;base64,UklGRrwAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSFAAAAABcFRr2xI92JI2tNEAVCCB7dhBEBn3Pu7zjnaIiAAckuUiArCppQJMPH8sZeBQ6XZXDq7T6PqTXrbST6nrX6bT/X5RBqWu0l0FxJu2H7SrCFZQOCBGAAAAMAIAnQEqCgAKAALATCWwAnS6AH4AAntaT4AA/u2f28FMq91T7QWxS3/JoYP80bl/+Yt2Yx1S/9UU92v2oe+gxAZhngAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('b1698af1-de51-45b8-9294-4ba26aac980e', 'local', 'media/2026/e80a8322-0c2f-454a-bcea-e2b8063c8756.png', '/uploads/media/2026/e80a8322-0c2f-454a-bcea-e2b8063c8756.png', 'docker.png', 'image/png', 18421, 512, 512, 'data:image/webp;base64,UklGRvIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSFgAAAABcFpr25s87/fJjBDdwxi4bIBijerZAAdzgMX1BVgC1SF1iIhIQKIvQJiQU65wIZLr/cBgGhDdqk+1Lr+LcFc9Pt+qmoSMq///Xy1xGG33myEC0RmAmbkDVlA4IHQAAADwAQCdASoKAAoAAsBMJbACdLoAAmub9gAA/uwNaIM5X7fAfyOOunmyE7WbuLu1ZNyhKBVl4a3+bl7ydam2vMqNmSzVQiP384lrf2Pir+r9CVxxiA2ryqruM3BeDbUVFLDp/fmri+xzrf5OTLNzKbkNQAAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('039f31cd-716b-4fa9-a381-b2910fb5e174', 'local', 'media/2026/0322f6b5-6b16-4865-99a5-d913b450ae5a.png', '/uploads/media/2026/0322f6b5-6b16-4865-99a5-d913b450ae5a.png', 'git.png', 'image/png', 11246, 512, 512, 'data:image/webp;base64,UklGRtIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGIAAAABcFpr29q851M/ucyRPTgLxKdoubo7VNcxM+uq7NEJot41IiIgcL+7gkDgBSU3GgLz/PsDbjTshRy5klv9ZcXZOGxz92TF6WqS8WT2ZKdOnizMhkXOvYXA7MmThUCgDxcDAVZQOCBKAAAA0AEAnQEqCgAKAALATCWwAnS6AAEMJIAA/ZgSyALG72zwosFIvf3nqRVakBBP//G+MZZGanYD/zi8fsC9NzfWfNf+Dl0bYTQAAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('6cf1ac1b-783c-4743-b598-cf324dd44701', 'local', 'media/2026/1f37efff-2fc1-4602-8398-b2ba7a5ee64b.png', '/uploads/media/2026/1f37efff-2fc1-4602-8398-b2ba7a5ee64b.png', 'anaconda.png', 'image/png', 22654, 512, 512, 'data:image/webp;base64,UklGRtIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAAgAjV2bZ0U4AAQY2gFA9hOv/hgAweksFAwAKqP9ThJcEAAIDABPswpVQAQAAAAUArfOkZAACAAAFAK7ygJIOAAQFABbvwTa/ZQ8AABGu/1MCZNbzrrHs/4UAAQBJw+vsw04AAQBWUDggRgAAABACAJ0BKgoACgACwEwlsAJ0ugACd4/BQgAA9hEGpeIKFQ7FwHKxH+/zYTfmAdXPz/7nCU49U/HOLZ3fun6SD6RIgvakwAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('c0c7bcc9-a4b4-45ac-96b7-3a756d427644', 'local', 'media/2026/4344aaf1-a2ab-4bf8-9f1d-87240462afe8.png', '/uploads/media/2026/4344aaf1-a2ab-4bf8-9f1d-87240462afe8.png', 'django.png', 'image/png', 5854, 512, 512, 'data:image/webp;base64,UklGRuoAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSF8AAAABcFpr25s8399cBsgAGSAnOicezw7o3qvFo3rvbRokE3Cw1bJDRCQg/Dmq+XoPhRhO23QGEeq3Vz/bRRF94+NkdEWR/Pz5YnBCodb3R3t9QAFBED7LaFCK1MBDAKVAAABWUDggZAAAABACAJ0BKgoACgACwEwlsAJ0fwATucYTOgAA4lzBovt484bMHJtotk5+BTxpzrHo+Hodok7Kz2QGNBApFqswmLoqrqnDTwmHLf8ldK3i95v/RgNSpr9+/n8HJio/pZ2WxPtrAAA=', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('aca64cdf-b4ec-478f-ad3d-34c8787bfba7', 'local', 'media/2026/4ffc75fe-d99f-42b0-808c-fcb46f4092da.png', '/uploads/media/2026/4ffc75fe-d99f-42b0-808c-fcb46f4092da.png', 'postgresql.png', 'image/png', 65391, 512, 512, 'data:image/webp;base64,UklGRvIAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGMAAAABcFNt27J8v3X4NxwSuE00oAIVSMBKAxq4u03MDpMXoMAnd42IiMjsPTn8/moaaKMAFIMbSmmDYr9CASgadSRgkMkSUmo0r7K1RRvQNEW0WlsYHglPWI6oQEs4wvaEf3zmhA0AVlA4IGgAAADwAQCdASoKAAoAAsBMJYgCdAYuHaUEIgAA/bL5GL400TVvTRn6Izhw6QrCzRnbBsnkRaOYzaNsuvUoREbSti+1bsAbhtrdyuoYcy/coxxomjtJRE/pYlcGeyjq50mn+t4QwTrD6WAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('64353d10-b3cf-4b34-9d09-fa08bdf49238', 'local', 'media/2026/5e0c00cc-ed6e-494e-a05b-b47747b8fdb5.png', '/uploads/media/2026/5e0c00cc-ed6e-494e-a05b-b47747b8fdb5.png', 'mysql.png', 'image/png', 8935, 512, 349, 'data:image/webp;base64,UklGRtoAAABXRUJQVlA4WAoAAAAQAAAACQAABgAAQUxQSEcAAAAAAAAAAQAQTCsEAAEBAQABARwYLAAAAQECAQAxGiMeDQsIAA4NIh4NPodhbRlsTEpsSgCagHWEN5pVc2UOKB4+TRQpNUgvIABWUDggbAAAAJACAJ0BKgoABwACwEwlsAJ0R//dt3sAAuXL/fLAAP7s9e4mP/1ZWR0JP9vWzM0Xhk8Gz2Xc71fSHyHSDes7H3k/6sukJm83+GhZN/D/+aInU3+gOpvJPE6/w4BTnAa/xnyCc//9GBOhvxgAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('c791daea-96d9-4481-8ef6-a8ee9371447b', 'local', 'media/2026/dcf69405-6fe2-427f-809b-7aceeebd156b.png', '/uploads/media/2026/dcf69405-6fe2-427f-809b-7aceeebd156b.png', 'sqlite.png', 'image/png', 8855, 512, 228, 'data:image/webp;base64,UklGRpQAAABXRUJQVlA4WAoAAAAQAAAACQAAAwAAQUxQSCkAAAAA3uLkwAIAAQABAf7++HwACgcBAAD+/5w+SyNcDS8bo6orGTg1QxpAMABWUDggRAAAALABAJ0BKgoABAACwEwlsAJ0AQtc2wAA/q3R5Zk9OTz1RY9IxN77VmahIoRWfjs1o837ldctZuf8I4exRPwyH4mieXgA', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('bb20ae75-686a-4130-a742-4222c10cf072', 'local', 'media/2026/6a11d08c-34fa-4174-b8ce-d83d59e2a718.png', '/uploads/media/2026/6a11d08c-34fa-4174-b8ce-d83d59e2a718.png', 'mongodb.png', 'image/png', 9677, 239, 512, 'data:image/webp;base64,UklGRp4AAABXRUJQVlA4WAoAAAAQAAAABAAACQAAQUxQSDMAAAAAABikGAAAnv+dAEn//P9Huf/z/6H3/+D/1uf/yv/Fi/+x/34Z167TFwA6oDUAAAVbBgAAVlA4IEQAAACwAQCdASoFAAoAAsBMJbACdEf/gp4AAP7e/JR/ZonYjgZTrvzXhK3/+nNzTXZlHeH5fd5v/Ajw7+klVH/A//HrXQAAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('6161272d-6fa9-4a7b-b0f7-956caeaf2ef8', 'local', 'media/2026/923cf8a3-a78a-4a21-91c8-d02dcaab949b.png', '/uploads/media/2026/923cf8a3-a78a-4a21-91c8-d02dcaab949b.png', 'sqlserver.png', 'image/png', 29692, 512, 512, 'data:image/webp;base64,UklGRuwAAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSF0AAAABcFtr29J8uFZMQ0+k8ozhPkIm8LSe2n0sHN7oDhERRnlx3g3SRLRAiDiCRdwFbhDYKBJ/RggEKBB/+S2R8Fcg4fSN8WjoF3hh6GF+7o0RARG2z7aS6c9GbbPTVQAAVlA4IGgAAABQAgCdASoKAAoAAsBMJbACdLoAAxoXm/0hMgAA/pG/ftps2yvpBNb32IGqw6N7FJxUZsd1ilLW/2OuNVTA1Vl/zoed5HmglDUGxAv/bnmibckV7+0d6g/y7/9jhgtxZ3YXD8CzVbgAAA==', '', NULL, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `media` (`id`, `storage`, `key`, `url`, `original_filename`, `mime`, `bytes`, `width`, `height`, `blur_data_url`, `alt`, `created_by`, `created_at`, `updated_at`, `updated_by`) VALUES ('172e0e69-0afc-4685-9789-a57a67b7431a', 'local', 'media/2026/1e15ee4e-94f0-43d7-bd2d-e8fe1f512f26.png', '/uploads/media/2026/1e15ee4e-94f0-43d7-bd2d-e8fe1f512f26.png', 'dbeaver.png', 'image/png', 21141, 512, 512, 'data:image/webp;base64,UklGRr4AAABXRUJQVlA4WAoAAAAQAAAACQAACQAAQUxQSGUAAAAAADBoFAAeWTItAgrX/41SWRBHkQAl9//LQhsRBTwZGfH/5EMAhLtqDgLF//g3AMz/mQAAeP/jBhzy/94PABvz0xIR1f/vJQMAguJ+bZr/5x4BAAa3y/Pz/9UEAAEAE5jn48i4DABWUDggMgAAALABAJ0BKgoACgACwEwllAJ0AQ72nkAA/vVvsPWmsq87W8L5wFcUfW39yUW9DcCZ8gAA', '', NULL, 1793760778078, 1793760778078, NULL);

-- Table: sessions (10 rows)
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('408da5615d3fcd07a3a573c6a278a053dd05163aa48602e5d3de2ec62821b15e', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794282454939, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0', 1793677654941);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('70f7302407f86e530d49f1d7822b87f54e51871edb2b6f2466c22dba2cffea4f', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284136793, '::1', 'node', 1793679336795);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('0e007a7e4367da797d965794b4f4e556273ac5549ff879dd1f9522809dfbbc30', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284146979, '::1', 'node', 1793679346980);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('5659b17bbafe93eeebc3f4023037a7e61b49bf5451050ad5bb4367de73b85918', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284164002, '::1', 'node', 1793679364003);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('4bc3c1e9606a27f21d419945bd5d31fad4f989389fac62ba72c48c381ac49a0e', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284170590, '::1', 'node', 1793679370591);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('d469ed7884ead98e2e113c301efe57c2d33228b49e06f75ebbd6f6491885a334', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284185378, '::1', 'node', 1793679385379);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('240d9b4eda1e66dc3c68e6c64d24160a924d404ead5019c7cc0da04b4b9a4f51', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284208157, '::1', 'node', 1793679408157);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('22abdb852decc4f22f44649af546483609ae61bf413b81958756cbffd28a5289', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284222009, '::1', 'node', 1793679422010);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('c428624d34b19e13e3938793359299bb70d76ecf7f7fa0339723f0aff85a89f1', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794284235206, '::1', 'node', 1793679435207);
INSERT OR REPLACE INTO `sessions` (`id`, `user_id`, `expires_at`, `ip`, `user_agent`, `created_at`) VALUES ('d535a5a24e9c7f22cc4a6cc76a9164f224ed21f749f2828c8aa2cb9a17df4b17', 'ab272db9-d15b-4e55-a1f2-01990d95f4f8', 1794287811377, '::1', 'node', 1793683011378);

-- Table: login_attempts (10 rows)
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('c4c835da-aaaa-4fcf-814c-a5360b42e8f4', 'admin.chearotha@gmail.com', '::1', 1, 1793677654930);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('c0ccbafc-a746-418b-9df9-24bc709f7e3d', 'admin.chearotha@gmail.com', '::1', 1, 1793679336787);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('58d7ebeb-ced3-400b-b495-93ba82f3e21b', 'admin.chearotha@gmail.com', '::1', 1, 1793679346975);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('de119a84-0ecb-44a3-8ee5-93cc3e662941', 'admin.chearotha@gmail.com', '::1', 1, 1793679363997);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('4ce18070-18b4-43e9-942a-4eb5bca717b5', 'admin.chearotha@gmail.com', '::1', 1, 1793679370588);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('30a2689f-08b5-4c9c-9e53-b569333190f7', 'admin.chearotha@gmail.com', '::1', 1, 1793679385377);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('940b4d4f-d5ab-4a13-b954-cd0dbbe95487', 'admin.chearotha@gmail.com', '::1', 1, 1793679408155);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('9557e96e-424e-4f80-8200-0001816fc3b9', 'admin.chearotha@gmail.com', '::1', 1, 1793679422007);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('14195a86-cb33-48c9-a5e6-783626113eec', 'admin.chearotha@gmail.com', '::1', 1, 1793679435205);
INSERT OR REPLACE INTO `login_attempts` (`id`, `email_lower`, `ip`, `success`, `created_at`) VALUES ('e4d82862-9f23-423b-8147-71c3a80d50af', 'admin.chearotha@gmail.com', '::1', 1, 1793683011372);

-- Table: site_settings (1 rows)
INSERT OR REPLACE INTO `site_settings` (`id`, `profile`, `seo`, `hero`, `about`, `cta`, `trust_bar`, `section_headers`, `hero_portrait_media_id`, `about_photo_media_id`, `created_at`, `updated_at`, `updated_by`) VALUES (1, '{"name":"Chea Rotha","email":"chearotha.itc.edu@gmail.com","region":"Phnom Penh","social":[{"href":"https://github.com/Rotha-101","icon":"github","label":"GitHub"},{"href":"https://x.com/Rotha_TTT","icon":"x","label":"X"}],"tagline":"Data Scientist & ML Engineer — predictive systems and time-series analytics.","jobTitle":"Data Scientist & ML Engineer","locality":"Phnom Penh","timeZone":"Asia/Phnom_Penh","wordmark":"chearotha","phoneHref":"tel:+855974865856","phoneLabel":"+855 97 4865 856","countryCode":"KH","availability":{"label":"Open to Data Science & ML roles","available":true},"locationLabel":"Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)"}', '{"title":"Chea Rotha — Data Scientist & Machine Learning Engineer in Phnom Penh, Cambodia","locale":"en_US","ogTitle":"Chea Rotha — Data Scientist & Machine Learning Engineer","keywords":["Chea Rotha","Data Scientist","Machine Learning Engineer","Applied Mathematics and Statistics","Time Series Forecasting","BESS Data Analysis","SCADA Analytics","XGBoost","LSTM","Python","Institute of Technology of Cambodia","Phnom Penh","Cambodia"],"description":"Data Scientist and ML Engineer from the Institute of Technology of Cambodia (Applied Mathematics & Statistics). Specialized in BESS time-series data analysis, hybrid economic forecasting, and predictive ML systems.","twitterTitle":"Chea Rotha — Data Scientist & Machine Learning Engineer","ogDescription":"Data Scientist and ML Engineer (ITC Applied Mathematics & Statistics). BESS time-series data analysis, macroeconomic forecasting, and predictive systems in Phnom Penh.","titleTemplate":"%s | Chea Rotha","twitterDescription":"Data Scientist and ML Engineer in Phnom Penh — BESS time-series analysis, hybrid forecasting models, and predictive ML systems."}', '{"eyebrow":"Data Scientist & ML Engineer · Applied Mathematics & Statistics","primary":{"href":"#contact","label":"Get in touch"},"subhead":"Data Scientist and ML Engineer with an engineering degree in Applied Mathematics and Statistics from the Institute of Technology of Cambodia. Specialized in BESS time-series analysis, hybrid forecasting, and scalable machine learning models. Based in Phnom Penh.","location":"Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)","terminal":{"lines":[{"kind":"prompt","text":"whoami"},{"kind":"result","text":"Chea Rotha · Data Scientist"},{"kind":"branch","text":"B.Eng. Data Science @ ITC"},{"kind":"branch","text":"Applied Mathematics & Stats"},{"kind":"branch","text":"BESS & SCADA data analysis"},{"kind":"branch","text":"XGBoost · LSTM · Time Series"},{"kind":"status","text":"Available for Data & ML roles"},{"kind":"prompt","text":"contact --hire","cursor":true}],"title":"rotha@dev"},"secondary":{"href":"#work","label":"See my work"},"portraitAlt":"","headlineLead":"Hi, I''m Rotha","headlineClaim":"I build predictive systems with data & ML."}', '{"closing":"I''m open to Data Science and Machine Learning roles where I can deploy predictive models to solve complex real-world challenges. Say hello.","photoAlt":"Chea Rotha, Data Scientist and Machine Learning Engineer, graduate of the Institute of Technology of Cambodia.","quickBits":["B.Eng. in Data Science (Applied Math & Stats), ITC (2025)","Thesis: Analysis and Forecasting of Inflation in Cambodia","BESS telemetry & EMS/SCADA analysis @ SchniecTech","Hybrid modeling: XGBoost + LSTM + SARIMAX","Languages: Khmer (native), English (fluent), French (basic)","Based in Toul Kork, Phnom Penh, Cambodia"],"paragraphs":[["I am an innovative Data Scientist and Machine Learning Engineer with over two years of experience and a strong academic foundation in Applied Mathematics and Statistics. I graduated with an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC) in 2025, where my thesis was dedicated to the analysis and forecasting of inflation in Cambodia."],["Currently at SchniecTech Group, I work as a Battery Energy Storage System (BESS) Engineer in Data Analysis. I analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms, building real-time monitoring dashboards, detecting grid instability patterns, and optimizing battery charge/discharge cycles."],["Previously, as an Associate Data Scientist at the Ministry of Planning, I developed a hybrid macroeconomic forecasting model combining XGBoost, LSTM, and SARIMAX to advance the precision of national economic projections. Before that, at Sunrise Institute, I trained students in practical Python, machine learning algorithms, and interactive business intelligence dashboards."],["I specialize in the end-to-end engineering of predictive systems: rigorous feature engineering, statistical hypothesis testing, hybrid model architectures, and actionable data storytelling for technical and leadership stakeholders."]],"quickBitsLead":"A few quick bits:"}', '{"eyebrow":"Contact","heading":"Looking for a Data Scientist or ML Engineer?","primary":{"href":"mailto:chearotha.itc.edu@gmail.com","label":"Email me"},"subhead":"Tell me about your team, project, or data challenge. I''ll reply promptly with my full CV, references, and technical case studies.","contacts":{"email":{"label":"Email","copyLabel":"Copy email address","copiedLabel":"Copied!"},"phone":{"label":"Phone","copyLabel":"Copy phone number","copiedLabel":"Copied!"}},"secondary":{"href":"/files/chea-rotha-cv.pdf","label":"Download CV"},"contactsLead":"You can also reach me directly:"}', '{"intro":"Organizations & institutions I''ve worked and trained with"}', '{"faq":{"eyebrow":"FAQ","heading":"Questions employers ask.","subhead":"Direct answers based on my background and experience. Anything else, send an email."},"work":{"eyebrow":"Work","heading":"Selected projects & case studies.","subhead":"Intelligent Energy Management Systems, predictive machine learning pipelines, econometric forecasting, and relational database architectures."},"about":{"eyebrow":"About","heading":"From Applied Mathematics to high-impact ML systems."},"stack":{"eyebrow":"Technical Arsenal","heading":"Curated skills, tools & engineering frameworks.","subhead":"A complete inventory of my day-to-day data science tooling, machine learning frameworks, development environments, and database engines."},"experience":{"eyebrow":"Experience","heading":"Applied science in real-world systems.","subhead":"From training future analysts to forecasting national economic indicators and analyzing utility-scale battery storage telemetry."},"testimonials":{"eyebrow":"References","heading":"Academic & technical endorsements.","subhead":"From faculty leadership and instructors at the Institute of Technology of Cambodia."}}', 'e950ea3a-af50-4415-977a-b309cb967ac5', '310a7913-9a53-4d1f-a68f-fbcbfa6065d2', 1793760778078, 1793760778078, NULL);

-- Table: projects (5 rows)
INSERT OR REPLACE INTO `projects` (`id`, `name`, `domain`, `href`, `featured`, `description`, `role`, `stack`, `screenshot_media_id`, `screenshot_alt`, `link_label`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('38d63799-87b2-4d91-b9b8-2bd7040b0c12', 'SWG Dispatch EMS', 'swgdispatchems.vercel.app', 'https://swgdispatchems.vercel.app', 1, 'Intelligent Energy Management System module designed to monitor, control, and optimize power dispatch operations in real time across switchgear, BESS, and SCADA.', 'Full-Stack Data Engineer & System Architect — built real-time power dispatch monitoring, switchgear and BESS telemetry coordination, and operational dashboards.', '["TypeScript","JavaScript","React","SCADA Analytics","BESS Telemetry","Tailwind CSS"]', '5d0ab41c-08ca-4752-b7f7-d6bc3ba758e7', 'Real-time energy management system interface showing dispatch monitoring, switchgear telemetry, and power coordination controls.', 'View live platform', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `projects` (`id`, `name`, `domain`, `href`, `featured`, `description`, `role`, `stack`, `screenshot_media_id`, `screenshot_alt`, `link_label`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('21834dca-183b-436f-9634-43305ae128c5', 'Laptop Price Prediction', 'github.com', 'https://github.com/Rotha-101/Data-Science-Project', 0, 'End-to-end pricing model and regression pipeline for laptop market data: data cleaning, exploratory analysis, feature engineering, and model comparison.', 'Data Analyst & Model Developer — scraped and cleaned dataset, performed EDA, engineered features, and evaluated Linear Regression, Random Forest, and Support Vector Regressor (SVR).', '["Python","Pandas","Scikit-Learn","SVR","EDA","Feature Engineering"]', 'cd684d45-3b61-4394-822a-43b395fc1dbf', 'Predictive regression analytics interface showing multi-variable parameter valuation, operational benchmarks, and statistical distribution charts.', 'View project repository', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `projects` (`id`, `name`, `domain`, `href`, `featured`, `description`, `role`, `stack`, `screenshot_media_id`, `screenshot_alt`, `link_label`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('a8c4e98c-3688-449f-905c-4e9999c577cb', 'Forecasting Tourism in Cambodia', 'github.com', 'https://github.com/Rotha-101', 0, 'Time-series forecasting on Cambodia tourism data using Python and statistical models to identify seasonality and post-COVID recovery trends for economic planning.', 'Data Analyst & Time Series Forecaster — collected and preprocessed longitudinal data, benchmarked ARIMA, SARIMA, Prophet, and LSTM architectures, and evaluated with MSE.', '["Time Series","Forecasting","Python","Statsmodels","MSE","SARIMA"]', 'fd1d8052-9b3a-4619-a24a-f3b0a1a1b5a6', 'Econometric time series forecasting console illustrating historical arrivals, trend components, and predictive confidence intervals.', 'View case study', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `projects` (`id`, `name`, `domain`, `href`, `featured`, `description`, `role`, `stack`, `screenshot_media_id`, `screenshot_alt`, `link_label`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('5b393b12-f477-4518-946d-19ab5664b04d', 'Crop Yield Prediction & Recommendation', 'github.com', 'https://github.com/Rotha-101', 0, 'Machine learning models for agricultural crop yield prediction using environmental, soil, and weather features, paired with a crop recommendation engine.', 'Data Analyst & ML Engineer — cleaned agricultural datasets, engineered soil and meteorological features, trained Random Forest and XGBoost models, and evaluated via R², MAE, and RMSE.', '["XGBoost","Random Forest","Feature Engineering","Pandas","Scikit-Learn","RMSE"]', '9657b418-ca23-4db2-92e4-cca40dd5e9c6', 'Agricultural analytics interface highlighting predictive harvest models, feature weights, and crop ranking metrics.', 'View model pipeline', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `projects` (`id`, `name`, `domain`, `href`, `featured`, `description`, `role`, `stack`, `screenshot_media_id`, `screenshot_alt`, `link_label`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('85477aa1-12cb-4e04-920c-33a603b6e46d', 'Hotel Reservation System Database', 'github.com', 'https://github.com/Rotha-101', 0, 'Relational database for hotel operations covering room booking, guest management, staff scheduling, and payment confirmation workflows with ERD and normalized schemas.', 'Database Designer & Developer — architected ER diagrams, established 3NF normalized relational schemas across core entities, enforced integrity constraints, and optimized SQL workflows.', '["MySQL","SQL Queries","ERD Design","Relational Modeling","Database Normalization"]', 'cb6ee4c8-dbfe-4e4d-9caf-72fadf776604', 'Relational database management console outlining entity-relationship structures, foreign keys, and table normalization.', 'View database schema', 4, 1793760778078, 1793760778078, NULL);

-- Table: experience_roles (3 rows)
INSERT OR REPLACE INTO `experience_roles` (`id`, `company`, `position`, `logo_media_id`, `start_month`, `end_month`, `bullets`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('018dc03c-2c32-420f-997e-ab60220ee221', 'SchniecTech Group', 'BESS Engineer, Data Analysis', 'b916d04b-be90-4fc5-99a1-4fc01d2ca340', '2025-12', 'present', '["Analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms.","Build and maintain interactive dashboards for real-time monitoring of grid and plant performance, correlating frequency with dispatch behavior.","Monitor battery State of Charge (SOC), optimize charge/discharge cycles, align NCC dispatch commands, and detect power fluctuations and system faults."]', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `experience_roles` (`id`, `company`, `position`, `logo_media_id`, `start_month`, `end_month`, `bullets`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('c523a781-0179-49d4-988b-7601ede795d4', 'Ministry of Planning, Cambodia', 'Associate Data Scientist', '76a36a7b-10a2-488d-a6ba-eeb4f2dafb71', '2025-02', '2025-10', '["Developed a hybrid inflation forecasting model (XGBoost + LSTM + SARIMAX), improving accuracy of national economic projections.","Engineered end-to-end data pipelines for macroeconomic indicators, including statistical cleaning, feature engineering, and stationarity testing.","Analyzed global commodities (oil, gold) and domestic drivers, producing interactive dashboards and reports to support economic planning."]', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `experience_roles` (`id`, `company`, `position`, `logo_media_id`, `start_month`, `end_month`, `bullets`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('bb4e5c8b-77d7-4940-a273-3b739f052fcc', 'Sunrise Institute', 'Instructor – Data Science', 'cbb02ffb-26cd-4780-b7d1-3b7a624dd493', '2024-01', '2025-02', '["Taught exploratory data analysis (EDA), statistics, machine learning, forecasting, and data visualization using Python and Power BI.","Guided students in building dashboards, performing analytical modeling, and deriving actionable insights from real-world datasets.","Designed hands-on exercises and mini-projects to strengthen analytical problem solving, data storytelling, and production coding skills."]', 2, 1793760778078, 1793760778078, NULL);

-- Table: testimonials (2 rows)
INSERT OR REPLACE INTO `testimonials` (`id`, `name`, `title`, `quote`, `avatar_media_id`, `initials`, `tone`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('dd317d71-b274-424b-9a45-3b22155f5952', 'Dr. PHAUK Sokkhey, Ph.D', 'Deputy Head of AMS & Head of Master Program in Data Science, ITC', 'Rotha combines rigorous mathematical thinking with practical data science execution. His engineering research in hybrid time-series forecasting demonstrates exceptional analytical and predictive modeling depth.', '2b3e60f4-52d2-47c0-8778-ad36b0500cf8', NULL, NULL, 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `testimonials` (`id`, `name`, `title`, `quote`, `avatar_media_id`, `initials`, `tone`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('67b0fc69-02d3-46ee-b0ec-32a757d2f4bb', 'Mr. Pakrina Long', 'IT Lecturer in Data Science, Institute of Technology of Cambodia', 'A highly capable Data Scientist and ML Engineer with proven expertise across end-to-end predictive systems, relational database architecture, and complex analytical workflows.', '12e1a075-381e-4dfc-bf53-3e5705e320cc', NULL, NULL, 1, 1793760778078, 1793760778078, NULL);

-- Table: faq_items (7 rows)
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('d31e3ce9-8d11-46e0-8475-0cf4e84961e3', 'What kind of role are you looking for?', 'Data Scientist, Machine Learning Engineer, or Time-Series Data Analyst positions. I am especially interested in predictive modeling, renewable energy/BESS telemetry analysis, and econometric forecasting.', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('159017ff-0f21-474f-92f7-532979f3f553', 'What is your academic foundation?', 'I hold an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC, 2020–2025), majoring in Applied Mathematics and Statistics. My engineering thesis centered on the analysis and forecasting of inflation in Cambodia.', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('663ec6ce-ac1f-4557-86c7-7d73f9c4d320', 'What experience do you have with BESS and time-series data?', 'At SchniecTech Group, I analyze high-frequency telemetry (Active Power, Grid Frequency, SOC, Voltage) from EMS and SCADA platforms, detecting grid instability patterns, optimizing battery cycling, and building real-time operational dashboards.', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('2cdfb62c-0615-4df0-947d-622b3c772035', 'Which machine learning frameworks and tools do you use?', 'Python is my primary language, with Scikit-Learn, TensorFlow, XGBoost, and SVR for predictive modeling; ARIMA, SARIMA, Prophet, and LSTM for time-series forecasting; and Pandas, NumPy, Matplotlib, and Power BI for data analytics.', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('c3f44235-ad43-498e-b2ac-5bcee71c84cd', 'Can you design databases and data pipelines?', 'Yes. I have solid experience designing normalized relational databases (MySQL, PostgreSQL, SQLite) with formal ERDs, as well as engineering end-to-end data cleaning, feature engineering, and stationarity testing pipelines.', 4, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('35e67556-12ad-400f-ae56-ddf2f7c122e9', 'Which languages do you speak?', 'Khmer is my native language, English is fluent (studied at Aii Language Center, 2019–2022), and I have basic knowledge of French.', 5, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `faq_items` (`id`, `question`, `answer`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('27ea997b-6531-4d68-8d70-2d70ff1abe42', 'Are you available, and how do we connect?', 'Yes, I am actively available for full-time opportunities. You can email me at chearotha.itc.edu@gmail.com or call +855 97 4865 856 to discuss roles or request full references.', 6, 1793760778078, 1793760778078, NULL);

-- Table: tech_groups (3 rows)
INSERT OR REPLACE INTO `tech_groups` (`id`, `title`, `descriptor`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('efdd8865-7210-41d3-bfb1-d37275d6be1a', 'IDE & Editors', 'Developer environments, AI-augmented editors, and computational notebooks.', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_groups` (`id`, `title`, `descriptor`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Programming & Machine Learning', 'Predictive algorithms, deep learning, statistical modeling, and analytical engines.', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_groups` (`id`, `title`, `descriptor`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'Databases & Storage', 'Relational database management, querying engines, and schema architectures.', 2, 1793760778078, 1793760778078, NULL);

-- Table: tech_items (28 rows)
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('68e3a649-ff79-42bf-94cc-70455e4ae1a9', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Antigravity', 'https://antigravity.google', 'dc73bd3d-88e2-43f8-a6b9-210bae16ca06', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('f9fd948a-a6d0-4a31-af72-80953ec7406d', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Cursor', 'https://www.cursor.com', 'eeaa02f9-2f3c-4f37-8a25-74c616ebd5ff', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('0d27d612-cdde-4494-b6e7-b714156e13ad', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'VS Code', 'https://code.visualstudio.com', '18bf8df2-d80b-4549-b86a-558dc29a9cb2', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('6b9117cd-1e99-4a1e-8f16-30ef377152d0', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Codex', 'https://openai.com', 'b4265c1e-89b2-483b-a623-530806cd9755', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('9dbb2c27-074e-48db-8562-8ff2bc048a46', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Jupyter', 'https://jupyter.org', '3e1df266-2e29-4e53-a9a3-eabd2abaefbd', 4, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('cd056aaf-a5fb-4a65-a277-515998468f6b', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'R Studio', 'https://posit.co', '8fa03309-72c2-47fc-b673-6648b8b96427', 5, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('09bc2c54-e15a-4f8b-a80d-ba5c7eeae680', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'PyCharm', 'https://www.jetbrains.com/pycharm', '87a0e796-7708-4bcd-be99-cf5cef038d9b', 6, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('922d41f5-9b69-4b0f-bcee-13cf0bbff2db', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Spyder IDE', 'https://www.spyder-ide.org', '00f75c10-178a-4c6a-bd14-a196f7ceea40', 7, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('a701047f-e537-4d6b-b083-6fc97785d9e5', 'efdd8865-7210-41d3-bfb1-d37275d6be1a', 'Eclipse', 'https://www.eclipse.org', 'dfeaf83e-fc92-4795-a2f0-a0db0d7b77dc', 8, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('6e6c6bd0-2566-498a-a7b2-cfa6cc337cb0', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Python', 'https://www.python.org', 'cd196b51-d681-4605-bd97-71721a91ea4c', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('086298e7-47e9-4574-b16d-473d5110477e', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'NumPy', 'https://numpy.org', '661250ba-a845-4da7-a753-785ce406e8b2', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('0ad97eea-f217-4b33-8a4b-f002c6bfea69', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Pandas', 'https://pandas.pydata.org', 'e5e6cb32-72d9-4e68-a07b-f1ec869f7ebb', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('41e0e6de-af28-4b3f-8f22-bdf525ecdcca', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Scikit-Learn', 'https://scikit-learn.org', '18b23f52-5832-47e1-a67f-a72d6217f333', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('256e1787-7777-4d2a-9024-38e9c117257f', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'TensorFlow', 'https://www.tensorflow.org', '12475bd4-28b4-4936-8730-e8fedd32a9a2', 4, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('c07b7327-f83c-40db-822b-5943840c0214', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'PyTorch', 'https://pytorch.org', 'd238d9d0-5f00-4691-b46d-12c2c157885e', 5, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('c73839d2-ef26-4238-bc1e-5438b27f4818', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Keras', 'https://keras.io', 'c0124350-cfb3-4eb9-b1c4-5c6be94df70b', 6, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('d5fcb13d-0cc4-4c57-9c33-70f6276680a7', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'MATLAB', 'https://www.mathworks.com/products/matlab.html', 'e7972314-4b72-4286-8fda-b849e28515e0', 7, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('ac0ec852-a187-46a7-805e-034e207d28bc', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Power BI', 'https://powerbi.microsoft.com', 'c28217d1-6003-4a23-a8ba-7e1a74c50994', 8, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('2d436501-6299-4990-9cc9-529ed91f79bb', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Docker', 'https://www.docker.com', 'b1698af1-de51-45b8-9294-4ba26aac980e', 9, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('eb31c373-604c-43f7-a907-1e8d5568fb03', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Git', 'https://git-scm.com', '039f31cd-716b-4fa9-a381-b2910fb5e174', 10, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('61c52f8c-39e0-4789-8aec-32adc4c59c2c', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Anaconda', 'https://www.anaconda.com', '6cf1ac1b-783c-4743-b598-cf324dd44701', 11, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('056d37d2-38e6-4af3-8a6c-bf9dd20ec4f3', '85c610cf-bc8c-47be-b3d9-a293ff67e42c', 'Django', 'https://www.djangoproject.com', 'c0c7bcc9-a4b4-45ac-96b7-3a756d427644', 12, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('4573b509-d11f-41b8-a0ac-7e09b33e15ed', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'PostgreSQL', 'https://www.postgresql.org', 'aca64cdf-b4ec-478f-ad3d-34c8787bfba7', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('101ae7bf-b1a8-4c9a-83f9-5d71b93d3923', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'MySQL', 'https://www.mysql.com', '64353d10-b3cf-4b34-9d09-fa08bdf49238', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('5694f2f5-f42f-4b45-8ed2-68b7041163e3', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'SQLite', 'https://www.sqlite.org', 'c791daea-96d9-4481-8ef6-a8ee9371447b', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('8089127b-5f80-4a08-b06f-61930281ae72', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'MongoDB', 'https://www.mongodb.com', 'bb20ae75-686a-4130-a742-4222c10cf072', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('4e679627-4d32-430e-8e43-fdbbf0ee4e2d', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'SQL Server', 'https://www.microsoft.com/sql-server', '6161272d-6fa9-4a7b-b0f7-956caeaf2ef8', 4, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `tech_items` (`id`, `group_id`, `name`, `href`, `logo_media_id`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('eb4b0a37-4690-4543-aa0c-d1dfb64ba4b6', '3275f1bf-0961-4e2d-aa22-67fd9ec3ccda', 'DBeaver', 'https://dbeaver.io', '172e0e69-0afc-4685-9789-a57a67b7431a', 5, 1793760778078, 1793760778078, NULL);

-- Table: trust_marks (5 rows)
INSERT OR REPLACE INTO `trust_marks` (`id`, `name`, `href`, `logo_media_id`, `size`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('ebc1290e-83ae-4290-a5d5-04a8ad291a43', 'Institute of Technology of Cambodia', 'https://itc.edu.kh', NULL, 'md', 0, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `trust_marks` (`id`, `name`, `href`, `logo_media_id`, `size`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('1c9fb2d9-6a6d-4073-91bb-5367116fccb7', 'SchniecTech Group', NULL, NULL, 'md', 1, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `trust_marks` (`id`, `name`, `href`, `logo_media_id`, `size`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('9e88aa12-bbcb-4f35-ae73-ab463c37b418', 'Ministry of Planning', NULL, NULL, 'md', 2, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `trust_marks` (`id`, `name`, `href`, `logo_media_id`, `size`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('9c853d7b-18ea-4571-a1b6-1522d6c418c3', 'Sunrise Institute', NULL, NULL, 'md', 3, 1793760778078, 1793760778078, NULL);
INSERT OR REPLACE INTO `trust_marks` (`id`, `name`, `href`, `logo_media_id`, `size`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('de2d668b-05ed-4c12-ba51-78c6cb873280', 'Aii Language Center', NULL, NULL, 'md', 4, 1793760778078, 1793760778078, NULL);

-- Table: article_categories (4 rows)
INSERT OR REPLACE INTO `article_categories` (`id`, `name`, `slug`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('f143eb3f-47bc-45e6-919a-7e115c2e3716', 'Machine Learning & AI', 'machine-learning-ai', 'Applied predictive modeling, supervised learning, and algorithmic optimizations.', 1, 1793681844012, 1793681844012, NULL);
INSERT OR REPLACE INTO `article_categories` (`id`, `name`, `slug`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('531a9cda-9b23-44f6-aae3-72ecca404102', 'Energy Storage & BESS', 'energy-storage-bess', 'Battery energy storage system analytics, SCADA telemetry, and degradation tracking.', 2, 1793681844012, 1793681844012, NULL);
INSERT OR REPLACE INTO `article_categories` (`id`, `name`, `slug`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('bdad6e36-0e93-4e41-b975-ad698f84de51', 'Time Series & Econometrics', 'time-series-econometrics', 'Longitudinal time-series modeling, ARIMA, Prophet, and macroeconomic trends.', 3, 1793681844012, 1793681844012, NULL);
INSERT OR REPLACE INTO `article_categories` (`id`, `name`, `slug`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('bac599a3-d1ce-47fc-b6cc-9f3f687fbbce', 'Data Engineering', 'data-engineering', 'ETL pipelines, relational schema architecture, and high-frequency data ingestion.', 4, 1793681844012, 1793681844012, NULL);

-- Table: tutorials (2 rows)
INSERT OR REPLACE INTO `tutorials` (`id`, `title`, `slug`, `description`, `category`, `icon`, `difficulty`, `status`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('bb4230d5-1150-46f7-9759-7c1b89bab57a', 'Python for Data Science & ML', 'python-data-science', 'Comprehensive, hands-on tutorial covering NumPy, Pandas, Data Wrangling, and Scikit-Learn with live code snippets and interactive knowledge checks.', 'Python', 'Code', 'beginner', 'published', 1, 1793681844022, 1793681844022, NULL);
INSERT OR REPLACE INTO `tutorials` (`id`, `title`, `slug`, `description`, `category`, `icon`, `difficulty`, `status`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('2da287b5-23b0-4838-bec9-9fd1eb596d52', 'Time Series Analysis & Forecasting', 'time-series-forecasting', 'Learn seasonal decomposition, stationarity tests, ARIMA, SARIMA, and Prophet for real-world temporal dataset analysis.', 'Statistics', 'LineChart', 'intermediate', 'published', 2, 1793681844022, 1793681844022, NULL);

-- Table: tutorial_chapters (3 rows)
INSERT OR REPLACE INTO `tutorial_chapters` (`id`, `tutorial_id`, `title`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('50154ccf-4c24-42cb-81ab-cfd43e45ddbc', 'bb4230d5-1150-46f7-9759-7c1b89bab57a', '1. NumPy Foundations', 'Vectorized math, n-dimensional arrays, broadcasting, and indexing.', 1, 1793681844024, 1793681844024, NULL);
INSERT OR REPLACE INTO `tutorial_chapters` (`id`, `tutorial_id`, `title`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('efc6c3db-13b9-4b81-9e56-69868226c34e', 'bb4230d5-1150-46f7-9759-7c1b89bab57a', '2. Pandas Data Analysis', 'Series, DataFrames, group-by aggregation, and missing value imputation.', 2, 1793681844024, 1793681844024, NULL);
INSERT OR REPLACE INTO `tutorial_chapters` (`id`, `tutorial_id`, `title`, `description`, `sort_order`, `created_at`, `updated_at`, `updated_by`) VALUES ('c515fd75-b104-4263-b904-7b682fac2519', 'bb4230d5-1150-46f7-9759-7c1b89bab57a', '3. Model Training with Scikit-Learn', 'Train-test splits, feature scaling, model fitting, and evaluation metrics.', 3, 1793681844024, 1793681844024, NULL);

-- Table: tutorial_lessons (2 rows)
INSERT OR REPLACE INTO `tutorial_lessons` (`id`, `chapter_id`, `title`, `slug`, `content`, `code_snippet`, `language`, `expected_output`, `is_interactive`, `quiz`, `sort_order`, `status`, `created_at`, `updated_at`, `updated_by`) VALUES ('b509a92b-60f2-4044-9004-ff43b44f861b', '50154ccf-4c24-42cb-81ab-cfd43e45ddbc', 'NumPy Array Creation & Vectorization', 'numpy-arrays', 'NumPy arrays are homogeneous, contiguous memory buffers that enable high-performance numerical computing in Python. Unlike native Python lists, operations on NumPy arrays are executed in compiled C routines.', 'import numpy as np

# Create a 1D and 2D array
a = np.array([1, 2, 3, 4, 5])
b = a * 2 + 10

print("Original:", a)
print("Vectorized result:", b)
print("Mean:", np.mean(b))
print("Standard Dev:", np.std(b))', 'python', 'Original: [1 2 3 4 5]
Vectorized result: [12 14 16 18 20]
Mean: 16.0
Standard Dev: 2.8284271247461903', 1, '[{"question":"Why are NumPy array operations significantly faster than standard Python list loops?","options":["NumPy uses compiled C arrays with contiguous memory layout and vectorization","NumPy uses an interpreted virtual machine inside Python","NumPy runs in the cloud by default","Python lists do not support mathematical operations"],"answerIndex":0,"explanation":"NumPy arrays store elements contiguously in memory and execute element-wise operations using SIMD C routines rather than boxing each integer as a Python object."}]', 1, 'published', 1793681844026, 1793681844026, NULL);
INSERT OR REPLACE INTO `tutorial_lessons` (`id`, `chapter_id`, `title`, `slug`, `content`, `code_snippet`, `language`, `expected_output`, `is_interactive`, `quiz`, `sort_order`, `status`, `created_at`, `updated_at`, `updated_by`) VALUES ('dfd31f42-3ead-4ed3-98dd-7b4972b2cb39', '50154ccf-4c24-42cb-81ab-cfd43e45ddbc', 'Array Slicing & Reshaping', 'array-slicing-reshaping', 'Slicing allows you to extract sub-matrices without copying data. Understanding shape transformations is crucial for machine learning pipelines where features and labels must match model tensor expectations.', 'import numpy as np

matrix = np.arange(12).reshape((3, 4))
print("Matrix shape:", matrix.shape)
print("Matrix:\n", matrix)
print("Sub-matrix (rows 0-1, cols 1-3):\n", matrix[0:2, 1:3])', 'python', 'Matrix shape: (3, 4)
Matrix:
 [[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
Sub-matrix (rows 0-1, cols 1-3):
 [[1 2]
 [5 6]]', 1, '[{"question":"What does np.arange(12).reshape((3, 4)) return?","options":["A 3-row, 4-column matrix containing numbers 0 through 11","A 4-row, 3-column matrix","A 1D array of 12 elements","A randomized 3x4 matrix"],"answerIndex":0,"explanation":"arange(12) generates [0..11] and reshape((3, 4)) formats it into 3 rows and 4 columns."}]', 2, 'published', 1793681844026, 1793681844026, NULL);

COMMIT;
PRAGMA foreign_keys = ON;
