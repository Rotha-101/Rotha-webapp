import { ArrowLeftIcon } from "@primer/octicons-react";
import NextLink from "next/link";
import type { ReactNode } from "react";

import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export function PageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-4">
      {back ? (
        <NextLink
          href={back.href}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 self-start",
            tokens.overrides["card-meta"],
            tokens.overrides["link-hover"],
            tokens.overrides["focus-ring-inline"],
          )}
        >
          <Icon icon={ArrowLeftIcon} />
          {back.label}
        </NextLink>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-1 flex-col gap-2">
          <Text as="h1" variant="display-sm">
            {title}
          </Text>
          {description ? (
            <Text variant="body-md" className="text-pretty">
              {description}
            </Text>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}

/** A white panel section with an optional heading — the admin's card. */
export function Panel({
  title,
  description,
  children,
  className,
  id,
}: {
  title?: string;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-6", className)}
    >
      {title ? (
        <div className="flex flex-col gap-1">
          <Text as="h2" id={headingId} variant="title-md">
            {title}
          </Text>
          {description ? <p className={tokens.overrides["card-meta"]}>{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function AccessDenied() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Access denied" />
      <Panel>
        <Text variant="body-md">
          Your role does not include this section. Ask an administrator if you need access.
        </Text>
      </Panel>
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className={cn(tokens.overrides["notice"], "text-center")}>{children}</p>;
}
