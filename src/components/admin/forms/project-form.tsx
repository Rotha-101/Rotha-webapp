import { ActionForm } from "@/components/admin/action-form";
import { TextAreaField, TextField } from "@/components/admin/fields";
import { StringListEditor } from "@/components/admin/list-editors";
import { MediaPicker } from "@/components/admin/media-picker";
import { Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import type { MediaDto } from "@/lib/cms/admin-queries";
import type { FormAction } from "@/lib/cms/action-state";
import type { ProjectRow } from "@/lib/db/schema";

export function ProjectForm({
  action,
  project,
  media,
}: {
  action: FormAction;
  project?: ProjectRow;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!project}>
      {project ? (
        <>
          <input type="hidden" name="id" value={project.id} />
          <input type="hidden" name="updatedAt" value={project.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Project" id="project-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" defaultValue={project?.name} max={60} required />
          <TextField
            name="domain"
            label="Domain shown in the browser frame"
            hint="Without https:// — e.g. mokoboko.xyz"
            defaultValue={project?.domain}
            required
          />
          <TextField
            name="href"
            label="Live URL"
            type="url"
            hint="Must start with https://"
            defaultValue={project?.href}
            required
          />
          <TextField
            name="linkLabel"
            label="Link text"
            hint="e.g. Visit mokoboko.xyz"
            defaultValue={project?.linkLabel}
            max={60}
            required
          />
        </div>
        <TextAreaField name="description" label="Description" defaultValue={project?.description} rows={3} max={300} required />
        <TextAreaField
          name="role"
          label="My role"
          hint="Shown in grey under the description."
          defaultValue={project?.role}
          rows={3}
          max={300}
          required
        />
      </Panel>

      <Panel title="Screenshot" id="project-screenshot">
        <MediaPicker
          name="screenshotMediaId"
          label="Screenshot"
          media={media}
          defaultId={project?.screenshotMediaId}
          raster
          required
          hint="A 16:9 PNG, JPEG or WebP works best — it is cropped to 16:9 on the site."
        />
        <TextAreaField
          name="screenshotAlt"
          label="Screenshot alt text"
          hint="Describe what the screenshot shows. Do not repeat the project name — the heading right below already says it."
          defaultValue={project?.screenshotAlt}
          rows={2}
          max={300}
          required
        />
      </Panel>

      <Panel title="Stack" id="project-stack">
        <StringListEditor
          name="stack"
          label="Technologies"
          itemLabel="Technology"
          defaultItems={project?.stack ?? [""]}
          addLabel="Add technology"
          min={1}
          required
        />
      </Panel>

      <div className="flex gap-3">
        <SubmitButton>{project ? "Save project" : "Create project"}</SubmitButton>
      </div>
    </ActionForm>
  );
}
