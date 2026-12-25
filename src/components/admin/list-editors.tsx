"use client";

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, TrashIcon } from "@primer/octicons-react";
import { useRef, useState } from "react";

import { useFieldId, useFieldError, useFormState } from "@/components/admin/action-form";
import { Button } from "@/components/primitives/button";
import { Field } from "@/components/primitives/field";
import { Checkbox, Input, Select, Textarea } from "@/components/primitives/input";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Editors for list-shaped fields (stack, bullets, keywords, paragraphs,
// terminal lines). Rows are React state; each renders a named input in list
// order, so the form posts the list exactly as shown.

type Row<T> = { key: number; value: T };

function useRows<T>(initial: readonly T[]) {
  const next = useRef(initial.length);
  const [rows, setRows] = useState<Row<T>[]>(initial.map((value, key) => ({ key, value })));
  return {
    rows,
    add: (value: T) => setRows((r) => [...r, { key: next.current++, value }]),
    remove: (key: number) => setRows((r) => r.filter((row) => row.key !== key)),
    update: (key: number, value: T) => setRows((r) => r.map((row) => (row.key === key ? { ...row, value } : row))),
    move: (index: number, by: -1 | 1) =>
      setRows((r) => {
        const copy = [...r];
        const [row] = copy.splice(index, 1);
        copy.splice(index + by, 0, row);
        return copy;
      }),
  };
}

function RowControls({
  index,
  count,
  label,
  onMove,
  onRemove,
  canRemove,
}: {
  index: number;
  count: number;
  label: string;
  onMove: (by: -1 | 1) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      <Button variant="icon" aria-label={`Move ${label} up`} disabled={index === 0} onClick={() => onMove(-1)}>
        <Icon icon={ArrowUpIcon} />
      </Button>
      <Button variant="icon" aria-label={`Move ${label} down`} disabled={index === count - 1} onClick={() => onMove(1)}>
        <Icon icon={ArrowDownIcon} />
      </Button>
      <Button variant="icon" aria-label={`Remove ${label}`} disabled={!canRemove} onClick={onRemove}>
        <Icon icon={TrashIcon} />
      </Button>
    </span>
  );
}

/** A list of short strings (or paragraphs, with `multiline`). Posts name[]. */
export function StringListEditor({
  name,
  label,
  itemLabel,
  defaultItems,
  hint,
  multiline = false,
  addLabel = "Add",
  min = 0,
  required,
}: {
  name: string;
  label: string;
  itemLabel: string;
  defaultItems: readonly string[];
  hint?: string;
  multiline?: boolean;
  addLabel?: string;
  min?: number;
  required?: boolean;
}) {
  const { rows, add, remove, update, move } = useRows(defaultItems);
  const listError = useFieldError(name);
  const { state } = useFormState();
  const fieldId = useFieldId();
  const id = fieldId(name);

  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={hint ? `${id}-hint` : undefined}>
      <legend className={cn(tokens.overrides["label"], "mb-1")}>
        {label}
        {required ? <span className={tokens.overrides["field-hint"]}> (required)</span> : null}
      </legend>
      {hint ? (
        <p id={`${id}-hint`} className={tokens.overrides["field-hint"]}>
          {hint}
        </p>
      ) : null}
      <ol role="list" className="flex flex-col gap-2" id={id} tabIndex={-1}>
        {rows.map((row, index) => {
          const rowName = `${name}.${index}`;
          const error = state.status === "error" ? state.fieldErrors?.[rowName] : undefined;
          const rowId = fieldId(rowName);
          const rowLabel = `${itemLabel} ${index + 1}`;
          const control = multiline ? (
            <Textarea
              id={rowId}
              name={`${name}[]`}
              rows={4}
              value={row.value}
              aria-label={rowLabel}
              invalid={Boolean(error)}
              describedBy={error ? `${rowId}-error` : undefined}
              onChange={(e) => update(row.key, e.currentTarget.value)}
            />
          ) : (
            <Input
              id={rowId}
              name={`${name}[]`}
              value={row.value}
              aria-label={rowLabel}
              invalid={Boolean(error)}
              describedBy={error ? `${rowId}-error` : undefined}
              onChange={(e) => update(row.key, e.currentTarget.value)}
            />
          );
          return (
            <li key={row.key} className="flex flex-col gap-1">
              <div className={cn("flex gap-2", multiline ? "items-start" : "items-center")}>
                <div className="min-w-0 flex-1">{control}</div>
                <RowControls
                  index={index}
                  count={rows.length}
                  label={rowLabel}
                  onMove={(by) => move(index, by)}
                  onRemove={() => remove(row.key)}
                  canRemove={rows.length > min}
                />
              </div>
              {error ? (
                <p id={`${rowId}-error`} className={tokens.overrides["field-error"]}>
                  {error}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      {listError ? <p className={tokens.overrides["field-error"]}>{listError}</p> : null}
      <div>
        <Button variant="secondary" onClick={() => add("")}>
          <Icon icon={PlusIcon} />
          {addLabel}
        </Button>
      </div>
    </fieldset>
  );
}

type Line = { kind: string; text: string; cursor?: boolean };
const KINDS = [
  { value: "prompt", label: "› Prompt" },
  { value: "result", label: "✓ Result" },
  { value: "branch", label: "├ Branch" },
  { value: "status", label: "● Status" },
];
const TERMINAL_MAX = 32;

/** The hero terminal: kind, text with a live n/32 counter, cursor flag. */
export function TerminalLinesEditor({ name, defaultLines }: { name: string; defaultLines: readonly Line[] }) {
  const { rows, add, remove, update, move } = useRows<Line>(defaultLines);
  const { state } = useFormState();
  const listError = useFieldError(name);
  const fieldId = useFieldId();
  const err = (path: string) => (state.status === "error" ? state.fieldErrors?.[path] : undefined);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={cn(tokens.overrides["label"], "mb-1")}>Terminal lines</legend>
      <p className={tokens.overrides["field-hint"]}>
        At most {TERMINAL_MAX} characters per line and no emoji — the typewriter effect never wraps, so a longer
        line is cut off on phones. Tick &ldquo;cursor&rdquo; on the one line that ends with the blinking cursor.
      </p>
      <ol role="list" className="flex flex-col gap-3">
        {rows.map((row, index) => {
          const base = `${name}.${index}`;
          const textError = err(`${base}.text`);
          const length = [...row.value.text].length;
          const label = `Line ${index + 1}`;
          return (
            <li key={row.key} className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-2 p-4")}>
              <div className="flex flex-wrap items-end gap-2">
                <div className="w-40">
                  <Select
                    aria-label={`${label} kind`}
                    name={`${base}.kind`}
                    value={row.value.kind}
                    onChange={(e) => update(row.key, { ...row.value, kind: e.currentTarget.value })}
                  >
                    {KINDS.map((k) => (
                      <option key={k.value} value={k.value}>
                        {k.label}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="min-w-48 flex-1">
                  <Field
                    id={fieldId(`${base}.text`)}
                    label={`${label} text`}
                    error={textError}
                    aside={
                      <span
                        className={cn(
                          tokens.overrides["char-count"],
                          length > TERMINAL_MAX && tokens.overrides["char-count-over"],
                        )}
                      >
                        {length}/{TERMINAL_MAX}
                      </span>
                    }
                  >
                    <Input
                      id={fieldId(`${base}.text`)}
                      name={`${base}.text`}
                      value={row.value.text}
                      invalid={Boolean(textError)}
                      describedBy={textError ? `${fieldId(`${base}.text`)}-error` : undefined}
                      onChange={(e) => update(row.key, { ...row.value, text: e.currentTarget.value })}
                      className={tokens.overrides["input-mono"]}
                    />
                  </Field>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex min-h-11 items-center gap-2">
                  <Checkbox
                    id={fieldId(`${base}.cursor`)}
                    name={`${base}.cursor`}
                    checked={Boolean(row.value.cursor)}
                    onChange={(e) => update(row.key, { ...row.value, cursor: e.currentTarget.checked })}
                  />
                  <label htmlFor={fieldId(`${base}.cursor`)} className={tokens.overrides["field-hint"]}>
                    Cursor
                  </label>
                </span>
                <RowControls
                  index={index}
                  count={rows.length}
                  label={label}
                  onMove={(by) => move(index, by)}
                  onRemove={() => remove(row.key)}
                  canRemove={rows.length > 1}
                />
              </div>
            </li>
          );
        })}
      </ol>
      {listError ? <p className={tokens.overrides["field-error"]}>{listError}</p> : null}
      <div>
        <Button variant="secondary" onClick={() => add({ kind: "branch", text: "" })} disabled={rows.length >= 12}>
          <Icon icon={PlusIcon} />
          Add line
        </Button>
      </div>
    </fieldset>
  );
}

type Social = { label: string; href: string; icon: string };

/** Profile social links (GitHub and X are the two icons the site draws). */
export function SocialLinksEditor({ name, defaultLinks }: { name: string; defaultLinks: readonly Social[] }) {
  const { rows, add, remove, update, move } = useRows<Social>(defaultLinks);
  const { state } = useFormState();
  const listError = useFieldError(name);
  const fieldId = useFieldId();
  const err = (path: string) => (state.status === "error" ? state.fieldErrors?.[path] : undefined);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={cn(tokens.overrides["label"], "mb-1")}>Social links</legend>
      <p className={tokens.overrides["field-hint"]}>
        Shown as icons in the hero and footer, and listed in structured data.
      </p>
      <ol role="list" className="flex flex-col gap-3">
        {rows.map((row, index) => {
          const base = `${name}.${index}`;
          const label = `Social link ${index + 1}`;
          const field = (key: "label" | "href") => {
            const id = fieldId(`${base}.${key}`);
            const error = err(`${base}.${key}`);
            return (
              <Field id={id} label={key === "label" ? "Label" : "Profile URL"} error={error}>
                <Input
                  id={id}
                  name={`${base}.${key}`}
                  type={key === "href" ? "url" : "text"}
                  value={row.value[key]}
                  invalid={Boolean(error)}
                  describedBy={error ? `${id}-error` : undefined}
                  onChange={(e) => update(row.key, { ...row.value, [key]: e.currentTarget.value })}
                />
              </Field>
            );
          };
          return (
            <li key={row.key} className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-3 p-4")}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {field("label")}
                {field("href")}
                <Field id={fieldId(`${base}.icon`)} label="Icon" error={err(`${base}.icon`)}>
                  <Select
                    id={fieldId(`${base}.icon`)}
                    name={`${base}.icon`}
                    value={row.value.icon}
                    onChange={(e) => update(row.key, { ...row.value, icon: e.currentTarget.value })}
                  >
                    <option value="github">GitHub</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="threads">Threads</option>
                    <option value="x">X</option>
                  </Select>
                </Field>
              </div>
              <div className="flex justify-end">
                <RowControls
                  index={index}
                  count={rows.length}
                  label={label}
                  onMove={(by) => move(index, by)}
                  onRemove={() => remove(row.key)}
                  canRemove
                />
              </div>
            </li>
          );
        })}
      </ol>
      {listError ? <p className={tokens.overrides["field-error"]}>{listError}</p> : null}
      <div>
        <Button
          variant="secondary"
          onClick={() => {
            const used = new Set(rows.map((r) => r.value.icon));
            const nextIcon =
              (["github", "linkedin", "threads", "x"] as const).find(
                (name) => !used.has(name),
              ) ?? "github";
            add({ label: "", href: "https://", icon: nextIcon });
          }}
          disabled={rows.length >= 4}
        >
          <Icon icon={PlusIcon} />
          Add social link
        </Button>
      </div>
    </fieldset>
  );
}
