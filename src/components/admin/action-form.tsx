"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  startTransition,
  useActionState,
  useContext,
  useEffect,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";

import { useToast } from "@/components/admin/toaster";
import * as tokens from "@/design/tokens";
import { IDLE, type ActionState, type FormAction } from "@/lib/cms/action-state";
import { cn } from "@/lib/cn";

interface FormStateValue {
  readonly state: ActionState;
  readonly pending: boolean;
  /** Prefix for field ids, unique per form, so two forms on one page can
   *  both have an "eyebrow" field without duplicate ids. */
  readonly prefix: string;
}

const FormStateContext = createContext<FormStateValue>({ state: IDLE, pending: false, prefix: "field" });

export const useFormState = () => useContext(FormStateContext);

/** Field names use dots (primary.label); ids cannot. */
const toId = (prefix: string, name: string) => `${prefix}-${name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

/** The id builder for fields inside the current form. */
export function useFieldId(): (name: string) => string {
  const { prefix } = useContext(FormStateContext);
  return (name: string) => toId(prefix, name);
}

export function useFieldError(name: string): string | undefined {
  const { state } = useFormState();
  return state.status === "error" ? state.fieldErrors?.[name] : undefined;
}

export type ActionFormProps = {
  action: FormAction;
  children: ReactNode;
  className?: string;
  /** Clear the inputs after a successful save (create-another forms). */
  resetOnSuccess?: boolean;
  /** Suppress the success toast (e.g. when the action redirects). */
  quiet?: boolean;
  /** Prefix for field ids; set it when a page has several forms. */
  idPrefix?: string;
  /** For aria-labelledby when a page has several forms. */
  "aria-labelledby"?: string;
};

/**
 * A form bound to a server action through useActionState. Submits manually
 * (not via the action prop) so React does not reset the inputs after every
 * submit — a failed save keeps what the editor typed. On failure an error
 * summary appears above the fields, takes focus and links to each field; on
 * success a toast confirms. Pending state flows to <SubmitButton>.
 */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess,
  quiet,
  idPrefix = "field",
  ...rest
}: ActionFormProps) {
  const [state, dispatch, pending] = useActionState(action, IDLE);
  const toast = useToast();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      if (!quiet) toast("success", state.message);
      if (resetOnSuccess) formRef.current?.reset();
      // Actions that change only admin data (users, media metadata) do not
      // revalidate the public site, so pull the fresh admin view explicitly.
      router.refresh();
    } else if (state.status === "error") {
      summaryRef.current?.focus();
    }
  }, [state, toast, quiet, resetOnSuccess, router]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const formData = new FormData(event.currentTarget, submitter);
    startTransition(() => dispatch(formData));
  }

  const fieldErrors = state.status === "error" ? Object.entries(state.fieldErrors ?? {}) : [];

  return (
    <FormStateContext.Provider value={{ state, pending, prefix: idPrefix }}>
      {/* noValidate: the server is the one validator, so every rule shows up
          the same way — inline, under its field — instead of half of them as
          browser bubbles. */}
      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        aria-busy={pending || undefined}
        className={cn("flex flex-col gap-6", className)}
        {...rest}
      >
        {state.status === "error" ? (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            className={cn(tokens.overrides["error-summary"], tokens.overrides["focus-ring"])}
          >
            <p>
              <strong>{state.message}</strong>
            </p>
            {fieldErrors.length ? (
              <ul role="list" className="mt-2 flex list-disc flex-col gap-1 ps-5">
                {fieldErrors.map(([name, message]) => (
                  <li key={name}>
                    <a href={`#${toId(idPrefix, name)}`} className="underline underline-offset-4">
                      {message}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
        {children}
      </form>
    </FormStateContext.Provider>
  );
}
