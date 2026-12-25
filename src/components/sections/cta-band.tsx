import {
  ArrowRightIcon,
  DeviceMobileIcon,
  DownloadIcon,
  MailIcon,
} from "@primer/octicons-react";
import Image from "next/image";

import { BRAND_GLYPHS } from "@/components/icons/brand";
import { CopyButton } from "@/components/islands/copy-button";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import { HOME_CTA_BACKDROP } from "@/content/placeholders";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const ROW_ICONS = { email: MailIcon, phone: DeviceMobileIcon } as const;

// Section id is `contact`, not `cta`: the nav, footer and hero teasers all link
// to #contact. The reference's "Travel and inspire your life" banner: night-sky
// photo, giant caps heading with a thin diagonal stroke, a round play-style
// button (here: email), copy + direct contacts bottom-left and two thumbnail
// cards bottom-right. mailto:/tel: render as raw <a>, never Link, which would
// falsely announce "(opens in a new tab)" for a mail or dialer handoff.
export async function CtaBand() {
  const siteData = await getSiteData();
  const { cta, site } = siteData;
  const appearance = resolveAppearance(siteData.appearance);
  const km = TRANSLATIONS.km.cta;
  const backdropSrc = appearance.pageBackdrops.cta || HOME_CTA_BACKDROP.src;

  return (
    <section
      id="contact"
      aria-labelledby={headingId("contact")}
      className={tokens.overrides["tokyo-cta"]}
    >
      {/* Decorative: the heading carries the meaning. */}
      <Image
        src={backdropSrc}
        alt=""
        fill
        sizes="100vw"
        unoptimized={backdropSrc.startsWith("http")}
        className={tokens.overrides["tokyo-cta-bg"]}
      />
      <div aria-hidden="true" className={tokens.overrides["tokyo-cta-scrim"]} />

      <Container className={tokens.overrides["tokyo-cta-inner"]}>
        <div className={tokens.overrides["tokyo-cta-top"]}>
          <p className={tokens.overrides["tokyo-cta-eyebrow"]}>
            <Trans en={cta.eyebrow} km={km.eyebrow} />
          </p>
          <h2
            id={headingId("contact")}
            className={tokens.overrides["tokyo-cta-heading"]}
          >
            <Trans en={cta.heading} km={km.heading} />
          </h2>

          <a
            href={cta.primary.href}
            className={cn(
              tokens.overrides["tokyo-cta-play"],
              tokens.overrides["focus-ring"],
            )}
          >
            <span
              aria-hidden="true"
              className={tokens.overrides["tokyo-cta-play-ring"]}
            >
              <MailIcon size={18} />
            </span>
            <span className={tokens.overrides["tokyo-cta-play-label"]}>
              <Trans en={cta.primary.label} km={km.primary} />
            </span>
          </a>
        </div>

        <div className={tokens.overrides["tokyo-cta-bottom"]}>
          <div className={tokens.overrides["tokyo-cta-info"]}>
            <p className={tokens.overrides["tokyo-cta-body"]}>
              <Trans en={cta.subhead} km={km.subhead} />
            </p>

            {/* Explicit role: preflight strips list markers and VoiceOver
                drops list semantics without it. */}
            <ul role="list" className={tokens.overrides["tokyo-cta-contacts"]}>
              {cta.contacts.map((row) => (
                <li
                  key={row.id}
                  className={tokens.overrides["tokyo-cta-contact"]}
                >
                  <Icon icon={ROW_ICONS[row.id as keyof typeof ROW_ICONS]} />
                  <a
                    href={row.href}
                    className={cn(
                      tokens.overrides["tokyo-cta-contact-link"],
                      tokens.overrides["focus-ring-inline"],
                    )}
                  >
                    {row.value}
                  </a>
                  <CopyButton
                    value={row.value}
                    label={row.copyLabel}
                    copiedLabel={row.copiedLabel}
                    labelKm={row.id === "email" ? km.copyEmail : km.copyPhone}
                    copiedLabelKm={km.copied}
                  />
                </li>
              ))}
            </ul>

            <ul role="list" className={tokens.overrides["tokyo-cta-socials"]}>
              {site.social.map((social) => {
                const Glyph = BRAND_GLYPHS[social.icon];
                return (
                  <li key={social.icon}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className={cn(
                        tokens.overrides["tokyo-cta-social"],
                        tokens.overrides["focus-ring"],
                      )}
                    >
                      <Glyph className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Flat glass cards in the same family as the Services / References
              cards: hairline, rust top edge, icon ring, caps label + caption. */}
          <ul role="list" className={tokens.overrides["tokyo-cta-cards"]}>
            <li>
              {/* Raw <a download>: the CV must download, and Link has no download prop. */}
              <a
                href={cta.secondary.href}
                download
                className={cn(
                  tokens.overrides["tokyo-cta-card"],
                  tokens.overrides["focus-ring"],
                )}
              >
                <span
                  aria-hidden="true"
                  className={tokens.overrides["tokyo-cta-card-btn"]}
                >
                  <DownloadIcon size={16} />
                </span>
                <span className={tokens.overrides["tokyo-cta-card-text"]}>
                  <span className={tokens.overrides["tokyo-cta-card-label"]}>
                    <Trans en={cta.secondary.label} km={km.secondary} />
                  </span>
                  <span className={tokens.overrides["tokyo-cta-card-caption"]}>
                    <Trans en="PDF résumé" km="ប្រវត្តិរូបសង្ខេប PDF" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={tokens.overrides["tokyo-cta-card-arrow"]}
                >
                  →
                </span>
              </a>
            </li>
            <li>
              <Link
                href="/projects"
                variant="unstyled"
                className={cn(
                  tokens.overrides["tokyo-cta-card"],
                  tokens.overrides["focus-ring"],
                )}
              >
                <span
                  aria-hidden="true"
                  className={tokens.overrides["tokyo-cta-card-btn"]}
                >
                  <ArrowRightIcon size={16} />
                </span>
                <span className={tokens.overrides["tokyo-cta-card-text"]}>
                  <span className={tokens.overrides["tokyo-cta-card-label"]}>
                    <Trans
                      en="View projects"
                      km={TRANSLATIONS.km.hero.secondary}
                    />
                  </span>
                  <span className={tokens.overrides["tokyo-cta-card-caption"]}>
                    <Trans en="Case studies & code" km="ករណីសិក្សា និងកូដ" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={tokens.overrides["tokyo-cta-card-arrow"]}
                >
                  →
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
