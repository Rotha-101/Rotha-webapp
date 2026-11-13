"use client";

import { useState, type ReactNode } from "react";

import { useFieldId, useFieldError } from "@/components/admin/action-form";
import { describedBy, Field } from "@/components/primitives/field";
import { Checkbox, Input, Select, Textarea } from "@/components/primitives/input";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Form fields bound to the surrounding <ActionForm>: each reads its own inline
// error by name. Uncontrolled (defaultValue) unless a live counter is shown.

type Common = {
  name: string;
  label: ReactNode;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
  disabled?: boolean;
};

function Counter({ length, max }: { length: number; max: number }) {
  return (
    <span
      aria-live="polite"
      className={cn(tokens.overrides["char-count"], length > max && tokens.overrides["char-count-over"])}
    >
      {length}/{max}
    </span>
  );
}

const codePoints = (value: string) => [...value].length;

export function TextField({
  name,
  label,
  hint,
  required,
  className,
  disabled,
  defaultValue,
  type = "text",
  max,
  autoComplete,
  placeholder,
}: Common & {
  defaultValue?: string;
  type?: "text" | "email" | "url" | "password" | "month";
  /** Shows a live n/max counter (code points). Validation stays server-side. */
  max?: number;
  autoComplete?: string;
  placeholder?: string;
}) {
  const error = useFieldError(name);
  const fieldId = useFieldId();
  const id = fieldId(name);
  const [length, setLength] = useState(codePoints(defaultValue ?? ""));
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={className}
      aside={max ? <Counter length={length} max={max} /> : undefined}
    >
      <Input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        disabled={disabled}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-required={required || undefined}
        invalid={Boolean(error)}
        describedBy={describedBy(id, hint, error)}
        onChange={max ? (e) => setLength(codePoints(e.currentTarget.value)) : undefined}
      />
    </Field>
  );
}

export function TextAreaField({
  name,
  label,
  hint,
  required,
  className,
  disabled,
  defaultValue,
  rows = 4,
  max,
}: Common & { defaultValue?: string; rows?: number; max?: number }) {
  const error = useFieldError(name);
  const fieldId = useFieldId();
  const id = fieldId(name);
  const [length, setLength] = useState(codePoints(defaultValue ?? ""));
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={className}
      aside={max ? <Counter length={length} max={max} /> : undefined}
    >
      <Textarea
        id={id}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        disabled={disabled}
        aria-required={required || undefined}
        invalid={Boolean(error)}
        describedBy={describedBy(id, hint, error)}
        onChange={max ? (e) => setLength(codePoints(e.currentTarget.value)) : undefined}
      />
    </Field>
  );
}

export function SelectField({
  name,
  label,
  hint,
  required,
  className,
  disabled,
  defaultValue,
  options,
  onChange,
}: Common & {
  defaultValue?: string;
  options: readonly { value: string; label: string }[];
  onChange?: (value: string) => void;
}) {
  const error = useFieldError(name);
  const fieldId = useFieldId();
  const id = fieldId(name);
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      <Select
        id={id}
        name={name}
        defaultValue={defaultValue}
        disabled={disabled}
        aria-required={required || undefined}
        invalid={Boolean(error)}
        describedBy={describedBy(id, hint, error)}
        onChange={onChange ? (e) => onChange(e.currentTarget.value) : undefined}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
    </Field>
  );
}

export function CheckboxField({
  name,
  label,
  hint,
  className,
  disabled,
  defaultChecked,
}: Omit<Common, "required"> & { defaultChecked?: boolean }) {
  const error = useFieldError(name);
  const fieldId = useFieldId();
  const id = fieldId(name);
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {/* The label wraps the box so the whole row is a 44px target. */}
      <div className="flex min-h-11 items-center gap-3">
        <Checkbox
          id={id}
          name={name}
          defaultChecked={defaultChecked}
          disabled={disabled}
          invalid={Boolean(error)}
          describedBy={describedBy(id, hint, error)}
        />
        <label htmlFor={id} className={tokens.overrides["label"]}>
          {label}
        </label>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className={tokens.overrides["field-hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className={tokens.overrides["field-error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** A field error with no visible control of its own (e.g. a list editor). */
export function FieldError({ name }: { name: string }) {
  const fieldId = useFieldId();
  const error = useFieldError(name);
  return error ? (
    <p id={`${fieldId(name)}-error`} className={tokens.overrides["field-error"]}>
      {error}
    </p>
  ) : null;
}
