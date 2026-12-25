import { AlertIcon } from "@primer/octicons-react";
import type { Metadata } from "next";

import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, TextAreaField, TextField } from "@/components/admin/fields";
import { SocialLinksEditor, StringListEditor, TerminalLinesEditor } from "@/components/admin/list-editors";
import { MediaPicker } from "@/components/admin/media-picker";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { SectionHeaderPanel } from "@/components/admin/section-header-panel";
import { SubmitButton } from "@/components/admin/submit-button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import type { LinkItem } from "@/content/types";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { availabilityWarnings, getSettings, listMedia } from "@/lib/cms/admin-queries";
import { formatRichText } from "@/lib/cms/rich-text";
import { cn } from "@/lib/cn";

import { updateAbout, updateCta, updateHero, updateProfile } from "../../_actions/settings";

export const metadata: Metadata = { title: "Profile & page copy" };

const LINK_HINT = "#work, #contact… for sections; /files/… for the CV; or a full https:// / mailto: / tel: link.";

function LinkFields({ name, legend, value }: { name: string; legend: string; value: LinkItem }) {
  return (
    <fieldset className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <legend className={cn(tokens.overrides["label"], "mb-3")}>{legend}</legend>
      <TextField name={`${name}.label`} label="Label" defaultValue={value.label} max={60} required />
      <TextField name={`${name}.href`} label="Link" defaultValue={value.href} hint={LINK_HINT} required />
    </fieldset>
  );
}

