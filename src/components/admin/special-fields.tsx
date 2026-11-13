"use client";

import { useState } from "react";

import { useFieldId, useFieldError } from "@/components/admin/action-form";
import { SelectField, TextField } from "@/components/admin/fields";
import { MediaPicker } from "@/components/admin/media-picker";
import { describedBy, Field } from "@/components/primitives/field";
import { Checkbox, Input } from "@/components/primitives/input";
import * as tokens from "@/design/tokens";
import type { MediaDto } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

/** End month, or "present" while the role is current. Durations on the site
 *  are computed from these two months — never typed in. */
export function EndMonthField({ defaultValue }: { defaultValue?: string }) {
  const [current, setCurrent] = useState(!defaultValue || defaultValue === "present");
  const error = useFieldError("endMonth");
  const fieldId = useFieldId();
  const id = fieldId("endMonth");
  return (
    <Field id={id} label="End month" error={error} hint="Leave ticked while you still work here.">
      {current ? <input type="hidden" name="endMonth" value="present" /> : null}
      <Input
        id={id}
        name={current ? undefined : "endMonth"}
        type="month"
        disabled={current}
        defaultValue={defaultValue && defaultValue !== "present" ? defaultValue : undefined}
        invalid={Boolean(error)}
        describedBy={describedBy(id, "hint", error)}
      />
      <span className="flex min-h-11 items-center gap-3">
        <Checkbox id={`${id}-present`} checked={current} onChange={(e) => setCurrent(e.currentTarget.checked)} />
        <label htmlFor={`${id}-present`} className={tokens.overrides["label"]}>
          Current role (shows “Present”)
        </label>
      </span>
    </Field>
  );
}

const TONES = [
  { value: "violet", label: "Violet" },
  { value: "orange", label: "Orange" },
  { value: "pink", label: "Pink" },
  { value: "emerald", label: "Emerald" },
];

/** A testimonial avatar: a real photo, or initials on a coloured circle —
 *  never a grey placeholder silhouette next to a real quote. */
export function AvatarFields({
  media,
  defaultKind,
  defaultMediaId,
  defaultInitials,
  defaultTone,
}: {
  media: readonly MediaDto[];
  defaultKind: "photo" | "initials";
  defaultMediaId?: string | null;
  defaultInitials?: string | null;
  defaultTone?: string | null;
}) {
  const [kind, setKind] = useState(defaultKind);
  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className={cn(tokens.overrides["label"], "mb-2")}>Avatar</legend>
        <div className="flex flex-wrap gap-6">
          {(["photo", "initials"] as const).map((value) => (
            <span key={value} className="flex min-h-11 items-center gap-3">
              <input
                type="radio"
                id={`avatar-${value}`}
                name="avatarKind"
                value={value}
                checked={kind === value}
                onChange={() => setKind(value)}
                className={cn(tokens.overrides["checkbox"], tokens.overrides["focus-ring"])}
              />
              <label htmlFor={`avatar-${value}`} className={tokens.overrides["label"]}>
                {value === "photo" ? "Photo" : "Initials"}
              </label>
            </span>
          ))}
        </div>
      </fieldset>
      {kind === "photo" ? (
        <MediaPicker
          name="avatarMediaId"
          label="Photo"
          media={media}
          defaultId={defaultMediaId}
          raster
          required
          hint="A square photo of the person. Shown at 36px; their name sits right beside it."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField name="initials" label="Initials" defaultValue={defaultInitials ?? ""} hint="1–3 capital letters" required />
          <SelectField name="tone" label="Colour" defaultValue={defaultTone ?? "violet"} options={TONES} required />
        </div>
      )}
    </div>
  );
}
