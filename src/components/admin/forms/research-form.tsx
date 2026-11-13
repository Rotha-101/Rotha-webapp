import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, TextAreaField, TextField } from "@/components/admin/fields";
import { StringListEditor } from "@/components/admin/list-editors";
import { Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormAction } from "@/lib/cms/action-state";
import type { ResearchPaperRow } from "@/lib/db/schema";
import * as tokens from "@/design/tokens";

export function ResearchPaperForm({
  action,
  paper,
}: {
  action: FormAction;
  paper?: ResearchPaperRow;
}) {
  return (
    <ActionForm action={action} quiet={!paper}>
      {paper ? (
        <>
          <input type="hidden" name="id" value={paper.id} />
          <input type="hidden" name="updatedAt" value={paper.updatedAt.toISOString()} />
        </>
      ) : null}

      <Panel title="Paper Metadata" id="paper-metadata">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="title" label="Paper Title" defaultValue={paper?.title} max={220} required />
          <TextField name="slug" label="URL Slug" defaultValue={paper?.slug} hint="e.g. longitudinal-degradation-modeling-bess" max={240} required />
          <TextField name="subtitle" label="Subtitle / Scope" defaultValue={paper?.subtitle || ""} max={250} />
          <TextField name="category" label="Research Category" defaultValue={paper?.category || "Energy Storage & BESS"} max={80} required />
          <TextField name="publicationVenue" label="Publication Venue / Journal" defaultValue={paper?.publicationVenue || "ITC Technical Report Series"} max={180} />
          <TextField name="doi" label="Digital Object Identifier (DOI)" defaultValue={paper?.doi || ""} hint="e.g. 10.5281/zenodo.10824912" max={100} />
          <TextField name="pdfUrl" label="PDF Document URL" defaultValue={paper?.pdfUrl || "/files/chea-rotha-cv.pdf"} hint="Path or link to the full PDF manuscript" />
          <TextField name="readingTimeMinutes" label="Reading Time (Minutes)" defaultValue={paper?.readingTimeMinutes?.toString() || "15"} required />
        </div>
      </Panel>

      <Panel title="Authors & Affiliations" id="paper-authors">
        <div className="flex flex-col gap-6">
          <StringListEditor
            name="authors"
            label="Authors"
            itemLabel="Author"
            defaultItems={paper?.authors ?? ["Chea Rotha"]}
            hint="List each author name in publication order."
          />
          <StringListEditor
            name="affiliations"
            label="Institutional Affiliations"
            itemLabel="Affiliation"
            defaultItems={paper?.affiliations ?? ["Institute of Technology of Cambodia (ITC)"]}
            hint="e.g. Institute of Technology of Cambodia, Schneitec Co., Ltd."
          />
          <StringListEditor
            name="keywords"
            label="Keywords & Academic Tags"
            itemLabel="Keyword"
            defaultItems={paper?.keywords ?? ["BESS", "Time Series", "Machine Learning"]}
            hint="Used for academic search indexing and metadata."
          />
        </div>
      </Panel>

      <Panel title="Abstract & Scientific Content" id="paper-body">
        <div className="flex flex-col gap-6">
          <TextAreaField
            name="abstract"
            label="Paper Abstract"
            defaultValue={paper?.abstract}
            rows={5}
            hint="Concise summary covering objectives, methodology, and primary empirical findings."
            required
          />

          <TextAreaField
            name="content"
            label="Full Paper Content (Markdown & KaTeX)"
            defaultValue={paper?.content}
            rows={14}
            hint="Use # for major sections, ## for subheadings, ```python for code, and $$ for display math equations."
            required
          />

          <TextAreaField
            name="citationBibtex"
            label="BibTeX Citation Entry"
            defaultValue={paper?.citationBibtex || ""}
            rows={5}
            hint="Formatted @article or @inproceedings BibTeX citation."
          />

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <CheckboxField name="featured" label="Feature this paper on the research hub" defaultChecked={paper?.featured} />
            <div className="flex items-center gap-3">
              <label htmlFor="status" className={tokens.overrides["card-meta"]}>Status:</label>
              <select
                id="status"
                name="status"
                defaultValue={paper?.status || "published"}
                className={tokens.overrides["input"]}
              >
                <option value="published">Published</option>
                <option value="draft">Draft (Hidden from public)</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>
        </div>
      </Panel>

      <div className="flex items-center justify-end gap-3 pt-4">
        <SubmitButton>{paper ? "Save paper changes" : "Create publication"}</SubmitButton>
      </div>
    </ActionForm>
  );
}
