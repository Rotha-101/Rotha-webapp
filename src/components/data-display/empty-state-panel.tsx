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
};

export function EmptyStatePanel({
  title,
  description,
  resetHref,
  resetLabel = "Reset filters",
}: EmptyStatePanelProps) {
  return (
    <div className={tokens.overrides["empty-state-box"]}>
      <span className={tokens.overrides["service-icon-box"]}>
        <Icon icon={InboxIcon} />
      </span>
      <Text as="h2" variant="title-md">
        {title}
      </Text>
      <Text variant="body-sm" tone="muted" className="max-w-md">
        {description}
      </Text>
      {resetHref ? (
        <Button variant="secondary" asChild className="mt-1">
          <NextLink href={resetHref}>{resetLabel}</NextLink>
        </Button>
      ) : null}
    </div>
  );
}
