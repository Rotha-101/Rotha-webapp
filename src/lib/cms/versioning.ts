import { z } from "zod";

/** Hidden fields every edit form posts: which row, and the updated_at it was
 *  opened with (the optimistic-concurrency token). Pure. */
export const versionSchema = z.object({
  id: z.uuid({ error: "Missing item id. Reload the page." }),
  updatedAt: z.string().min(1, { error: "Missing version. Reload the page." }),
});

export const idOnlySchema = z.object({ id: z.uuid({ error: "Missing item id. Reload the page." }) });

/** Combines a content schema with the version fields. z.intersection keeps
 *  the content schema's refinements (which .extend would reject). */
export const withVersion = <T extends z.ZodType>(schema: T) => z.intersection(schema, versionSchema);
