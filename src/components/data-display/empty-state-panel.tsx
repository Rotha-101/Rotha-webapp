import NextLink from "next/link";
import { InboxIcon } from "@primer/octicons-react";

import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";

type EmptyStatePanelProps = {
  title: string;
  description: string;
  resetHref?: string;
  resetLabel?: string;
  variant?: "default" | "sketch" | "tokyo";
};

export function EmptyStatePanel({
  title,
  description,
  resetHref,
  resetLabel = "Reset filters",
  variant = "default",
}: EmptyStatePanelProps) {
  const isSketch = variant === "sketch";
  const isTokyo = variant === "tokyo";

  return (
    <div
      className={
        isTokyo
          ? tokens.overrides["tokyo-empty"]
          : isSketch
            ? tokens.overrides["hub-sketch-empty"]
            : tokens.overrides["empty-state-box"]
      }
    >
      <span
        className={
          isTokyo
            ? tokens.overrides["tokyo-empty-icon"]
            : isSketch
              ? tokens.overrides["service-icon-sky"]
              : tokens.overrides["service-icon-box"]
        }
      >
        <Icon icon={InboxIcon} />
      </span>
      <Text as="h2" variant="title-md">
        {title}
      </Text>
      <Text variant="body-sm" tone="muted" className="max-w-md">
        {description}
      </Text>
      {resetHref ? (
        isSketch || isTokyo ? (
          <NextLink
            href={resetHref}
            className={
              isTokyo
                ? tokens.overrides["tokyo-more-link"]
                : tokens.overrides["hub-sketch-btn"]
            }
          >
            {resetLabel}
          </NextLink>
        ) : (
          <Button variant="secondary" asChild className="mt-1">
            <NextLink href={resetHref}>{resetLabel}</NextLink>
          </Button>
        )
      ) : null}
    </div>
  );
}
