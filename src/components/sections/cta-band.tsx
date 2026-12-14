import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DeviceMobileIcon,
  DownloadIcon,
  MailIcon,
} from "@primer/octicons-react";

import { BRAND_GLYPHS } from "@/components/icons/brand";
import { CopyButton } from "@/components/islands/copy-button";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { BrandIconName } from "@/content/types";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const ROW_ICONS = { email: MailIcon, phone: DeviceMobileIcon } as const;

const SOCIAL_ACCENTS = {
  github: tokens.overrides["contact-sketch-social-teal"],
  linkedin: tokens.overrides["contact-sketch-social-sky"],
  threads: tokens.overrides["contact-sketch-social-gold"],
  x: tokens.overrides["contact-sketch-social-ink"],
} as const satisfies Record<BrandIconName, string>;

function formatSocialHandle(icon: BrandIconName, href: string): string {
  try {
    const segs = new URL(href).pathname.split("/").filter(Boolean);
    const last = segs.at(-1) ?? href;
    if (icon === "threads" || icon === "x") {
      const first = segs[0] ?? last;
      return first.startsWith("@") ? first : `@${first}`;
    }
    return icon === "linkedin" ? last : (segs[0] ?? last);
  } catch {
    return href;
  }
}

// Section id is `contact`, not `cta`: the hero, nav and footer all link to
// #contact. mailto:/tel: render as raw <a> elements, never Link, which would
// falsely announce "(opens in a new tab)" for a mail or dialer handoff.
export async function CtaBand() {
  const { cta, site } = await getSiteData();
  const km = TRANSLATIONS.km.cta;

  return (
    <Section id="contact" surface="canvas" labelledBy={headingId("contact")}>
      <Container>
        <div className={tokens.overrides["contact-sketch-card"]}>
          <div className="flex flex-col items-center text-center">
            <span className={tokens.overrides["sketch-section-eyebrow"]}>
              <Trans en={cta.eyebrow} km={km.eyebrow} />
            </span>

            <Text
              as="h2"
              id={headingId("contact")}
              variant="display-sm"
              className="mt-4 text-balance"
            >
              <Trans en={cta.heading} km={km.heading} />
            </Text>

            {/* tone="body", NOT muted: muted measures 4.43:1 on this card
                surface — a contrast failure. */}
            <Text
              variant="body-md"
              tone="body"
              className="mt-3 max-w-xl text-pretty"
            >
              <Trans en={cta.subhead} km={km.subhead} />
            </Text>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={cta.primary.href}
                className={cn(
                  tokens.overrides["contact-sketch-btn-primary"],
                  tokens.overrides["focus-ring"],
                )}
              >
                <MailIcon className="size-4" aria-hidden="true" />
                <Trans en={cta.primary.label} km={km.primary} />
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </a>
              <a
                href={cta.secondary.href}
                download
                className={cn(
                  tokens.overrides["contact-sketch-btn-secondary"],
                  tokens.overrides["focus-ring"],
                )}
              >
                <DownloadIcon className="size-4" aria-hidden="true" />
                <Trans en={cta.secondary.label} km={km.secondary} />
              </a>
            </div>
          </div>

          <div className={tokens.overrides["contact-sketch-divider"]}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className={tokens.overrides["contact-sketch-deck-label"]}>
                  <Trans en={cta.contactsLead} km={km.contactsLead} />
                </p>

                {/* Explicit role: preflight strips list markers and VoiceOver drops
                    list semantics without it. */}
                <ul role="list" className="flex flex-col gap-3">
                  {cta.contacts.map((row) => (
                    <li
                      key={row.id}
                      className={tokens.overrides["contact-sketch-row"]}
                    >
                      <span
                        className={tokens.overrides["contact-sketch-row-icon"]}
                        aria-hidden="true"
                      >
                        <Icon
                          icon={ROW_ICONS[row.id as keyof typeof ROW_ICONS]}
                        />
                      </span>
                      <a
                        href={row.href}
                        className={cn(
                          tokens.overrides["contact-sketch-row-link"],
                          tokens.overrides["focus-ring-inline"],
                        )}
                      >
                        {row.value}
                      </a>
                      <CopyButton
                        value={row.value}
                        label={row.copyLabel}
                        copiedLabel={row.copiedLabel}
                        labelKm={
                          row.id === "email" ? km.copyEmail : km.copyPhone
                        }
                        copiedLabelKm={km.copied}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <p className={tokens.overrides["contact-sketch-deck-label"]}>
                  <Trans en="Social & Community" km="បណ្តាញសង្គម និងសហគមន៍" />
                </p>

                <ul
                  role="list"
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {site.social.map((social) => {
                    const Glyph = BRAND_GLYPHS[social.icon];
                    const handle = formatSocialHandle(
                      social.icon,
                      social.href,
                    );
                    return (
                      <li key={social.icon}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} — ${handle} (opens in a new tab)`}
                          className={cn(
                            tokens.overrides["contact-sketch-social"],
                            SOCIAL_ACCENTS[social.icon],
                            tokens.overrides["focus-ring"],
                          )}
                        >
                          <span
                            className={
                              tokens.overrides["contact-sketch-social-icon"]
                            }
                            aria-hidden="true"
                          >
                            <Glyph className="size-4" />
                          </span>
                          <span
                            className={
                              tokens.overrides["contact-sketch-social-body"]
                            }
                          >
                            <span
                              className={
                                tokens.overrides["contact-sketch-social-name"]
                              }
                            >
                              {social.label}
                            </span>
                            <span
                              className={
                                tokens.overrides["contact-sketch-social-handle"]
                              }
                            >
                              {handle}
                            </span>
                          </span>
                          <ArrowUpRightIcon
                            className={cn(
                              "size-4",
                              tokens.overrides["contact-sketch-social-arrow"],
                            )}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
