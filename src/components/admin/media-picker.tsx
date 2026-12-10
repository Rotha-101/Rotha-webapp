"use client";

import { ImageIcon, UploadIcon } from "@primer/octicons-react";
import Image from "next/image";
import { startTransition, useId, useRef, useState, useTransition } from "react";

import { useFieldId, useFieldError } from "@/components/admin/action-form";
import { IMAGE_ACCEPT, MAX_UPLOAD_BYTES } from "@/components/admin/file-field";
import { Spinner } from "@/components/admin/submit-button";
import { useToast } from "@/components/admin/toaster";
import { Button } from "@/components/primitives/button";
import { describedBy, Field } from "@/components/primitives/field";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { uploadMedia } from "@/app/admin/_actions/media";
import * as tokens from "@/design/tokens";
import type { MediaDto } from "@/lib/cms/admin-queries";
import { IDLE } from "@/lib/cms/action-state";
import { cn } from "@/lib/cn";

/**
 * Picks an image from the media library (or uploads one inline) and writes
 * its id into a hidden input named `name`. `raster` limits the choice to
 * photos — screenshots and portraits render with a blur placeholder, which
 * SVGs do not have. The server re-checks the same rule.
 */
export function MediaPicker({
  name,
  label,
  media,
  defaultId,
  raster = false,
  required = false,
  hint,
}: {
  name: string;
  label: string;
  media: readonly MediaDto[];
  defaultId?: string | null;
  raster?: boolean;
  required?: boolean;
  hint?: string;
}) {
  const [library, setLibrary] = useState(media);
  const [selected, setSelected] = useState<string | null>(defaultId ?? null);
  const [uploading, startUpload] = useTransition();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const error = useFieldError(name);
  const fieldId = useFieldId();
  const id = fieldId(name);
  const titleId = useId();

  const choices = raster ? library.filter((m) => m.mime !== "image/svg+xml") : library;
  const current = library.find((m) => m.id === selected) ?? null;

  function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setUploadError("Choose a file first.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("This file is over 4 MB. Choose a smaller image.");
      return;
    }
    const formData = new FormData();
    formData.set("file", file);
    startUpload(async () => {
      const result = await uploadMedia(IDLE, formData);
      if (result.status === "success" && result.data) {
        const item = result.data as MediaDto;
        if (raster && item.mime === "image/svg+xml") {
          setUploadError("Uploaded to the library, but this slot needs a PNG, JPEG or WebP.");
        } else {
          setUploadError(null);
          startTransition(() => {
            setLibrary((all) => [item, ...all]);
            setSelected(item.id);
          });
          toast("success", result.message);
          dialogRef.current?.close();
        }
        if (fileRef.current) fileRef.current.value = "";
      } else if (result.status === "error") {
        setUploadError(result.fieldErrors?.file ?? result.message);
      }
    });
  }

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required}>
      <input type="hidden" name={name} value={selected ?? ""} />
      <div className="flex flex-wrap items-center gap-4">
        <div className="w-28 shrink-0">
          {current ? (
            <Image
              src={current.url}
              width={current.width}
              height={current.height}
              alt=""
              sizes="112px"
              unoptimized
              className={cn(tokens.overrides["thumb"], "aspect-square w-full p-2")}
            />
          ) : (
            <div className={cn(tokens.overrides["thumb"], "flex aspect-square w-full items-center justify-center")}>
              <Icon icon={ImageIcon} size="md" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <p className={tokens.overrides["card-meta"]}>
            {current ? `${current.originalFilename} · ${current.width}×${current.height}` : "No image chosen"}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              id={id}
              // The field label (for=id) would otherwise replace the button text,
              // and a screen reader would hear the slot but not the action.
              aria-label={`${current ? "Change image" : "Choose image"}: ${label}`}
              aria-describedby={describedBy(id, hint, error) || undefined}
              onClick={() => dialogRef.current?.showModal()}
            >
              {current ? "Change image" : "Choose image"}
            </Button>
            {current && !required ? (
              <Button variant="text-link" className="px-2 py-3" onClick={() => setSelected(null)}>
                Remove
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className={cn(tokens.overrides["dialog"], tokens.overrides["dialog-wide"], tokens.overrides["sheet-backdrop"])}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <Text as="h2" id={titleId} variant="title-lg">
              {label}
            </Text>
            <Button variant="secondary" onClick={() => dialogRef.current?.close()}>
              Close
            </Button>
          </div>

          <div className={cn(tokens.overrides["dropzone"], "flex flex-col gap-3")}>
            <label htmlFor={`${id}-upload`} className={tokens.overrides["label"]}>
              Upload a new image
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileRef}
                id={`${id}-upload`}
                type="file"
                accept={raster ? "image/png,image/jpeg,image/webp" : IMAGE_ACCEPT}
                aria-describedby={uploadError ? `${id}-upload-error` : undefined}
                className={cn(tokens.overrides["focus-ring"], "min-h-11 flex-1")}
              />
              <Button variant="primary" onClick={upload} disabled={uploading}>
                {uploading ? <Spinner /> : <Icon icon={UploadIcon} />}
                {uploading ? "Uploading…" : "Upload and use"}
              </Button>
            </div>
            {uploadError ? (
              <p id={`${id}-upload-error`} role="alert" className={tokens.overrides["field-error"]}>
                {uploadError}
              </p>
            ) : null}
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className={cn(tokens.overrides["label"], "mb-3")}>
              Or choose from the library{raster ? " (photos only)" : ""}
            </legend>
            <ul role="list" className="grid max-h-96 grid-cols-3 gap-3 overflow-y-auto p-1 sm:grid-cols-4 md:grid-cols-5">
              {choices.map((item) => (
                <li key={item.id}>
                  <label className="flex cursor-pointer flex-col gap-1">
                    <input
                      type="radio"
                      name={`${id}-choice`}
                      value={item.id}
                      checked={selected === item.id}
                      onChange={() => {
                        setSelected(item.id);
                        dialogRef.current?.close();
                      }}
                      className="peer sr-only"
                    />
                    <Image
                      src={item.url}
                      width={item.width}
                      height={item.height}
                      alt=""
                      sizes="120px"
                      unoptimized
                      className={cn(
                        tokens.overrides["thumb"],
                        tokens.overrides["thumb-focus"],
                        "aspect-square w-full p-2",
                        selected === item.id && tokens.overrides["thumb-selected"],
                      )}
                    />
                    <span className={cn(tokens.overrides["caption-muted"], "truncate")}>{item.originalFilename}</span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
        </div>
      </dialog>
    </Field>
  );
}
