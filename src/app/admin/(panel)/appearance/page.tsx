import type { Metadata } from "next";
import { Suspense } from "react";

import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, TextAreaField, TextField } from "@/components/admin/fields";
import { Flash } from "@/components/admin/flash";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";

import { uploadCvPdf } from "../../_actions/media";
import { updateAppearance } from "../../_actions/settings";

const HUB_KEYS = [
  { key: "articles", label: "Articles Hub (/articles)" },
  { key: "tutorials", label: "Tutorials Hub (/tutorials)" },
  { key: "news", label: "Tech News Hub (/news)" },
  { key: "resources", label: "Resources Hub (/resources)" },
  { key: "projects", label: "Projects Hub (/projects)" },
  { key: "research", label: "Research Hub (/research)" },
] as const;

export const metadata: Metadata = { title: "Appearance & Layout" };

export default async function AdminAppearancePage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/appearance");
  if (!allowed) return <AccessDenied />;

  const settings = await getSettings();
  const appearance = resolveAppearance(settings.appearance);
  const canUploadCv = can(user.role, "settings:write");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Appearance & Layout"
        description="Control homepage section visibility, Hero display name, slideshow backdrops, header CV/CTA buttons, and hub page backgrounds from PostgreSQL."
      />

      <ActionForm action={updateAppearance} idPrefix="appearance">
        <Panel
          title="Homepage Section Visibility"
          id="visibility"
          description="Show or hide any band on the homepage without changing code."
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <CheckboxField name="sectionVisibility.work" label="Selected Projects (#work)" defaultChecked={appearance.sectionVisibility.work} />
            <CheckboxField name="sectionVisibility.services" label="Services (#services)" defaultChecked={appearance.sectionVisibility.services} />
            <CheckboxField name="sectionVisibility.about" label="About (#about)" defaultChecked={appearance.sectionVisibility.about} />
            <CheckboxField name="sectionVisibility.stack" label="Tech Stack (#stack)" defaultChecked={appearance.sectionVisibility.stack} />
            <CheckboxField name="sectionVisibility.experience" label="Career Roadmap (#experience)" defaultChecked={appearance.sectionVisibility.experience} />
            <CheckboxField name="sectionVisibility.testimonials" label="Testimonials (#testimonials)" defaultChecked={appearance.sectionVisibility.testimonials} />
            <CheckboxField name="sectionVisibility.contact" label="Contact Banner (#contact)" defaultChecked={appearance.sectionVisibility.contact} />
          </div>
        </Panel>

        <Panel title="Hero Display Name & Header Actions" id="hero-header">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="heroFirstNameEn" label="Hero First Line (EN)" defaultValue={appearance.heroFirstNameEn} max={40} required />
            <TextField name="heroLastNameEn" label="Hero Second Line (EN)" defaultValue={appearance.heroLastNameEn} max={40} required />
            <TextField name="heroFirstNameKm" label="Hero First Line (KM)" defaultValue={appearance.heroFirstNameKm} max={60} required />
            <TextField name="heroLastNameKm" label="Hero Second Line (KM)" defaultValue={appearance.heroLastNameKm} max={60} required />
            <TextField name="cvLabel" label="CV Button Label" defaultValue={appearance.cvLabel} max={40} required />
            <TextField name="cvHref" label="CV Download Path / URL" defaultValue={appearance.cvHref} max={200} required />
            <TextField name="ctaLabel" label="Header CTA Label" defaultValue={appearance.ctaLabel} max={40} required />
            <TextField name="ctaHref" label="Header CTA Link" defaultValue={appearance.ctaHref} max={200} required />
          </div>
        </Panel>

        <Panel
          title="Hero Slideshow Backdrops"
          id="hero-slides"
          description="Use site paths starting with / or full https:// image URLs."
        >
          <div className="flex flex-col gap-5">
            {appearance.heroSlides.map((slide, idx) => (
              <div key={idx} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <TextField
                  name={`heroSlides.${idx}.src`}
                  label={`Slide ${idx + 1} Image URL`}
                  defaultValue={slide.src}
                  required
                />
                <TextField
                  name={`heroSlides.${idx}.alt`}
                  label={`Slide ${idx + 1} Alt Text`}
                  defaultValue={slide.alt}
                  required
                />
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Contact Banner & Hub Page Backdrops"
          id="backdrops"
          description="Controls the full-screen background image on the Contact banner and every hub page."
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="pageBackdrops.cta" label="Contact Banner Backdrop" defaultValue={appearance.pageBackdrops.cta} required />
            <TextField name="pageBackdrops.articles" label="Articles Backdrop" defaultValue={appearance.pageBackdrops.articles} required />
            <TextField name="pageBackdrops.tutorials" label="Tutorials Backdrop" defaultValue={appearance.pageBackdrops.tutorials} required />
            <TextField name="pageBackdrops.news" label="News Backdrop" defaultValue={appearance.pageBackdrops.news} required />
            <TextField name="pageBackdrops.resources" label="Resources Backdrop" defaultValue={appearance.pageBackdrops.resources} required />
            <TextField name="pageBackdrops.projects" label="Projects Backdrop" defaultValue={appearance.pageBackdrops.projects} required />
            <TextField name="pageBackdrops.research" label="Research Backdrop" defaultValue={appearance.pageBackdrops.research} required />
          </div>
        </Panel>

        <Panel
          title="Bilingual Hub Page Headers (EN / KM)"
          id="hub-headers"
          description="Edit the hero eyebrow, title, and summary for every hub page in both English and Khmer. Leave Khmer blank to fall back to English."
        >
          <div className="flex flex-col gap-6">
            {HUB_KEYS.map(({ key, label }) => {
              const header = appearance.hubHeaders[key];
              return (
                <fieldset
                  key={key}
                  className={tokens.overrides["admin-panel"]}
                >
                  <div className="flex flex-col gap-4 p-4">
                    <legend className={tokens.overrides["label"]}>{label}</legend>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <TextField
                        name={`hubHeaders.${key}.eyebrow`}
                        label="Eyebrow (EN)"
                        defaultValue={header.eyebrow}
                        max={60}
                        required
                      />
                      <TextField
                        name={`hubHeaders.${key}.eyebrowKm`}
                        label="Eyebrow (KM)"
                        defaultValue={header.eyebrowKm ?? ""}
                        max={100}
                      />
                      <TextField
                        name={`hubHeaders.${key}.title`}
                        label="Title (EN)"
                        defaultValue={header.title}
                        max={140}
                        required
                      />
                      <TextField
                        name={`hubHeaders.${key}.titleKm`}
                        label="Title (KM)"
                        defaultValue={header.titleKm ?? ""}
                        max={220}
                      />
                      <TextAreaField
                        name={`hubHeaders.${key}.summary`}
                        label="Summary (EN)"
                        defaultValue={header.summary}
                        rows={2}
                        max={400}
                        required
                      />
                      <TextAreaField
                        name={`hubHeaders.${key}.summaryKm`}
                        label="Summary (KM)"
                        defaultValue={header.summaryKm ?? ""}
                        rows={2}
                        max={600}
                      />
                    </div>
                  </div>
                </fieldset>
              );
            })}
          </div>
        </Panel>

        <div className="flex justify-end">
          <SubmitButton>Save appearance &amp; layout</SubmitButton>
        </div>
      </ActionForm>

      {canUploadCv ? (
        <Panel
          title="Upload CV PDF"
          id="cv-upload"
          description="Validates %PDF- magic bytes (max 4 MB) and automatically updates the header Download CV link."
        >
          <ActionForm action={uploadCvPdf} idPrefix="cv-upload" className="gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cv-upload-file" className={tokens.overrides["label"]}>
                PDF file
              </label>
              <input
                id="cv-upload-file"
                name="file"
                type="file"
                accept="application/pdf,.pdf"
                required
                className={tokens.overrides["input"]}
              />
            </div>
            <div>
              <SubmitButton pendingLabel="Uploading PDF…">Upload &amp; set CV</SubmitButton>
            </div>
          </ActionForm>
        </Panel>
      ) : null}
    </>
  );
}
