import * as tokens from "@/design/tokens";

export const DEFAULT_JAPAN_DEV_QUOTE: readonly [string, string] = [
  "静寂のなかに、真理の解を編む。",
  "一行のコードが、明日を動かす。",
];

export const DEFAULT_JAPAN_DEV_QUOTE_TRANSLATION =
  "Within stillness, weave solutions of truth. A single line of code moves tomorrow.";

type JapanVerticalQuoteProps = {
  lines?: readonly [string, string];
  translation?: string;
};

/**
 * Vertical Japanese (tategaki) developer philosophy quote anchored along the
 * right edge of scenic Japan showcase stages on desktop viewports.
 */
export function JapanVerticalQuote({
  lines = DEFAULT_JAPAN_DEV_QUOTE,
  translation = DEFAULT_JAPAN_DEV_QUOTE_TRANSLATION,
}: JapanVerticalQuoteProps) {
  return (
    <aside
      lang="ja"
      aria-label={translation}
      title={translation}
      className={tokens.overrides["japan-vertical-quote"]}
    >
      <p className={tokens.overrides["japan-vertical-quote-col"]}>{lines[0]}</p>
      <p className={tokens.overrides["japan-vertical-quote-col-secondary"]}>
        {lines[1]}
      </p>
    </aside>
  );
}
