import type { Metadata } from "next";

import { TestimonialForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createTestimonial } from "../../../_actions/content";

export const metadata: Metadata = { title: "New testimonial" };

export default async function NewTestimonialPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/testimonials/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader title="New testimonial" back={{ href: "/admin/testimonials", label: "Testimonials" }} />
      <TestimonialForm action={createTestimonial} media={await listMedia()} />
    </>
  );
}
