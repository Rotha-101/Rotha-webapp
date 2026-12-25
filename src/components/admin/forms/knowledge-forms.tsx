import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, TextAreaField, TextField } from "@/components/admin/fields";
import { StringListEditor } from "@/components/admin/list-editors";
import { MediaPicker } from "@/components/admin/media-picker";
import { Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import * as tokens from "@/design/tokens";
import type { FormAction } from "@/lib/cms/action-state";
import type { MediaDto } from "@/lib/cms/admin-queries";
import type {
  ArticleCategoryRow,
  ArticleRow,
  CapabilityRow,
  LearningResourceRow,
  TechNewsRow,
  TutorialLessonRow,
  TutorialRow,
} from "@/lib/db/schema";

function StatusSelect({ defaultValue = "published" }: { defaultValue?: string }) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="status" className={tokens.overrides["label"]}>
        Status
      </label>
      <select
        id="status"
        name="status"
        defaultValue={defaultValue}
        className={tokens.overrides["input"]}
      >
        <option value="published">Published</option>
        <option value="draft">Draft (hidden from public)</option>
        <option value="archived">Archived</option>
      </select>
    </div>
  );
}

// ------------------------------------------------------------------ Article

export function ArticleForm({
  action,
  article,
  categories,
  media,
}: {
  action: FormAction;
  article?: ArticleRow;
  categories: readonly ArticleCategoryRow[];
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!article} idPrefix="article">
      {article ? (
        <>
          <input type="hidden" name="id" value={article.id} />
          <input type="hidden" name="updatedAt" value={article.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Article Details" id="article-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Title" defaultValue={article?.title} max={160} required />
          <TextField name="slug" label="URL Slug" defaultValue={article?.slug} hint="e.g. designing-timeseries-schemas" max={180} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="article-categoryId" className={tokens.overrides["label"]}>
              Category
            </label>
            <select
              id="article-categoryId"
              name="categoryId"
              defaultValue={article?.categoryId ?? ""}
              className={tokens.overrides["input"]}
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <TextField
            name="readingTimeMinutes"
            label="Reading Time (minutes)"
            defaultValue={String(article?.readingTimeMinutes ?? 5)}
            required
          />
        </div>
        <TextAreaField name="summary" label="Summary" defaultValue={article?.summary} rows={3} max={350} required />
        <MediaPicker
          name="coverMediaId"
          label="Cover Image"
          media={[...media]}
          defaultId={article?.coverMediaId ?? undefined}
          raster
        />
        <StringListEditor
          name="tags"
          label="Tags"
          itemLabel="Tag"
          defaultItems={article?.tags ?? []}
          addLabel="Add tag"
        />
      </Panel>

      <Panel title="Article Content" id="article-content">
        <TextAreaField
          name="content"
          label="Content (Markdown)"
          defaultValue={article?.content}
          rows={18}
          required
          hint="Supports headings, fenced code blocks, tables, quotes, and $$ math formulas."
        />
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <CheckboxField name="featured" label="Feature on the articles hub" defaultChecked={article?.featured} />
          <StatusSelect defaultValue={article?.status ?? "draft"} />
        </div>
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{article ? "Save article" : "Create article"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

// ------------------------------------------------------------------ Tech News

export function TechNewsForm({
  action,
  news,
  media,
}: {
  action: FormAction;
  news?: TechNewsRow;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!news} idPrefix="news">
      {news ? (
        <>
          <input type="hidden" name="id" value={news.id} />
          <input type="hidden" name="updatedAt" value={news.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="News Details" id="news-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Headline" defaultValue={news?.title} max={180} required />
          <TextField name="slug" label="URL Slug" defaultValue={news?.slug} max={200} required />
          <TextField name="category" label="Category" defaultValue={news?.category ?? "Artificial Intelligence"} max={60} required />
          <TextField name="sourceName" label="Source Name" defaultValue={news?.sourceName ?? ""} max={100} />
          <TextField name="sourceUrl" label="Source URL" type="url" defaultValue={news?.sourceUrl ?? ""} placeholder="https://..." />
        </div>
        <TextAreaField name="summary" label="Summary" defaultValue={news?.summary} rows={3} max={400} required />
        <MediaPicker
          name="coverMediaId"
          label="Cover Image"
          media={[...media]}
          defaultId={news?.coverMediaId ?? undefined}
          raster
        />
      </Panel>

      <Panel title="News Body" id="news-body">
        <TextAreaField name="content" label="Content (Markdown)" defaultValue={news?.content} rows={14} required />
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <CheckboxField name="isCuratedSummary" label="Curated summary" defaultChecked={news?.isCuratedSummary ?? true} />
          <CheckboxField name="featured" label="Feature on news hub" defaultChecked={news?.featured} />
          <StatusSelect defaultValue={news?.status ?? "published"} />
        </div>
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{news ? "Save news item" : "Publish news item"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

// ------------------------------------------------------------------ Resource

export function LearningResourceForm({
  action,
  resource,
  media,
}: {
  action: FormAction;
  resource?: LearningResourceRow;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!resource} idPrefix="resource">
      {resource ? (
        <>
          <input type="hidden" name="id" value={resource.id} />
          <input type="hidden" name="updatedAt" value={resource.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Resource Details" id="resource-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Title" defaultValue={resource?.title} max={140} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="resource-category" className={tokens.overrides["label"]}>
              Category
            </label>
            <select
              id="resource-category"
              name="category"
              defaultValue={resource?.category ?? "cheatsheet"}
              className={tokens.overrides["input"]}
            >
              <option value="cheatsheet">Cheatsheet</option>
              <option value="dataset">Dataset</option>
              <option value="book">Book</option>
              <option value="tool">Tool</option>
              <option value="documentation">Documentation</option>
            </select>
          </div>
        </div>
        <TextField name="url" label="Resource URL" type="url" defaultValue={resource?.url} placeholder="https://..." required />
        <TextAreaField name="description" label="Description" defaultValue={resource?.description} rows={4} max={400} required />
        <MediaPicker
          name="mediaId"
          label="Preview Image (optional)"
          media={[...media]}
          defaultId={resource?.mediaId ?? undefined}
          raster
        />
        <CheckboxField name="isFree" label="Free / Open access" defaultChecked={resource?.isFree ?? true} />
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{resource ? "Save resource" : "Create resource"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

// ------------------------------------------------------------------ Tutorial

export function TutorialForm({
  action,
  tutorial,
  media,
}: {
  action: FormAction;
  tutorial?: TutorialRow;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!tutorial} idPrefix="tutorial">
      {tutorial ? (
        <>
          <input type="hidden" name="id" value={tutorial.id} />
          <input type="hidden" name="updatedAt" value={tutorial.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Tutorial Metadata" id="tutorial-metadata">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Title" defaultValue={tutorial?.title} max={160} required />
          <TextField name="slug" label="URL Slug" defaultValue={tutorial?.slug} max={160} required />
          <TextField
            name="category"
            label="Group / Category"
            defaultValue={tutorial?.category ?? "Data Science"}
            hint="Used for the /tutorials group tabs (e.g. Data Science, Computer Science)."
            max={80}
            required
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tutorial-icon" className={tokens.overrides["label"]}>
              Icon
            </label>
            <select
              id="tutorial-icon"
              name="icon"
              defaultValue={tutorial?.icon ?? "Code"}
              className={tokens.overrides["input"]}
            >
              <option value="Shield">Shield (Security)</option>
              <option value="Database">Database (Warehouse)</option>
              <option value="Cpu">CPU (ML / AI)</option>
              <option value="Workflow">Workflow (Data Engineering)</option>
              <option value="Server">Server (Computer Science)</option>
              <option value="LineChart">Chart (Analytics)</option>
              <option value="Code">Code (General)</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tutorial-difficulty" className={tokens.overrides["label"]}>
              Difficulty Level
            </label>
            <select
              id="tutorial-difficulty"
              name="difficulty"
              defaultValue={tutorial?.difficulty ?? "beginner"}
              className={tokens.overrides["input"]}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <TextField
            name="sortOrder"
            label="Display Order"
            defaultValue={String(tutorial?.sortOrder ?? 0)}
            required
          />
        </div>
        <TextAreaField name="description" label="Description" defaultValue={tutorial?.description} rows={3} max={500} required />
        <TextField
          name="coverUrl"
          label="External Cover Image URL (HTTPS)"
          type="url"
          defaultValue={tutorial?.coverUrl ?? ""}
          hint="Optional Pexels/Unsplash URL. Overridden if a Media Library upload is selected below."
        />
        <MediaPicker
          name="coverMediaId"
          label="Uploaded Cover Image (optional)"
          media={[...media]}
          defaultId={tutorial?.coverMediaId ?? undefined}
          raster
        />
        <div className="pt-2">
          <StatusSelect defaultValue={tutorial?.status ?? "published"} />
        </div>
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{tutorial ? "Save tutorial" : "Create tutorial"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

// ------------------------------------------------------------------ Tutorial Lesson

export function TutorialLessonForm({
  action,
  lesson,
  chapterId,
}: {
  action: FormAction;
  lesson?: TutorialLessonRow;
  chapterId: string;
}) {
  return (
    <ActionForm action={action} quiet={!lesson} idPrefix="lesson">
      {lesson ? (
        <>
          <input type="hidden" name="id" value={lesson.id} />
          <input type="hidden" name="updatedAt" value={lesson.updatedAt.toISOString()} />
        </>
      ) : null}
      <input type="hidden" name="chapterId" value={chapterId} />

      <Panel title="Chapter / Lesson Details" id="lesson-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Title (EN)" defaultValue={lesson?.title} max={200} required />
          <TextField name="titleKm" label="Title (KM, optional)" defaultValue={lesson?.titleKm ?? ""} max={260} />
          <TextField name="slug" label="Slug" defaultValue={lesson?.slug} max={160} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lesson-contentFormat" className={tokens.overrides["label"]}>
              Content Format
            </label>
            <select
              id="lesson-contentFormat"
              name="contentFormat"
              defaultValue={lesson?.contentFormat ?? "markdown"}
              className={tokens.overrides["input"]}
            >
              <option value="markdown">Markdown</option>
              <option value="html">Rich HTML (Book / SVG / KaTeX / Mermaid)</option>
            </select>
          </div>
          <TextField name="readingMinutes" label="Reading Minutes" defaultValue={String(lesson?.readingMinutes ?? 10)} required />
          <TextField name="sortOrder" label="Sort Order" defaultValue={String(lesson?.sortOrder ?? 1)} required />
        </div>
        <TextAreaField
          name="content"
          label="Body Content"
          defaultValue={lesson?.content}
          rows={22}
          required
          hint="Full Markdown or sanitized rich HTML (supports Skitch SVGs, Mermaid pre blocks, KaTeX, checklists, terminal mockups)."
        />
      </Panel>

      <Panel title="Optional Code & Status" id="lesson-code">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="language" label="Code Language" defaultValue={lesson?.language ?? "python"} required />
        </div>
        <TextAreaField name="codeSnippet" label="Code Snippet (optional)" defaultValue={lesson?.codeSnippet ?? ""} rows={6} />
        <TextAreaField name="expectedOutput" label="Expected Output (optional)" defaultValue={lesson?.expectedOutput ?? ""} rows={4} />
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <CheckboxField name="isInteractive" label="Interactive chapter" defaultChecked={lesson?.isInteractive ?? true} />
          <StatusSelect defaultValue={lesson?.status ?? "published"} />
        </div>
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{lesson ? "Save chapter" : "Create chapter"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

// ------------------------------------------------------------------ Capability / Service

export function CapabilityForm({
  action,
  capability,
}: {
  action: FormAction;
  capability?: CapabilityRow;
}) {
  return (
    <ActionForm action={action} quiet={!capability} idPrefix="capability">
      {capability ? (
        <>
          <input type="hidden" name="id" value={capability.id} />
          <input type="hidden" name="updatedAt" value={capability.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Service / Capability Details" id="capability-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Title (EN)" defaultValue={capability?.title} max={120} required />
          <TextField name="titleKm" label="Title (KM)" defaultValue={capability?.titleKm ?? ""} max={160} />
          <TextField name="slug" label="Slug" defaultValue={capability?.slug} max={80} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="capability-icon" className={tokens.overrides["label"]}>
              Icon
            </label>
            <select
              id="capability-icon"
              name="icon"
              defaultValue={capability?.icon ?? "layers"}
              className={tokens.overrides["input"]}
            >
              <option value="activity">Activity</option>
              <option value="trending-up">Trending Up</option>
              <option value="layers">Layers</option>
              <option value="database">Database</option>
              <option value="shield">Shield</option>
              <option value="cpu">CPU</option>
              <option value="code">Code</option>
            </select>
          </div>
          <TextField name="href" label="Teaser Link" defaultValue={capability?.href ?? "#services"} required />
          <TextField name="sortOrder" label="Sort Order" defaultValue={String(capability?.sortOrder ?? 0)} required />
        </div>
        <TextAreaField name="body" label="Description (EN)" defaultValue={capability?.body} rows={3} max={450} required />
        <TextAreaField name="bodyKm" label="Description (KM)" defaultValue={capability?.bodyKm ?? ""} rows={3} max={600} />
        <CheckboxField name="isVisible" label="Visible on homepage (#services and hero teasers)" defaultChecked={capability?.isVisible ?? true} />
      </Panel>

      <div className="flex justify-end">
        <SubmitButton>{capability ? "Save service" : "Create service"}</SubmitButton>
      </div>
    </ActionForm>
  );
}
