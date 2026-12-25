import type { Metadata } from "next";

import { ActionForm } from "@/components/admin/action-form";
import { TextAreaField, TextField } from "@/components/admin/fields";
import { StringListEditor } from "@/components/admin/list-editors";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { getSettings } from "@/lib/cms/admin-queries";

import { updateSeo } from "../../_actions/settings";

export const metadata: Metadata = { title: "SEO settings" };

export default async function SeoSettingsPage() {
  const { allowed } = await requirePagePermission("settings:write", "/admin/settings");
  if (!allowed) return <AccessDenied />;
  const { seo } = await getSettings();

  return (
    <>
      <PageHeader
        title="SEO settings"
        description="How the site appears in search results and when shared. Only administrators can change these."
      />
      <ActionForm action={updateSeo} idPrefix="seo">
        <Panel title="Search results" id="search">
          <TextField name="title" label="Page title" hint="The browser tab and the blue link in search results." defaultValue={seo.title} max={120} required />
          <TextField name="titleTemplate" label="Title template for other pages" hint="%s is replaced by the page's own title, e.g. on the 404 page." defaultValue={seo.titleTemplate} max={80} required />
          <TextAreaField name="description" label="Meta description" hint="Around 150 characters reads best in results." defaultValue={seo.description} rows={3} max={300} required />
          <StringListEditor name="keywords" label="Keywords" itemLabel="Keyword" defaultItems={seo.keywords} addLabel="Add keyword" />
          <TextField name="locale" label="Locale" hint="e.g. en_US" defaultValue={seo.locale} required />
        </Panel>
        <Panel title="Sharing" id="sharing" description="Link previews on LinkedIn, Slack, iMessage (Open Graph) and X.">
          <TextField name="ogTitle" label="Open Graph title" hint="Also the big headline on the generated share image." defaultValue={seo.ogTitle} max={120} required />
          <TextAreaField name="ogDescription" label="Open Graph description" defaultValue={seo.ogDescription} rows={3} max={300} required />
          <TextField name="twitterTitle" label="X title" defaultValue={seo.twitterTitle} max={120} required />
          <TextAreaField name="twitterDescription" label="X description" defaultValue={seo.twitterDescription} rows={3} max={300} required />
          <TextField name="twitterHandle" label="X handle (optional)" hint="e.g. @handle — leave empty if there is no X account." defaultValue={seo.twitterHandle ?? ""} />
        </Panel>
        <div>
          <SubmitButton>Save SEO settings</SubmitButton>
        </div>
      </ActionForm>

      <Panel
        title="Full CMS Backup Export"
        id="backup"
        description="Download all content tables (settings, services, projects, experience, articles, tutorials, news, resources, research, and media metadata) as JSON. Passwords, sessions, and login logs are never included."
      >
        <div>
          <Button variant="secondary" asChild>
            <a href="/api/v1/backup" download>
              Export backup (JSON)
            </a>
          </Button>
        </div>
      </Panel>
    </>
  );
}
