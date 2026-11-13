import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeletePanel } from "@/components/admin/delete-panel";
import { Flash } from "@/components/admin/flash";
import { TestimonialForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { TestimonialCard } from "@/components/data-display/testimonial-card";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getTestimonial, listMedia } from "@/lib/cms/admin-queries";
import { toImageAsset } from "@/lib/cms/mappers";

import { deleteTestimonial, updateTestimonial } from "../../../_actions/content";

export const metadata: Metadata = { title: "Edit testimonial" };

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/testimonials/${id}`);
  if (!allowed) return <AccessDenied />;
  const [item, media] = await Promise.all([getTestimonial(id), listMedia()]);
  if (!item) notFound();
  const photo = item.avatarMediaId ? media.find((m) => m.id === item.avatarMediaId) : undefined;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader title={item.name} back={{ href: "/admin/testimonials", label: "Testimonials" }} />
      <TestimonialForm action={updateTestimonial} testimonial={item} media={media} />
      <Panel title="Preview" id="preview" description="The saved version, as the public card renders it.">
        <div className="max-w-sm">
          <TestimonialCard
            testimonial={{
              id: item.id,
              name: item.name,
              title: item.title,
              quote: item.quote,
              avatar: photo
                ? { src: toImageAsset(photo), alt: "" }
                : { initials: item.initials ?? "?", tone: item.tone ?? "violet" },
            }}
          />
        </div>
      </Panel>
      {can(user.role, "content:delete") ? (
        <DeletePanel
          action={deleteTestimonial}
          id={item.id}
          noun="testimonial"
          name={`${item.name}'s testimonial`}
          body="The quote disappears from the site immediately."
        />
      ) : null}
    </>
  );
}
