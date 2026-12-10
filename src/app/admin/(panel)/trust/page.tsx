import { PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ActionForm } from "@/components/admin/action-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { TextField } from "@/components/admin/fields";
import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { MediaThumb } from "@/components/admin/media-thumb";
import { AccessDenied, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { SubmitButton } from "@/components/admin/submit-button";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings, listMedia, listTrustMarks } from "@/lib/cms/admin-queries";

import { deleteTrustMark } from "../../_actions/content";
import { updateTrustBar } from "../../_actions/settings";

export const metadata: Metadata = { title: "Client logos" };

export default async function TrustPage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/trust");
  if (!allowed) return <AccessDenied />;
  const [marks, media, settings] = await Promise.all([listTrustMarks(), listMedia(), getSettings()]);
  const mediaById = new Map(media.map((m) => [m.id, m]));
  const canDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Client logos"
        description="The logo strip under the hero, left to right."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/trust/new">
              <Icon icon={PlusIcon} />
              New client logo
            </NextLink>
          </Button>
        }
      />
      {marks.length ? (
        <ListPanel label="Client logos">
          {marks.map((m, index) => {
            const logo = m.logoMediaId ? mediaById.get(m.logoMediaId) : undefined;
            return (
              <ListRow
                key={m.id}
                href={`/admin/trust/${m.id}`}
                title={m.name}
                meta={[m.href ?? "No link", `size ${m.size}`].join(" · ")}
                thumb={logo ? <MediaThumb url={logo.url} width={logo.width} height={logo.height} sizes="80px" /> : null}
                actions={
                  <>
                    <ReorderButtons entity="trust" id={m.id} label={m.name} isFirst={index === 0} isLast={index === marks.length - 1} />
                    {canDelete ? (
                      <ConfirmAction
                        action={deleteTrustMark}
                        fields={{ id: m.id }}
                        triggerLabel="Delete"
                        triggerAriaLabel={`Delete ${m.name}`}
                        triggerVariant="secondary"
                        title={`Delete ${m.name}?`}
                        body="The logo disappears from the strip immediately. The image stays in the media library."
                        confirmLabel="Delete client logo"
                        pendingLabel="Deleting…"
                      />
                    ) : null}
                  </>
                }
              />
            );
          })}
        </ListPanel>
      ) : (
        <EmptyState>No client logos yet.</EmptyState>
      )}
      <Panel title="Strip caption" id="trust-intro" description="The small caps line above the logos.">
        <ActionForm action={updateTrustBar} className="gap-4">
          <TextField name="intro" label="Caption" defaultValue={settings.trustBar.intro} max={120} required />
          <div>
            <SubmitButton>Save caption</SubmitButton>
          </div>
        </ActionForm>
      </Panel>
    </>
  );
}
