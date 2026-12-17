import { Trans } from "@/components/primitives/trans";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type SamuraiJapanQuoteProps = {
  /** "rail": tall vertical scroll beside content (lg+). "banner": full-width
   *  horizontal strip at every breakpoint. */
  readonly layout?: "rail" | "banner";
};

/**
 * Vertical Japanese (tategaki) Samurai discipline quote rail alongside `#about`
 * on desktop viewports, collapsing gracefully into a horizontal note card on
 * narrower screens. Styled as a hand-inked manuscript sketch scroll with
 * Light + Dark theme parity.
 */
export function SamuraiJapanQuote({ layout = "rail" }: SamuraiJapanQuoteProps) {
  const fullTranslationEn =
    "A thousand days of training is discipline; ten thousand days is mastery. Calm blade, unwavering path. — Miyamoto Musashi";

  return (
    <aside
      aria-label={fullTranslationEn}
      title={fullTranslationEn}
      className={cn(
        tokens.overrides["samurai-quote-rail"],
        layout === "banner" && tokens.overrides["samurai-quote-banner"],
      )}
    >
      {/* Hand-inked sketchbook Samurai warrior + Kabuto helmet + Katana emblem */}
      <div className={tokens.overrides["samurai-crest-wrap"]}>
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className={tokens.overrides["samurai-crest-svg"]}
        >
          <defs>
            {/* Charcoal ink diagonal pen-hatching for Kabuto & Do shadow */}
            <pattern
              id="samurai-sketch-hatch-ink"
              width="4.5"
              height="4.5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(36)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="4.5"
                stroke="var(--sketch-ink)"
                strokeWidth="1.35"
                strokeOpacity="0.82"
              />
            </pattern>

            {/* Crimson ink sun-ray hatching inside Enso backdrop */}
            <pattern
              id="samurai-sketch-hatch-crimson"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-32)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="5"
                stroke="var(--samurai-crimson)"
                strokeWidth="0.9"
                strokeOpacity="0.42"
              />
            </pattern>
          </defs>

          {/* Enso sun disc: soft sun wash + crimson pencil-hatching + broken ink brush ring */}
          <circle
            cx="60"
            cy="56"
            r="43"
            fill="var(--samurai-sun-wash)"
            className="samurai-sun-disc"
          />
          <circle
            cx="60"
            cy="56"
            r="42"
            fill="url(#samurai-sketch-hatch-crimson)"
            stroke="var(--samurai-crimson)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="24 4 14 3 34 5 18 4"
            className="samurai-sun-disc"
          />
          {/* Outer sketchy second-pass ink brush arc */}
          <path
            d="M 22 31 C 34 11, 86 11, 99 34 M 97 80 C 81 101, 38 100, 22 81"
            fill="none"
            stroke="var(--samurai-crimson)"
            strokeWidth="0.95"
            strokeLinecap="round"
            strokeDasharray="10 4 5 3"
            opacity="0.7"
          />
          {/* Subtle hand-drawn radial ink ticks around top arc */}
          <g
            stroke="var(--sketch-outline)"
            strokeWidth="0.85"
            strokeLinecap="round"
          >
            <line x1="15" y1="36" x2="10" y2="33" />
            <line x1="105" y1="36" x2="110" y2="33" />
            <line x1="12" y1="56" x2="7" y2="56" />
            <line x1="108" y1="56" x2="113" y2="56" />
          </g>

          {/* Diagonal hand-sketched katana blade & diamond-wrapped tsuka hilt */}
          <path
            d="M 21 99 L 94 21 L 98 24 L 27 103 Z"
            fill="var(--sketch-paper)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
            className="samurai-katana-blade"
          />
          {/* Shinogi steel ridge & hatching along blade back */}
          <line
            x1="27"
            y1="96"
            x2="94"
            y2="24"
            stroke="var(--samurai-blade)"
            strokeWidth="0.85"
            strokeDasharray="12 2 6 2"
          />
          {/* Tsuka hilt & cord cross-ticks + crimson tsuba guard */}
          <line
            x1="14"
            y1="107"
            x2="25"
            y2="96"
            stroke="var(--sketch-ink)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M 16 105 L 19 102 M 20 101 L 23 98"
            stroke="var(--sketch-paper)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <line
            x1="20"
            y1="88"
            x2="33"
            y2="98"
            stroke="var(--samurai-crimson)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Kuwagata helmet horns: warm gold wash + sketchy double nib contour */}
          <path
            d="M 60 36 C 46 29, 34 19, 31 11 C 39 17, 49 23, 60 28 C 71 23, 81 17, 89 11 C 86 19, 74 29, 60 36 Z"
            fill="var(--samurai-gold)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 35 14 Q 47 25 59 31 M 85 14 Q 73 25 61 31"
            fill="none"
            stroke="var(--sketch-ink)"
            strokeWidth="0.9"
            strokeDasharray="4 2"
          />
          <circle
            cx="60"
            cy="32"
            r="3.2"
            fill="var(--samurai-crimson)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.4"
          />

          {/* Kabuto dome bowl: paper base + diagonal ink cross-hatch + ribs */}
          <path
            d="M 38 56 C 38 38, 82 38, 82 56 L 87 64 C 72 60, 48 60, 33 64 Z"
            fill="var(--sketch-paper)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 38 56 C 38 38, 82 38, 82 56 L 87 64 C 72 60, 48 60, 33 64 Z"
            fill="url(#samurai-sketch-hatch-ink)"
          />
          <path
            d="M 60 40 L 60 59 M 49 43 L 45 60 M 71 43 L 75 60 M 43 49 L 40 59 M 77 49 L 80 59"
            fill="none"
            stroke="var(--sketch-ink)"
            strokeWidth="1.05"
            strokeLinecap="round"
          />

          {/* Shikoro flared neck guard wings with pen hatching */}
          <path
            d="M 32 64 L 21 77 L 35 76 Z"
            fill="url(#samurai-sketch-hatch-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 88 64 L 99 77 L 85 76 Z"
            fill="url(#samurai-sketch-hatch-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Menpo face guard & determined sketch brow lines */}
          <path
            d="M 46 61 L 74 61 L 70 79 Q 60 85 50 79 Z"
            fill="var(--sketch-paper)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M 50 67 L 57 68 M 70 67 L 63 68"
            fill="none"
            stroke="var(--sketch-ink)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Menpo lower chin plate with dense pen hatching */}
          <path
            d="M 49 74 Q 60 80 71 74 L 68 81 Q 60 86 52 81 Z"
            fill="url(#samurai-sketch-hatch-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Do armor shoulders: hatched ink bust + crimson cord V-trim */}
          <path
            d="M 28 104 C 31 86, 44 82, 60 82 C 76 82, 89 86, 92 104 Z"
            fill="var(--sketch-paper)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 28 104 C 31 86, 44 82, 60 82 C 76 82, 89 86, 92 104 Z"
            fill="url(#samurai-sketch-hatch-ink)"
          />
          <path
            d="M 33 98 L 41 88 M 38 101 L 45 91 M 87 98 L 79 88 M 82 101 L 75 91"
            fill="none"
            stroke="var(--sketch-ink)"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M 49 84 L 60 98 L 71 84"
            fill="none"
            stroke="var(--samurai-crimson)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Hand-sketched nib flourish divider */}
        <svg
          viewBox="0 0 72 8"
          aria-hidden="true"
          className={tokens.overrides["samurai-hairline"]}
        >
          <path
            d="M 2 4 Q 18 1, 36 4 T 70 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeDasharray="16 3 6 3 22 4"
          />
        </svg>
      </div>

      {/* Authentic tategaki (vertical right-to-left) Miyamoto Musashi quote */}
      <div lang="ja" className={tokens.overrides["samurai-vertical-cols"]}>
        <p className={tokens.overrides["samurai-vertical-main"]}>
          千日の稽古を鍛とし
        </p>
        <p className={tokens.overrides["samurai-vertical-main"]}>
          万日の稽古を練とす
        </p>
        <p className={tokens.overrides["samurai-vertical-sub"]}>
          静かなる刃・確かなる道
        </p>
      </div>

      {/* Crimson Hanko seal & handwritten caption */}
      <div className={tokens.overrides["samurai-footer-meta"]}>
        <svg
          viewBox="0 0 72 8"
          aria-hidden="true"
          className={tokens.overrides["samurai-hairline"]}
        >
          <path
            d="M 2 4 Q 18 7, 36 4 T 70 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeDasharray="20 4 8 3 18 3"
          />
        </svg>
        <span aria-hidden="true" className={tokens.overrides["samurai-hanko"]}>
          五輪
        </span>
        <p className={tokens.overrides["samurai-translation"]}>
          <Trans
            en="10,000 Days · Musashi"
            km="វិន័យ ១០,០០០ ថ្ងៃ · មូសាស៊ី"
          />
        </p>
      </div>
    </aside>
  );
}
