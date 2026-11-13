import "server-only";

import { eq } from "drizzle-orm";
import type { z } from "zod";

import { NotFoundError } from "@/lib/api/errors";
import { assertMedia } from "@/lib/cms/media-service";
import type { testimonialSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import { testimonials, type TestimonialRow } from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type TestimonialInput = z.infer<typeof testimonialSchema>;

function testimonialColumns(data: TestimonialInput) {
  const base = { name: data.name, title: data.title, quote: data.quote };
  return data.avatarKind === "photo"
    ? { ...base, avatarMediaId: data.avatarMediaId, initials: null, tone: null }
    : { ...base, avatarMediaId: null, initials: data.initials, tone: data.tone };
}

export class TestimonialsService {
  async listTestimonials(): Promise<TestimonialRow[]> {
    return getDb()
      .select()
      .from(testimonials)
      .orderBy(testimonials.sortOrder, testimonials.createdAt);
  }

  async getTestimonial(id: string): Promise<TestimonialRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Testimonial with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .select()
      .from(testimonials)
      .where(eq(testimonials.id, id));
    if (!row) {
      throw new NotFoundError(`Testimonial with id '${id}' not found.`);
    }
    return row;
  }

  async createTestimonial(data: TestimonialInput, userId: string): Promise<TestimonialRow> {
    if (data.avatarKind === "photo") {
      await assertMedia(data.avatarMediaId, "avatarMediaId", { raster: true });
    }
    const db = getDb();
    const [row] = await db
      .insert(testimonials)
      .values({
        ...testimonialColumns(data),
        sortOrder: await nextSortOrder(db, "testimonials"),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateTestimonial(
    id: string,
    data: TestimonialInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<TestimonialRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Testimonial with id '${id}' not found.`);
    }
    if (data.avatarKind === "photo") {
      await assertMedia(data.avatarMediaId, "avatarMediaId", { raster: true });
    }

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(testimonials)
        .set({
          ...testimonialColumns(data),
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(testimonials.id, testimonials.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteTestimonial(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Testimonial with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .delete(testimonials)
      .where(eq(testimonials.id, id))
      .returning({ id: testimonials.id });

    if (!row) {
      throw new NotFoundError(`Testimonial with id '${id}' not found.`);
    }
    return row;
  }
}

export const testimonialsService = new TestimonialsService();