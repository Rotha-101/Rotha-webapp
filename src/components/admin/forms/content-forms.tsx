import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { StringListEditor } from "@/components/admin/list-editors";
import { MediaPicker } from "@/components/admin/media-picker";
import { Panel } from "@/components/admin/page-header";
import { AvatarFields, EndMonthField } from "@/components/admin/special-fields";
import { SubmitButton } from "@/components/admin/submit-button";
import type { MediaDto } from "@/lib/cms/admin-queries";
import type { FormAction } from "@/lib/cms/action-state";
import type {
  ExperienceRoleRow,
  FaqItemRow,
  TechGroupRow,
  TechItemRow,
  TestimonialRow,
  TrustMarkRow,
} from "@/lib/db/schema";

// Create/edit forms for the simpler lists. Each posts the row id and the
// updated_at it was opened with when editing (optimistic concurrency).

function Version({ row }: { row?: { id: string; updatedAt: Date } }) {
  return row ? (
    <>
      <input type="hidden" name="id" value={row.id} />
      <input type="hidden" name="updatedAt" value={row.updatedAt.toISOString()} />
    </>
  ) : null;
}

export function RoleForm({ action, role, media }: { action: FormAction; role?: ExperienceRoleRow; media: readonly MediaDto[] }) {
  return (
    <ActionForm action={action} quiet={!role}>
      <Version row={role} />
      <Panel title="Role" id="role-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="position" label="Position" defaultValue={role?.position} max={80} required />
          <TextField name="company" label="Company" defaultValue={role?.company} max={80} required />
          <TextField
            name="startMonth"
            label="Start month"
            type="month"
            defaultValue={role?.startMonth}
            hint="Durations are calculated from the dates."
            required
          />
          <EndMonthField defaultValue={role?.endMonth} />
        </div>
        <MediaPicker
          name="logoMediaId"
          label="Company logo"
          media={media}
          defaultId={role?.logoMediaId}
          required
          hint="A wide wordmark; SVG works best."
        />
      </Panel>
      <Panel title="Highlights" id="role-bullets">
        <StringListEditor
          name="bullets"
          label="Bullet points"
          itemLabel="Bullet"
          defaultItems={role?.bullets ?? [""]}
          multiline
          addLabel="Add bullet"
          min={1}
          required
        />
      </Panel>
      <Panel title="Career Roadmap Card Details" id="role-roadmap" description="Displayed in the interactive Career Roadmap diagram on the homepage.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="organizationSubtitle" label="Organization Subtitle" defaultValue={role?.organizationSubtitle ?? ""} max={120} hint="e.g. Energy Storage Engineering · Phnom Penh" />
          <TextField name="stageTag" label="Stage Tag" defaultValue={role?.stageTag ?? ""} max={120} hint="e.g. 03 • CURRENT & ACHIEVED • SchneiTec" />
        </div>
        <TextAreaField name="learned" label="What I Learned" defaultValue={role?.learned ?? ""} rows={3} max={400} />
        <TextAreaField name="achieved" label="Key Achieved Outcome" defaultValue={role?.achieved ?? ""} rows={3} max={400} />
        <StringListEditor name="tags" label="Skill Tags" itemLabel="Tag" defaultItems={role?.tags ?? []} addLabel="Add tag" />
        <CheckboxField name="isActiveRole" label="Mark as Active Role (green pulse badge)" defaultChecked={role?.isActiveRole ?? false} />
      </Panel>
      <div>
        <SubmitButton>{role ? "Save role" : "Create role"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function TestimonialForm({
  action,
  testimonial,
  media,
}: {
  action: FormAction;
  testimonial?: TestimonialRow;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!testimonial}>
      <Version row={testimonial} />
      <Panel title="Testimonial" id="testimonial-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" defaultValue={testimonial?.name} max={80} required />
          <TextField
            name="title"
            label="Title"
            hint="e.g. Founder, inboxgenie.io"
            defaultValue={testimonial?.title}
            max={120}
            required
          />
        </div>
        <TextAreaField
          name="quote"
          label="Quote"
          hint="Word for word, exactly as the person wrote it — including their spelling and capitals. Only surrounding spaces are trimmed."
          defaultValue={testimonial?.quote}
          rows={5}
          max={600}
          required
        />
        <AvatarFields
          media={media}
          defaultKind={testimonial && !testimonial.avatarMediaId ? "initials" : "photo"}
          defaultMediaId={testimonial?.avatarMediaId}
          defaultInitials={testimonial?.initials}
          defaultTone={testimonial?.tone}
        />
      </Panel>
      <div>
        <SubmitButton>{testimonial ? "Save testimonial" : "Create testimonial"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function FaqForm({ action, faq }: { action: FormAction; faq?: FaqItemRow }) {
  return (
    <ActionForm action={action} quiet={!faq}>
      <Version row={faq} />
      <Panel title="Question and answer" id="faq-details">
        <TextField name="question" label="Question" defaultValue={faq?.question} max={160} required />
        <TextAreaField name="answer" label="Answer" defaultValue={faq?.answer} rows={5} max={1000} required />
      </Panel>
      <div>
        <SubmitButton>{faq ? "Save entry" : "Create entry"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function TechGroupForm({ action, group }: { action: FormAction; group?: TechGroupRow }) {
  return (
    <ActionForm action={action} quiet={!group}>
      <Version row={group} />
      <Panel title="Group" id="group-details">
        <TextField name="title" label="Title" defaultValue={group?.title} max={60} required />
        <TextField
          name="descriptor"
          label="One-line description"
          defaultValue={group?.descriptor}
          max={160}
          required
        />
      </Panel>
      <div>
        <SubmitButton>{group ? "Save group" : "Create group"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function TechItemForm({
  action,
  item,
  groups,
  defaultGroupId,
  media,
}: {
  action: FormAction;
  item?: TechItemRow;
  groups: readonly TechGroupRow[];
  defaultGroupId?: string;
  media: readonly MediaDto[];
}) {
  return (
    <ActionForm action={action} quiet={!item}>
      <Version row={item} />
      <Panel title="Technology" id="item-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" defaultValue={item?.name} max={60} required />
          <TextField
            name="href"
            label="Official site"
            type="url"
            hint="https:// link to the project's homepage or docs."
            defaultValue={item?.href}
            required
          />
          <SelectField
            name="groupId"
            label="Group"
            defaultValue={item?.groupId ?? defaultGroupId ?? groups[0]?.id}
            options={groups.map((g) => ({ value: g.id, label: g.title }))}
            required
          />
        </div>
        <MediaPicker
          name="logoMediaId"
          label="Logo"
          media={media}
          defaultId={item?.logoMediaId}
          required
          hint="Square-ish SVG logos look best; very wide or tall ones are sized automatically."
        />
      </Panel>
      <div>
        <SubmitButton>{item ? "Save technology" : "Add technology"}</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function TrustMarkForm({ action, mark, media }: { action: FormAction; mark?: TrustMarkRow; media: readonly MediaDto[] }) {
  return (
    <ActionForm action={action} quiet={!mark}>
      <Version row={mark} />
      <Panel title="Client logo" id="mark-details">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            name="name"
            label="Client name"
            hint="Also the logo's alt text — it is the link's only content."
            defaultValue={mark?.name}
            max={60}
            required
          />
          <TextField name="href" label="Link (optional)" type="url" defaultValue={mark?.href ?? ""} />
          <SelectField
            name="size"
            label="Optical size"
            hint="Logos crop differently; pick whichever makes this one look as big as its neighbours."
            defaultValue={mark?.size ?? "md"}
            options={[
              { value: "sm", label: "Small (tight crops)" },
              { value: "md", label: "Medium" },
              { value: "lg", label: "Large (padded files)" },
            ]}
          />
        </div>
        <MediaPicker
          name="logoMediaId"
          label="Logo (optional)"
          media={media}
          defaultId={mark?.logoMediaId}
          hint="Without a logo the client name is shown as a wordmark."
        />
      </Panel>
      <div>
        <SubmitButton>{mark ? "Save client logo" : "Create client logo"}</SubmitButton>
      </div>
    </ActionForm>
  );
}
