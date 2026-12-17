import type { Metadata } from "next";

import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Text } from "@/components/primitives/text";
import { SiteAnalytics } from "@/components/sections/site-analytics";
import { SiteChrome } from "@/components/sections/site-chrome";
import { SITE } from "@/content/site";
import { overrides } from "@/design/tokens";
import { cn } from "@/lib/cn";

import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";

export const metadata: Metadata = {
  title: SITE.notFound.title,
};

// The root 404 renders inside the root layout only, so it brings the public
// chrome itself — same header and footer as before the (site) split.
export default function NotFound() {
  const km = TRANSLATIONS.km.notFound;

  return (
    <>
      <SiteChrome>
        <div
          className={cn(overrides["band-canvas"], overrides["tokyo-notfound"])}
        >
          <Container className="flex w-full flex-col items-center text-center">
            <Text
              as="h1"
              variant="display-md"
              tone="ink"
              className={overrides["tokyo-notfound-title"]}
            >
              <Trans en={SITE.notFound.heading} km={km.heading} />
            </Text>
            <Text
              as="p"
              variant="body-md"
              tone="body"
              className="mt-4 max-w-xl text-pretty"
            >
              <Trans en={SITE.notFound.body} km={km.body} />
            </Text>
            <div className="mt-8 flex">
              <Button variant="primary" asChild>
                <a href={SITE.notFound.link.href}>
                  <Trans en={SITE.notFound.link.label} km={km.link} />
                </a>
              </Button>
            </div>
          </Container>
        </div>
      </SiteChrome>
      <SiteAnalytics />
    </>
  );
}
