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
      {/* Minimalist ink-wash Samurai warrior + Kabuto helmet + Katana emblem */}
      <div className={tokens.overrides["samurai-crest-wrap"]}>
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className={tokens.overrides["samurai-crest-svg"]}
        >
          {/* Rising crimson sun wash behind Samurai bust */}
          <circle
            cx="60"
            cy="56"
            r="44"
            fill="var(--samurai-sun-wash)"
            stroke="var(--samurai-crimson)"
            strokeWidth="1.4"
            className="samurai-sun-disc"
          />

          {/* Diagonal katana blade & hilt behind left shoulder */}
          <path
            d="M 22 98 L 94 22 L 98 24 L 28 102 Z"
            fill="var(--samurai-blade)"
            className="samurai-katana-blade"
          />
          <line
            x1="21"
            y1="88"
            x2="33"
            y2="98"
            stroke="var(--samurai-crimson)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Golden crescent kuwagata helmet horns */}
          <path
            d="M 60 36 C 46 29, 34 19, 31 11 C 39 17, 49 23, 60 28 C 71 23, 81 17, 89 11 C 86 19, 74 29, 60 36 Z"
            fill="var(--samurai-gold)"
            stroke="var(--samurai-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle
            cx="60"
            cy="32"
            r="3.2"
            fill="var(--samurai-crimson)"
            stroke="var(--samurai-ink)"
            strokeWidth="1.3"
          />

          {/* Kabuto domed helmet bowl */}
          <path
            d="M 38 56 C 38 38, 82 38, 82 56 L 87 64 C 72 60, 48 60, 33 64 Z"
            fill="var(--samurai-ink)"
            stroke="var(--samurai-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Kabuto ridge lines */}
          <path
            d="M 60 40 L 60 59 M 49 43 L 45 60 M 71 43 L 75 60"
            fill="none"
            stroke="var(--samurai-surface)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Shikoro flared neck guard plates */}
          <path
            d="M 32 64 L 22 77 L 35 76 M 88 64 L 98 77 L 85 76"
            fill="var(--samurai-ink)"
            stroke="var(--samurai-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Shadowed Menpo face guard & resolute warrior jawline */}
          <path
            d="M 46 61 L 74 61 L 70 79 Q 60 85 50 79 Z"
            fill="var(--samurai-surface)"
            stroke="var(--samurai-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Narrow focused eyes slit */}
          <path
            d="M 50 67 L 57 68 M 70 67 L 63 68"
            fill="none"
            stroke="var(--samurai-ink)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Menpo chin armor accent */}
          <path
            d="M 49 74 Q 60 80 71 74 L 68 81 Q 60 86 52 81 Z"
            fill="var(--samurai-ink)"
          />

          {/* Do shoulder & kimono armor bust */}
          <path
            d="M 28 104 C 31 86, 44 82, 60 82 C 76 82, 89 86, 92 104 Z"
            fill="var(--samurai-ink)"
          />
          {/* Subtle crimson armor lacing V-trim */}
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
