import { TrustMarkItem } from "@/components/data-display/trust-mark";
import { Container } from "@/components/primitives/container";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

// A slim translucent strip at the bottom of the home hero (over the hero
// backdrop): a rust caps eyebrow on the left, then the organisations as one
// never-wrapping line that drifts slowly (same marquee idiom as the Tech Stack
// rows and the About diagram strip). The track holds the real list plus three
// inert copies and slides -50% (two lists), so a half is always wider than the
// viewport and the loop stays seamless even with only five short names.
const LOOP_COPIES = [1, 2, 3] as const;

export async function TrustBar() {
  const { trustBar } = await getSiteData();

  return (
    <div className={tokens.overrides["tokyo-trust-strip"]}>
      <Container className="flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-8">
        <p className={tokens.overrides["tokyo-trust-label"]}>
          <Trans en={trustBar.intro} km={TRANSLATIONS.km.trustBar.intro} />
        </p>
        <div className={tokens.overrides["tokyo-trust-viewport"]}>
          <div className={tokens.overrides["tokyo-trust-track"]}>
            {/* role="list" is not redundant: Tailwind's preflight strips list
                markers and Safari/VoiceOver then drops list semantics without it. */}
            <ul role="list" className={tokens.overrides["tokyo-trust-list"]}>
              {trustBar.marks.map((mark) => (
                <TrustMarkItem key={mark.name} mark={mark} />
              ))}
            </ul>
            {/* Loop copies: inert, so their links are neither focusable nor
                announced (aria-hidden alone would leave the ITC link tabbable). */}
            {LOOP_COPIES.map((copy) => (
              <ul
                key={copy}
                role="list"
                inert
                className={cn(
                  tokens.overrides["tokyo-trust-list"],
                  tokens.overrides["tokyo-trust-clone"],
                )}
              >
                {trustBar.marks.map((mark) => (
                  <TrustMarkItem key={mark.name} mark={mark} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
