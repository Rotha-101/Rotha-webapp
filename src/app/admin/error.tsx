"use client";

import { Button } from "@/components/primitives/button";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// After a deploy, a page opened before it can call a server action that no
// longer exists ("Failed to find Server Action"); a full reload fixes it.
export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div role="alert" className={cn(tokens.overrides["admin-panel"], "flex max-w-md flex-col gap-4")}>
        <Text as="h1" variant="display-sm">
          Something went wrong
        </Text>
        <Text variant="body-md">
          Nothing was saved. Try again — if the site was just updated, reloading the page usually fixes it.
        </Text>
        {error.digest ? <p className={tokens.overrides["caption-muted"]}>Error reference: {error.digest}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => reset()}>
            Try again
          </Button>
          <Button variant="secondary" onClick={() => window.location.reload()}>
            Reload page
          </Button>
        </div>
      </div>
    </main>
  );
}
