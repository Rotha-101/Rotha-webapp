"use client";

import { useEffect, useState } from "react";

import { useFieldId, useFieldError } from "@/components/admin/action-form";
import { describedBy, Field } from "@/components/primitives/field";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const IMAGE_ACCEPT = "image/png,image/jpeg,image/webp,image/svg+xml";

/**
 * File input with an instant preview. The size precheck only saves a wasted
 * upload — the server re-validates everything (real format from the file's
 * bytes, dimensions, SVG safety) and its message replaces this one.
 */
export function FileField({
  name = "file",
  label = "Image file",
  hint = "PNG, JPEG, WebP or SVG. Up to 4 MB.",
  required,
}: {
  name?: string;
  label?: string;
  hint?: string;
  required?: boolean;
}) {
  const serverError = useFieldError(name);
  const [preview, setPreview] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const fieldId = useFieldId();
  const id = fieldId(name);
  const error = localError ?? serverError;

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      <div className={cn(tokens.overrides["dropzone"], "flex flex-col gap-4 sm:flex-row sm:items-center")}>
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- a local blob: preview, not a served asset
          <img src={preview} alt="" className={cn(tokens.overrides["thumb"], "size-24 p-1")} />
        ) : null}
        <input
          id={id}
          name={name}
          type="file"
          accept={IMAGE_ACCEPT}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error ?? undefined) || undefined}
          className={cn(tokens.overrides["focus-ring"], "min-h-11 w-full")}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            if (file && file.size > MAX_UPLOAD_BYTES) {
              // Drop it before submit: a body over the 4.5 MB action limit is
              // rejected by the server before validation can explain why.
              e.currentTarget.value = "";
              setLocalError("This file is over 4 MB. Choose a smaller image.");
              setPreview(null);
              return;
            }
            setLocalError(null);
            setPreview(file ? URL.createObjectURL(file) : null);
          }}
        />
      </div>
    </Field>
  );
}
