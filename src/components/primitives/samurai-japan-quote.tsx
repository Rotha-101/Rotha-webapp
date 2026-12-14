import { Trans } from "@/components/primitives/trans";
import * as tokens from "@/design/tokens";

/**
 * Vertical Japanese (tategaki) Samurai discipline quote rail alongside `#about`
 * on desktop viewports, collapsing gracefully into a horizontal note card on
 * narrower screens. Palette adapts automatically across light and dark themes.
 */
export function SamuraiJapanQuote() {
  const fullTranslationEn =
    "A thousand days of training is discipline; ten thousand days is mastery. Calm blade, unwavering path. — Miyamoto Musashi";

  return (
    <aside
      aria-label={fullTranslationEn}
      title={fullTranslationEn}
      className={tokens.overrides["samurai-quote-rail"]}
    >
      {/* Hand-inked sketchbook Samurai warrior + Kabuto helmet + Katana emblem */}
      <div className={tokens.overrides["samurai-crest-wrap"]}>
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className={tokens.overrides["samurai-crest-svg"]}
        >
          {/* Rising crimson sun wash + sketchy double ink contour */}
          <circle
            cx="60"
            cy="56"
            r="43"
            fill="var(--samurai-sun-wash)"
            stroke="var(--samurai-crimson)"
            strokeWidth="1.6"
            strokeDasharray="18 3 42 4 28 3"
            className="samurai-sun-disc"
          />
          <circle
            cx="60"
            cy="56"
            r="46"
            fill="none"
            stroke="var(--samurai-crimson)"
            strokeWidth="0.9"
            strokeDasharray="6 6 24 8"
            opacity="0.6"
          />

          {/* Diagonal hand-sketched katana blade & hilt behind shoulder */}
          <path
            d="M 21 99 L 94 21 L 98 24 L 27 103 Z"
            fill="var(--samurai-blade)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.1"
            strokeLinejoin="round"
            className="samurai-katana-blade"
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

          {/* Golden crescent kuwagata helmet horns with sketchy double edge */}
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

          {/* Kabuto domed helmet bowl with ink hatching lines */}
          <path
            d="M 38 56 C 38 38, 82 38, 82 56 L 87 64 C 72 60, 48 60, 33 64 Z"
            fill="var(--samurai-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 60 40 L 60 59 M 49 43 L 45 60 M 71 43 L 75 60 M 43 49 L 40 59 M 77 49 L 80 59"
            fill="none"
            stroke="var(--sketch-paper)"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Shikoro flared neck guard plates with sketch cross-ticks */}
          <path
            d="M 32 64 L 21 77 L 35 76 M 88 64 L 99 77 L 85 76"
            fill="var(--samurai-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Shadowed Menpo face guard & resolute warrior jawline */}
          <path
            d="M 46 61 L 74 61 L 70 79 Q 60 85 50 79 Z"
            fill="var(--sketch-paper)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Focused eyes & sketchy brow */}
          <path
            d="M 50 67 L 57 68 M 70 67 L 63 68"
            fill="none"
            stroke="var(--sketch-ink)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Menpo chin armor + pencil hatch lines */}
          <path
            d="M 49 74 Q 60 80 71 74 L 68 81 Q 60 86 52 81 Z"
            fill="var(--samurai-ink)"
          />

          {/* Do shoulder & kimono bust + ink hatch strokes */}
          <path
            d="M 28 104 C 31 86, 44 82, 60 82 C 76 82, 89 86, 92 104 Z"
            fill="var(--samurai-ink)"
            stroke="var(--sketch-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 34 98 L 41 88 M 39 101 L 45 91 M 86 98 L 79 88 M 81 101 L 75 91"
            fill="none"
            stroke="var(--sketch-paper)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Crimson armor lacing V-trim */}
          <path
            d="M 49 84 L 60 98 L 71 84"
            fill="none"
            stroke="var(--samurai-crimson)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span
          aria-hidden="true"
          className={tokens.overrides["samurai-hairline"]}
        />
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

      {/* Crimson Hanko seal & concise meaning */}
      <div className={tokens.overrides["samurai-footer-meta"]}>
        <span
          aria-hidden="true"
          className={tokens.overrides["samurai-hairline"]}
        />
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
