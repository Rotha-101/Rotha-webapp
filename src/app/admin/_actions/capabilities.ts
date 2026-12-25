"use server";

import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineAction } from "@/lib/cms/define-action";
import { capabilitySchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { capabilities } from "@/lib/db/schema";

export const createCapability = defineAction({
  permission: "content:write",
  schema: capabilitySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(capabilities)
      .values({
        slug: data.slug,
        title: data.title,
        titleKm: data.titleKm || null,
        body: data.body,
        bodyKm: data.bodyKm || null,
        icon: data.icon,
        href: data.href,
        isVisible: data.isVisible,
        sortOrder: data.sortOrder,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "services",
      recordId: row.id,
      changeSummary: `Created service: ${row.title}`,
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/services/${row.id}?status=created` };
  },
});

export const updateCapability = defineAction({
  permission: "content:write",
  schema: withVersion(capabilitySchema),
  async run({ user, data }) {
    const db = getDb();
    await updateVersioned(() =>
      db
        .update(capabilities)
        .set({
          slug: data.slug,
          title: data.title,
          titleKm: data.titleKm || null,
          body: data.body,
          bodyKm: data.bodyKm || null,
          icon: data.icon,
          href: data.href,
          isVisible: data.isVisible,
          sortOrder: data.sortOrder,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(
          byIdAndVersion(
            capabilities.id,
            capabilities.updatedAt,
            data.id,
            data.updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "services",
      recordId: data.id,
      changeSummary: `Updated service: ${data.title}`,
      status: "SUCCESS",
    });

    return "Service saved.";
  },
});

export const deleteCapability = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(capabilities)
      .where(eq(capabilities.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "services",
      recordId: data.id,
      changeSummary: `Deleted service: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/services?status=deleted" };
  },
});
