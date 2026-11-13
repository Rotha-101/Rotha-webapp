import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ActionForm } from "@/components/admin/action-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { TextField } from "@/components/admin/fields";
import { FileField } from "@/components/admin/file-field";
import { Flash } from "@/components/admin/flash";
import { MediaThumb } from "@/components/admin/media-thumb";
import { EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { Badge } from "@/components/primitives/badge";
import * as tokens from "@/design/tokens";
import { requireUser } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { listMedia, unusedMediaIds } from "@/lib/cms/admin-queries";
import { formatBytes } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

import { deleteUnusedMedia, uploadMedia } from "../../_actions/media";

export const metadata: Metadata = { title: "Media library" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const user = await requireUser("/admin/media");
  const onlyUnused = (await searchParams).filter === "unused";
  const [all, unused] = await Promise.all([listMedia(), unusedMediaIds()]);
  const items = onlyUnused ? all.filter((m) => unused.has(m.id)) : all;
  const canDelete = can(user.role, "media:delete");

  const tab = (active: boolean) =>
    cn(
      tokens.overrides["admin-nav-link"],
      tokens.overrides["admin-nav-link-hover"],
      tokens.overrides["focus-ring"],
      active && tokens.overrides["admin-nav-link-active"],
    );

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Media library"
        description="Every image the site can show. Replacing an image updates it everywhere it is used; an image that is in use cannot be deleted."
        actions={
          canDelete && unused.size > 0 ? (
            <ConfirmAction
              action={deleteUnusedMedia}
              fields={{}}
              triggerLabel={`Delete ${unused.size} unused`}
              triggerVariant="secondary"
              title={`Delete ${unused.size} unused image${unused.size === 1 ? "" : "s"}?`}
              body="Only images that nothing on the site uses are deleted. This cannot be undone."
              confirmLabel="Delete unused images"
              pendingLabel="Deleting…"
            />
          ) : null
        }
      />

      <Panel title="Upload an image" id="upload" description="PNG, JPEG or WebP for photos and screenshots; SVG for logos. Up to 4 MB.">
        <ActionForm action={uploadMedia} resetOnSuccess className="gap-4">
          <FileField required />
          <TextField
            name="alt"
            label="Default alt text"
            hint="Suggested wording when this image is picked. Each place that uses it can still set its own."
            max={300}
          />
          <div>
            <SubmitButton pendingLabel="Uploading…">Upload</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <section aria-labelledby="library-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="library-heading" className="sr-only">
            Images
          </h2>
          <nav aria-label="Filter images" className="flex gap-1">
            <NextLink href="/admin/media" className={tab(!onlyUnused)} aria-current={!onlyUnused ? "page" : undefined}>
              All ({all.length})
            </NextLink>
            <NextLink
              href="/admin/media?filter=unused"
              className={tab(onlyUnused)}
              aria-current={onlyUnused ? "page" : undefined}
            >
              Unused ({unused.size})
            </NextLink>
          </nav>
        </div>

        {items.length ? (
          <ul role="list" className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8">
            {items.map((m) => (
              <li key={m.id}>
                <NextLink
                  href={`/admin/media/${m.id}`}
                  className={cn(
                    tokens.overrides["admin-panel"],
                    tokens.overrides["button-secondary-hover"],
                    tokens.overrides["focus-ring"],
                    "flex h-full flex-col gap-3 p-3",
                  )}
                >
                  <MediaThumb url={m.url} width={m.width} height={m.height} sizes="(min-width: 1024px) 220px, 45vw" />
                  <span className="flex flex-col gap-1">
                    <span className={cn(tokens.overrides["label"], "truncate")}>{m.originalFilename}</span>
                    <span className={tokens.overrides["card-meta"]}>
                      {m.width}×{m.height} · {formatBytes(m.bytes)}
                    </span>
                  </span>
                  {unused.has(m.id) ? <Badge className="self-start">Unused</Badge> : null}
                </NextLink>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState>{onlyUnused ? "Every image is in use." : "No images yet. Upload one above."}</EmptyState>
        )}
      </section>
    </>
  );
}
