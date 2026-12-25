"use client";

import { ArrowDownIcon, ArrowUpIcon } from "@primer/octicons-react";
import { useState, useTransition } from "react";

import { useToast } from "@/components/admin/toaster";
import { moveItem } from "@/app/admin/_actions/sortable";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { IDLE } from "@/lib/cms/action-state";
import type { SortableEntity } from "@/lib/cms/sortable";

/**
 * Up/down buttons instead of drag and drop: they work from the keyboard and
 * with a screen reader, and need no library. The new position is announced
 * through a live region; the list re-renders from the server.
 */
export function ReorderButtons({
  entity,
  id,
  label,
  isFirst,
  isLast,
}: {
  entity: SortableEntity;
  id: string;
  label: string;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [announcement, setAnnouncement] = useState("");
  const toast = useToast();

  function move(direction: "up" | "down") {
    const formData = new FormData();
    formData.set("entity", entity);
    formData.set("id", id);
    formData.set("direction", direction);
    startTransition(async () => {
      const result = await moveItem(IDLE, formData);
      if (result.status === "success") setAnnouncement(`${label}: ${result.message}`);
      else if (result.status === "error") toast("error", result.message);
    });
  }

  return (
    <span className="inline-flex items-center gap-1">
      <Button variant="icon" aria-label={`Move ${label} up`} disabled={isFirst || pending} onClick={() => move("up")}>
        <Icon icon={ArrowUpIcon} />
      </Button>
      <Button variant="icon" aria-label={`Move ${label} down`} disabled={isLast || pending} onClick={() => move("down")}>
        <Icon icon={ArrowDownIcon} />
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </span>
  );
}