function OnThisPage() {
  const links = [
    ["#profile", "Profile & availability"],
    ["#hero", "Hero"],
    ["#about", "About"],
    ["#contact", "Contact"],
  ];
  return (
    <nav aria-label="On this page" className="flex flex-wrap gap-1">
      {links.map(([href, label]) => (
        <a
          key={href}
          href={href}
          className={cn(tokens.overrides["admin-nav-link"], tokens.overrides["admin-nav-link-hover"], tokens.overrides["focus-ring"])}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export default async function ProfilePage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/profile");
  if (!allowed) return <AccessDenied />;
  const [settings, media, warnings] = await Promise.all([getSettings(), listMedia(), availabilityWarnings()]);
  const { profile, hero, about, cta } = settings;

  return (
    <>
      <PageHeader
        title="Profile & page copy"
        description="Who you are, the hero at the top of the page, the About section and the contact band. Each block saves on its own."
      />
      <OnThisPage />

      <Panel title="Profile & availability" id="profile" description="Used across the hero, footer, contact band, share image and structured data.">
        <ActionForm action={updateProfile} idPrefix="profile">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="name" label="Name" defaultValue={profile.name} max={80} required />
            <TextField name="jobTitle" label="Job title" hint="Printed on the share image — keep it short." defaultValue={profile.jobTitle} max={40} required />
            <TextField name="wordmark" label="Footer wordmark" defaultValue={profile.wordmark} max={40} required />
            <TextField name="tagline" label="Footer tagline" defaultValue={profile.tagline} max={160} required />
            <TextField name="email" label="Email" type="email" defaultValue={profile.email} required />
            <TextField name="phoneLabel" label="Phone (as shown)" defaultValue={profile.phoneLabel} max={40} required />
            <TextField name="phoneHref" label="Phone link" hint="tel:+ and digits only, e.g. tel:+918980500565" defaultValue={profile.phoneHref} required />
            <TextField name="locationLabel" label="Location line" defaultValue={profile.locationLabel} max={80} required />
            <TextField name="locality" label="City" defaultValue={profile.locality} required />
            <TextField name="region" label="Region / state" defaultValue={profile.region} required />
            <TextField name="countryCode" label="Country code" hint="Two letters, e.g. IN" defaultValue={profile.countryCode} required />
            <TextField name="timeZone" label="Time zone" hint="IANA name, e.g. Asia/Kolkata" defaultValue={profile.timeZone} required />
          </div>

          <fieldset className={cn(tokens.overrides["notice"], "flex flex-col gap-3")}>
            <legend className={cn(tokens.overrides["label"], "mb-2")}>Availability</legend>
            <CheckboxField
              name="availability.available"
              label="Available for new projects (green dot in the hero, footer and share image)"
              defaultChecked={profile.availability.available}
            />
            <TextField name="availability.label" label="Status text" defaultValue={profile.availability.label} max={60} required />
            <p className="flex gap-2">
              <Icon icon={AlertIcon} />
              <span>
                The same message is also written by hand in the hero terminal&apos;s status line, the FAQ answer
                &ldquo;Are you free, and how do we start?&rdquo;, the About closing line and the SEO descriptions.
                Update those too when this changes.
              </span>
            </p>
            {warnings.length ? (
              <div role="status" className={tokens.overrides["error-summary"]}>
                <p>
                  <strong>Still says you are available:</strong> {warnings.join(" · ")}
                </p>
              </div>
            ) : null}
          </fieldset>

          <SocialLinksEditor name="social" defaultLinks={profile.social} />
          <div>
            <SubmitButton>Save profile</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Panel title="Hero" id="hero" description="The first screen: headline, buttons, portrait and the terminal card.">
        <ActionForm action={updateHero} idPrefix="hero">
          <TextField name="eyebrow" label="Pill above the headline" defaultValue={hero.eyebrow} max={80} required />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="headlineLead" label="Headline, first line" hint="The waving hand is added after it." defaultValue={hero.headlineLead} max={60} required />
            <TextField name="headlineClaim" label="Headline, second line" defaultValue={hero.headlineClaim} max={80} required />
          </div>
          <TextAreaField name="subhead" label="Intro paragraph" defaultValue={hero.subhead} rows={3} max={400} required />
          <LinkFields name="primary" legend="Primary button" value={hero.primary} />
          <LinkFields name="secondary" legend="Secondary button" value={hero.secondary} />
          <TextField name="location" label="Location line" defaultValue={hero.location} max={80} required />
          <MediaPicker name="portraitMediaId" label="Portrait" media={media} defaultId={settings.heroPortraitMediaId} raster required hint="A square photo; shown at 36px beside the pill." />
          <TextField
            name="portraitAlt"
            label="Portrait alt text"
            hint="Leave empty: the photo sits beside your name, so describing it makes screen readers say the name twice."
            defaultValue={hero.portraitAlt}
            max={200}
          />
          <TextField name="terminal.title" label="Terminal title" defaultValue={hero.terminal.title} max={32} required />
          <TerminalLinesEditor name="terminal.lines" defaultLines={hero.terminal.lines} />
          <div>
            <SubmitButton>Save hero</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Panel title="About" id="about">
        <ActionForm action={updateAbout} idPrefix="about">
          <MediaPicker name="photoMediaId" label="Photo" media={media} defaultId={settings.aboutPhotoMediaId} raster required hint="Portrait orientation (4:5) works best." />
          <TextAreaField name="photoAlt" label="Photo alt text" hint="Describe the photo for people who cannot see it." defaultValue={about.photoAlt} rows={2} max={300} required />
          <StringListEditor
            name="paragraphs"
            label="Paragraphs"
            itemLabel="Paragraph"
            hint="Add a link with [text](https://…) — for example [GitHub](https://github.com/you)."
            defaultItems={about.paragraphs.map(formatRichText)}
            multiline
            addLabel="Add paragraph"
            min={1}
            required
          />
          <TextField name="quickBitsLead" label="List lead-in" defaultValue={about.quickBitsLead} max={80} required />
          <StringListEditor name="quickBits" label="Quick bits" itemLabel="Quick bit" defaultItems={about.quickBits} addLabel="Add quick bit" />
          <TextAreaField name="closing" label="Closing line" defaultValue={about.closing} rows={2} max={300} required />
          <div>
            <SubmitButton>Save About</SubmitButton>
          </div>
        </ActionForm>
      </Panel>
      <SectionHeaderPanel section="about" header={settings.sectionHeaders.about} publicLabel="About" />

      <Panel title="Contact band" id="contact" description="The grey card near the bottom of the page. Email and phone come from the profile above.">
        <ActionForm action={updateCta} idPrefix="cta">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <TextField name="eyebrow" label="Pill" defaultValue={cta.eyebrow} max={40} required />
            <TextField name="heading" label="Heading" defaultValue={cta.heading} max={120} required className="md:col-span-2" />
          </div>
          <TextAreaField name="subhead" label="Intro" defaultValue={cta.subhead} rows={2} max={300} required />
          <LinkFields name="primary" legend="Primary button" value={cta.primary} />
          <LinkFields name="secondary" legend="Secondary button (downloads)" value={cta.secondary} />
          <TextField name="contactsLead" label="Line above the contact rows" defaultValue={cta.contactsLead} max={120} required />
          {(["email", "phone"] as const).map((kind) => (
            <fieldset key={kind} className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <legend className={cn(tokens.overrides["label"], "mb-3")}>{kind === "email" ? "Email row" : "Phone row"}</legend>
              <TextField name={`contacts.${kind}.label`} label="Label" defaultValue={cta.contacts[kind].label} max={40} required />
              <TextField name={`contacts.${kind}.copyLabel`} label="Copy button (screen readers)" defaultValue={cta.contacts[kind].copyLabel} max={60} required />
              <TextField name={`contacts.${kind}.copiedLabel`} label="Copied message" defaultValue={cta.contacts[kind].copiedLabel} max={40} required />
            </fieldset>
          ))}
          <div>
            <SubmitButton>Save contact band</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Text variant="body-sm">
        The navigation, footer section links, Services cards, 404 page and CV file are part of the site&apos;s code,
        not the CMS — they hold the structure the page is checked against at build time.
      </Text>
    </>
  );
}
