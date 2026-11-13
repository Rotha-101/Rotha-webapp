import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { ActionForm } from "@/components/admin/action-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { TextField } from "@/components/admin/fields";
import { FileField } from "@/components/admin/file-field";
import { PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { requireUser } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getMedia, getMediaUsages, isUuid } from "@/lib/cms/admin-queries";
import { formatBytes, formatDateTime } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

import { deleteMedia, replaceMedia, updateMediaAlt } from "../../../_actions/media";

export const metadata: Metadata = { title: "Image" };

export default async function MediaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/admin/media/${id}`);
  const item = isUuid(id) ? await getMedia(id) : null;
  if (!item) notFound();
  const usages = await getMediaUsages(item.id);

  return (
    <>
      <PageHeader title={item.originalFilename} back={{ href: "/admin/media", label: "Media library" }} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Panel className="lg:col-span-3">
          <Image
            src={item.url}
            width={item.width}
            height={item.height}
            alt={item.alt}
            sizes="(min-width: 1024px) 600px, 100vw"
            unoptimized
            className={cn(tokens.overrides["thumb"], "max-h-96 w-full p-4")}
          />
        </Panel>
        <Panel title="Details" id="details" className="lg:col-span-2">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            {[
              ["Type", item.mime.replace("image/", "").replace("+xml", "").toUpperCase()],
              ["Dimensions", `${item.width} × ${item.height}`],
              ["Size", formatBytes(item.bytes)],
              ["Uploaded", formatDateTime(item.createdAt)],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <dt className={tokens.overrides["card-meta"]}>{k}</dt>
                <dd className={tokens.overrides["label"]}>{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

      <Panel title="Where it is used" id="usages">
        {usages.length ? (
          <ul role="list" className="flex list-disc flex-col gap-2 ps-5">
            {usages.map((u) => (
              <li key={u.href + u.label}>
                <NextLink href={u.href} className={cn(tokens.overrides["contact-link"], tokens.overrides["focus-ring-inline"])}>
                  {u.label}
                </NextLink>
              </li>
            ))}
          </ul>
        ) : (
          <Text variant="body-sm">Not used anywhere on the site.</Text>
        )}
      </Panel>

      <Panel title="Default alt text" id="alt" description="Pre-filled when this image is picked for a new slot.">
        <ActionForm action={updateMediaAlt} className="gap-4">
          <input type="hidden" name="id" value={item.id} />
          <TextField name="alt" label="Alt text" defaultValue={item.alt} max={300} />
          <div>
            <SubmitButton>Save alt text</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Panel
        title="Replace image"
        id="replace"
        description={
          usages.length
            ? `The new file takes this image's place in all ${usages.length} usage${usages.length === 1 ? "" : "s"} at once.`
            : "Upload a new file for this library entry."
        }
      >
        <ActionForm action={replaceMedia} resetOnSuccess className="gap-4">
          <input type="hidden" name="id" value={item.id} />
          <FileField label="New image file" required />
          <div>
            <SubmitButton pendingLabel="Replacing…">Replace image</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      {can(user.role, "media:delete") ? (
        <Panel title="Delete image" id="delete" description="Images that are in use cannot be deleted — replace them where they are used first.">
          <div>
            <ConfirmAction
              action={deleteMedia}
              fields={{ id: item.id }}
              triggerLabel="Delete image"
              title={`Delete ${item.originalFilename}?`}
              body="The file is removed from storage. This cannot be undone."
              confirmLabel="Delete image"
              pendingLabel="Deleting…"
            />
          </div>
        </Panel>
      ) : null}
    </>
  );
}
