import { Container } from "@/components/primitives/container";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

// Not its own band: it renders inside the hero section, split off by a
// hairline, because two white bands in a row would break DESIGN.md's rule
// against consecutive same-colour surfaces.
export async function TrustBar() {
  const { trustBar } = await getSiteData();

  return (
    <Container className={cn(tokens.overrides["hairline-top"], "mt-16 pt-12")}>
      <p className={tokens.overrides["trust-caption"]}>
        <Trans en={trustBar.intro} km={TRANSLATIONS.km.trustBar.intro} />
      </p>
      {/* role="list" is not redundant: Tailwind's preflight strips list markers
          and Safari/VoiceOver then drops list semantics without it. */}
      <ul
        role="list"
        className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6"
      >
        {trustBar.marks.map((mark) => (
          <TrustMarkItem key={mark.name} mark={mark} />
        ))}
      </ul>
    </Container>
  );
}
