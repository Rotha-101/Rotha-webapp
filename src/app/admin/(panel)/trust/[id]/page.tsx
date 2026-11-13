import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeletePanel } from "@/components/admin/delete-panel";
import { Flash } from "@/components/admin/flash";
import { TrustMarkForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getTrustMark, listMedia } from "@/lib/cms/admin-queries";
import { toImageAsset } from "@/lib/cms/mappers";

import { deleteTrustMark, updateTrustMark } from "../../../_actions/content";

export const metadata: Metadata = { title: "Edit client logo" };

export default async function EditTrustMarkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/trust/${id}`);
  if (!allowed) return <AccessDenied />;
  const [mark, media] = await Promise.all([getTrustMark(id), listMedia()]);
  if (!mark) notFound();
  const logo = mark.logoMediaId ? media.find((m) => m.id === mark.logoMediaId) : undefined;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader title={mark.name} back={{ href: "/admin/trust", label: "Client logos" }} />
      <TrustMarkForm action={updateTrustMark} mark={mark} media={media} />
      <Panel title="Preview" id="preview" description="The saved version at its real size in the strip.">
        <ul role="list" className="flex">
          <TrustMarkItem
            mark={{
              name: mark.name,
              ...(mark.href ? { href: mark.href as `https://${string}` } : {}),
              ...(logo ? { logo: toImageAsset(logo) } : {}),
              size: mark.size,
            }}
          />
        </ul>
      </Panel>
      {can(user.role, "content:delete") ? (
        <DeletePanel
          action={deleteTrustMark}
          id={mark.id}
          noun="client logo"
          name={mark.name}
          body="The logo disappears from the strip immediately. The image stays in the media library."
        />
      ) : null}
    </>
  );
}
