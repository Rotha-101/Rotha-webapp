import { ActionForm } from "@/components/admin/action-form";
import { TextAreaField, TextField } from "@/components/admin/fields";
import { Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { updateSectionHeader } from "@/app/admin/_actions/settings";
import type { EditableSection, SectionHeaderSettings } from "@/lib/cms/settings-types";

/** The badge, heading and subhead above a public section. The About band
 *  has no subhead by design, so its form does not offer one. */
export function SectionHeaderPanel({
  section,
  header,
  publicLabel,
}: {
  section: EditableSection;
  header: SectionHeaderSettings;
  publicLabel: string;
}) {
  return (
    <Panel
      title="Section heading"
      id="section-heading"
      description={`The pill, heading and intro shown above the ${publicLabel} section.`}
    >
      <ActionForm action={updateSectionHeader} idPrefix="section-header" className="gap-4">
        <input type="hidden" name="section" value={section} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <TextField name="eyebrow" label="Pill" defaultValue={header.eyebrow} max={40} required />
          <TextField
            name="heading"
            label="Heading"
            defaultValue={header.heading}
            max={120}
            required
            className="md:col-span-2"
          />
        </div>
        {section !== "about" ? (
          <TextAreaField name="subhead" label="Intro" defaultValue={header.subhead} rows={2} max={300} />
        ) : null}
        <div>
          <SubmitButton>Save heading</SubmitButton>
        </div>
      </ActionForm>
    </Panel>
  );
}
