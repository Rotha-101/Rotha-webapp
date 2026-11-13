import "server-only";

import { eq } from "drizzle-orm";
import type { z } from "zod";

import { NotFoundError } from "@/lib/api/errors";
import type { faqSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import { faqItems, type FaqItemRow } from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type FaqInput = z.infer<typeof faqSchema>;

export class FaqService {
  async listFaqs(): Promise<FaqItemRow[]> {
    return getDb()
      .select()
      .from(faqItems)
      .orderBy(faqItems.sortOrder, faqItems.createdAt);
  }

  async getFaq(id: string): Promise<FaqItemRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`FAQ item with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .select()
      .from(faqItems)
      .where(eq(faqItems.id, id));
    if (!row) {
      throw new NotFoundError(`FAQ item with id '${id}' not found.`);
    }
    return row;
  }

  async createFaq(data: FaqInput, userId: string): Promise<FaqItemRow> {
    const db = getDb();
    const [row] = await db
      .insert(faqItems)
      .values({
        ...data,
        sortOrder: await nextSortOrder(db, "faq"),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateFaq(
    id: string,
    data: FaqInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<FaqItemRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`FAQ item with id '${id}' not found.`);
    }

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(faqItems)
        .set({
          ...data,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(faqItems.id, faqItems.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteFaq(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) {
      throw new NotFoundError(`FAQ item with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .delete(faqItems)
      .where(eq(faqItems.id, id))
      .returning({ id: faqItems.id });

    if (!row) {
      throw new NotFoundError(`FAQ item with id '${id}' not found.`);
    }
    return row;
  }
}

export const faqService = new FaqService();