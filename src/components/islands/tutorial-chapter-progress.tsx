"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleFillIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  SyncIcon,
} from "@primer/octicons-react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useSyncExternalStore } from "react";

import { Icon } from "@/components/primitives/icon";

export interface ProgressChapterItem {
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly meta?: string;
  readonly href: string;
}

const PROGRESS_EVENT = "rotha-tutorial-progress-change";
const EMPTY_SNAPSHOT = "[]";

function storageKey(tutorialSlug: string): string {
  return `tutorial_progress_${tutorialSlug}`;
}

function readSnapshot(tutorialSlug: string): string {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  try {
    return window.localStorage.getItem(storageKey(tutorialSlug)) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function parseCompleted(snapshot: string): string[] {
  try {
    const parsed = JSON.parse(snapshot);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function writeCompleted(tutorialSlug: string, slugs: string[]) {
  try {
    window.localStorage.setItem(storageKey(tutorialSlug), JSON.stringify(slugs));
    window.dispatchEvent(
      new CustomEvent(PROGRESS_EVENT, { detail: { tutorialSlug } }),
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function subscribeNoop() {
  return () => {};
}

function useTutorialProgress(tutorialSlug: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const onCustom = (event: Event) => {
        const detail = (event as CustomEvent<{ tutorialSlug?: string }>).detail;
        if (!detail?.tutorialSlug || detail.tutorialSlug === tutorialSlug) {
          onStoreChange();
        }
      };
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey(tutorialSlug)) {
          onStoreChange();
        }
      };
      window.addEventListener(PROGRESS_EVENT, onCustom);
      window.addEventListener("storage", onStorage);
      return () => {
        window.removeEventListener(PROGRESS_EVENT, onCustom);
        window.removeEventListener("storage", onStorage);
      };
    },
    [tutorialSlug],
  );

  const snapshot = useSyncExternalStore(
    subscribe,
    () => readSnapshot(tutorialSlug),
    () => EMPTY_SNAPSHOT,
  );
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const completed = parseCompleted(snapshot);

  const markComplete = useCallback(
    (slug: string) => {
      const current = parseCompleted(readSnapshot(tutorialSlug));
      if (!current.includes(slug)) {
        writeCompleted(tutorialSlug, [...current, slug]);
      }
    },
    [tutorialSlug],
  );

  const toggleComplete = useCallback(
    (slug: string) => {
      const current = parseCompleted(readSnapshot(tutorialSlug));
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      writeCompleted(tutorialSlug, next);
    },
    [tutorialSlug],
  );

  const resetProgress = useCallback(() => {
    writeCompleted(tutorialSlug, []);
  }, [tutorialSlug]);

  return { completed, hydrated, markComplete, toggleComplete, resetProgress };
}

interface SidebarProps {
  tutorialSlug: string;
  tutorialTitle: string;
  activeSlug: string;
  items: readonly ProgressChapterItem[];
}

export function TutorialChapterSidebar({
  tutorialSlug,
  tutorialTitle,
  activeSlug,
  items,
}: SidebarProps) {
  const { completed, hydrated, resetProgress } = useTutorialProgress(tutorialSlug);
  const completedCount = items.filter((item) => completed.includes(item.slug)).length;
  const pct = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <aside aria-label="Tutorial Curriculum" className="tokyo-reader-sidebar">
      <div className="tokyo-reader-sidebar-head">
        <span className="tokyo-reader-eyebrow">Curriculum</span>
        <h2 className="tokyo-reader-sidebar-title">{tutorialTitle}</h2>

        <div className="tokyo-reader-progress">
          <div className="tokyo-reader-progress-meta">
            <span>
              {hydrated ? `${completedCount} / ${items.length}` : `0 / ${items.length}`}{" "}
              completed
            </span>
            <span className="tokyo-reader-progress-pct">{hydrated ? pct : 0}%</span>
          </div>
          <div
            className="tokyo-reader-progress-track"
            role="progressbar"
            aria-valuenow={hydrated ? pct : 0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Tutorial completion progress"
          >
            <div
              className="tokyo-reader-progress-fill"
              style={{ width: `${hydrated ? pct : 0}%` }}
            />
          </div>
          {hydrated && completedCount > 0 ? (
            <button
              type="button"
              onClick={resetProgress}
              className="tokyo-reader-reset-btn"
            >
              <Icon icon={SyncIcon} size="sm" />
              Reset progress
            </button>
          ) : null}
        </div>
      </div>

      <nav aria-label="Chapters navigation" className="tokyo-reader-rail">
        <ul role="list" className="tokyo-reader-rail-list">
          {items.map((item) => {
            const isActive = item.slug === activeSlug;
            const isDone = hydrated && completed.includes(item.slug);

            return (
              <li key={item.slug}>
                <NextLink
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="tokyo-reader-rail-item"
                  data-active={isActive ? "true" : "false"}
                  data-done={isDone ? "true" : "false"}
                >
                  <span className="tokyo-reader-rail-num" aria-hidden="true">
                    {isDone ? (
                      <Icon icon={CheckCircleFillIcon} size="sm" />
                    ) : (
                      item.code
                    )}
                  </span>
                  <span className="tokyo-reader-rail-copy">
                    <span className="tokyo-reader-rail-title">{item.title}</span>
                    {item.subtitle ? (
                      <span className="tokyo-reader-rail-sub">{item.subtitle}</span>
                    ) : null}
                  </span>
                  <span className="tokyo-reader-rail-trail">
                    {item.meta ? (
                      <span className="tokyo-reader-rail-meta">{item.meta}</span>
                    ) : null}
                    {isActive ? <Icon icon={ChevronRightIcon} size="sm" /> : null}
                  </span>
                </NextLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

interface StatusBadgeProps {
  tutorialSlug: string;
  chapterSlug: string;
}

export function TutorialChapterStatusBadge({
  tutorialSlug,
  chapterSlug,
}: StatusBadgeProps) {
  const { completed, hydrated, toggleComplete } = useTutorialProgress(tutorialSlug);
  const isDone = hydrated && completed.includes(chapterSlug);

  return (
    <button
      type="button"
      onClick={() => toggleComplete(chapterSlug)}
      className="tokyo-reader-status-btn"
      data-done={isDone ? "true" : "false"}
      aria-pressed={isDone}
    >
      <Icon icon={isDone ? CheckCircleFillIcon : CheckCircleIcon} size="sm" />
      <span>{isDone ? "Completed" : "Mark complete"}</span>
    </button>
  );
}

interface ActionsProps {
  tutorialSlug: string;
  currentSlug: string;
  prev?: { href: string; label: string } | null;
  next?: { href: string; label: string; shortCode: string } | null;
  totalCount: number;
}

export function TutorialChapterActions({
  tutorialSlug,
  currentSlug,
  prev,
  next,
  totalCount,
}: ActionsProps) {
  const router = useRouter();
  const { completed, hydrated, markComplete, toggleComplete } =
    useTutorialProgress(tutorialSlug);
  const isDone = hydrated && completed.includes(currentSlug);
  const allDone = hydrated && completed.length >= totalCount;

  const handleCompleteAndNext = () => {
    markComplete(currentSlug);
    if (next) {
      router.push(next.href);
    }
  };

  return (
    <div className="tokyo-reader-footer-wrap">
      {!next && allDone ? (
        <div className="tokyo-reader-finished-banner" role="status">
          <div className="tokyo-reader-finished-copy">
            <Icon icon={CheckCircleFillIcon} />
            <div>
              <strong>All {totalCount} chapters completed.</strong>
              <p>
                You finished the entire track. Revisit any chapter from the
                curriculum rail or explore more tutorials.
              </p>
            </div>
          </div>
          <NextLink href="/tutorials" className="tokyo-reader-btn-secondary">
            Browse all tutorials
          </NextLink>
        </div>
      ) : null}

      <div className="tokyo-reader-footer-nav">
        <div className="tokyo-reader-footer-slot">
          {prev ? (
            <NextLink href={prev.href} className="tokyo-reader-btn-secondary">
              <Icon icon={ArrowLeftIcon} size="sm" />
              <span>{prev.label}</span>
            </NextLink>
          ) : (
            <NextLink href="/tutorials" className="tokyo-reader-btn-secondary">
              <Icon icon={ArrowLeftIcon} size="sm" />
              <span>All Tutorials</span>
            </NextLink>
          )}
        </div>

        <div className="tokyo-reader-footer-right">
          <button
            type="button"
            onClick={() => toggleComplete(currentSlug)}
            className="tokyo-reader-btn-ghost"
            data-done={isDone ? "true" : "false"}
            aria-pressed={isDone}
          >
            <Icon icon={isDone ? CheckCircleFillIcon : CheckCircleIcon} size="sm" />
            <span>{isDone ? "Completed" : "Mark done"}</span>
          </button>

          {next ? (
            <button
              type="button"
              onClick={handleCompleteAndNext}
              className="tokyo-reader-btn-primary"
            >
              <span>
                {isDone ? `Next: ${next.label}` : `Complete & Next: ${next.label}`}
              </span>
              <Icon icon={ArrowRightIcon} size="sm" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => markComplete(currentSlug)}
              className="tokyo-reader-btn-primary"
            >
              <Icon icon={CheckCircleIcon} size="sm" />
              <span>{isDone ? "Tutorial Completed" : "Complete Tutorial"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
