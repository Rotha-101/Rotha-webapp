"use client";

import { CheckCircleIcon, StopIcon, XIcon } from "@primer/octicons-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type Tone = "success" | "error";
interface Toast {
  readonly id: number;
  readonly tone: Tone;
  readonly message: string;
}

const ToastContext = createContext<(tone: Tone, message: string) => void>(() => {});

export const useToast = () => useContext(ToastContext);

const SUCCESS_MS = 5000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((all) => all.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((tone: Tone, message: string) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((all) => [...all.slice(-3), { id, tone, message }]);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      {/* In the DOM from the first paint: a live region inserted together with
          its text is often not announced. Errors stay until dismissed. */}
      <div aria-live="polite" aria-label="Notifications" role="region" className={tokens.overrides["toast-region"]}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: number) => void }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (toast.tone === "error" || paused) return;
    const timer = setTimeout(() => onDismiss(toast.id), SUCCESS_MS);
    return () => clearTimeout(timer);
  }, [toast, paused, onDismiss]);

  return (
    <div
      role={toast.tone === "error" ? "alert" : "status"}
      className={tokens.overrides["toast"]}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        className={cn(
          "mt-0.5 inline-flex",
          toast.tone === "error" ? tokens.overrides["toast-icon-error"] : tokens.overrides["toast-icon-success"],
        )}
      >
        <Icon icon={toast.tone === "error" ? StopIcon : CheckCircleIcon} />
      </span>
      <p className="flex-1">{toast.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
        className={cn(tokens.overrides["button-icon-touch"], tokens.overrides["focus-ring"], "-m-3")}
      >
        <Icon icon={XIcon} />
      </button>
    </div>
  );
}
