import { Container } from "@/components/primitives/container";
import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";

// A slim navy strip directly under the home hero (Tokyo layout): caption on
// the left, monochrome marks (client-logo's dark:invert) on the right.
export async function TrustBar() {
  const { trustBar } = await getSiteData();

  return (
    <div className={tokens.overrides["tokyo-trust-strip"]}>
      <Container className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-10">
        <p className={tokens.overrides["trust-caption"]}>
          <Trans en={trustBar.intro} km={TRANSLATIONS.km.trustBar.intro} />
        </p>
        {/* role="list" is not redundant: Tailwind's preflight strips list markers
            and Safari/VoiceOver then drops list semantics without it. */}
        <ul
          role="list"
          className="flex flex-wrap items-center gap-x-10 gap-y-4"
        >
          {trustBar.marks.map((mark) => (
            <TrustMarkItem key={mark.name} mark={mark} />
          ))}
        </ul>
      </Container>
    </div>
  );
}
