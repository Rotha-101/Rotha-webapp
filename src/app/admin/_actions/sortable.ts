"use server";

import { z } from "zod";

import { ActionError, defineAction } from "@/lib/cms/define-action";
import { moveRow, SORTABLE, type SortableEntity } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";

/** One reorder action for every list; the entity picks the table. */
export const moveItem = defineAction({
  permission: "content:write",
  schema: z.object({
    entity: z.enum(Object.keys(SORTABLE) as [SortableEntity, ...SortableEntity[]]),
    id: z.uuid(),
    direction: z.enum(["up", "down"]),
  }),
  async run({ data }) {
    const result = await moveRow(getDb(), data.entity, data.id, data.direction);
    if (!result) throw new ActionError("That item no longer exists. Reload the page.");
    return `Moved to position ${result.position} of ${result.total}.`;
  },
});
