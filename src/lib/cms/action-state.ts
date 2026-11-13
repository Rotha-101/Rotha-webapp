// The one result shape every admin server action returns, and the client form
// layer consumes: inline field errors, a summary message, and an optional
// list of where a media item is still used (shown in the delete dialog).

export interface MediaUsage {
  readonly label: string;
  readonly href: string;
}

export type ActionState =
  | { readonly status: "idle" }
  | {
      readonly status: "success";
      readonly message: string;
      readonly at: number;
      /** Optional payload, e.g. the media item an inline upload created. */
      readonly data?: unknown;
    }
  | {
      readonly status: "error";
      readonly message: string;
      readonly fieldErrors?: Readonly<Record<string, string>>;
      readonly usages?: readonly MediaUsage[];
      readonly at: number;
    };

export const IDLE: ActionState = { status: "idle" };

// `at` gives every result a fresh identity, so saving twice with the same
// outcome still re-announces it.
export const success = (message: string, data?: unknown): ActionState => ({
  status: "success",
  message,
  at: Date.now(),
  ...(data === undefined ? {} : { data }),
});

export const failure = (
  message: string,
  extra: { fieldErrors?: Record<string, string>; usages?: MediaUsage[] } = {},
): ActionState => ({ status: "error", message, at: Date.now(), ...extra });

export type FormAction = (prev: ActionState, formData: FormData) => Promise<ActionState>;
