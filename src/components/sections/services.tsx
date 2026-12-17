import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { CAPABILITY_ICONS, Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { CAPABILITIES } from "@/content/capabilities";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const SERVICE_VARIANTS = [
  {
    card: tokens.overrides["service-card-teal"],
    icon: tokens.overrides["service-icon-teal"],
  },
  {
    card: tokens.overrides["service-card-sky"],
    icon: tokens.overrides["service-icon-sky"],
  },
  {
    card: tokens.overrides["service-card-gold"],
    icon: tokens.overrides["service-icon-gold"],
  },
] as const;

export function Services() {
  const km = TRANSLATIONS.km.capabilities;

  return (
    <Section id="services" surface="night-alt" labelledBy={headingId("services")}>
      <Container>
        <BandHeader
          variant="tokyo"
          id={CAPABILITIES.header.id}
          eyebrow={<Trans en={CAPABILITIES.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={CAPABILITIES.header.heading} km={km.heading} />}
          subhead={
            CAPABILITIES.header.subhead ? (
              <Trans en={CAPABILITIES.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        {/* role="list" survives Tailwind's preflight: Safari/VoiceOver drop list
            semantics from any list whose markers are removed. */}
        <ul
          role="list"
          className={cn(tokens.layout["feature-grid-3"], "mt-10 sm:mt-12")}
        >
          {CAPABILITIES.items.map((item, idx) => {
            const itemKm = km.items[item.id];
            const palette = SERVICE_VARIANTS[idx % SERVICE_VARIANTS.length];
            return (
              <Card
                key={item.id}
                as="li"
                surface="muted"
                className={cn(
                  "group flex flex-col items-start gap-3 p-6",
                  palette.card,
                )}
              >
                {/* Look up by item.icon, never item.id — id names the
                    capability, icon names the glyph. */}
                <div className={palette.icon}>
                  <Icon icon={CAPABILITY_ICONS[item.icon]} size="md" />
                </div>
                <Text as="h3" variant="title-md">
                  <Trans en={item.title} km={itemKm?.title ?? item.title} />
                </Text>
                <Text variant="body-md" tone="muted" className="text-pretty">
                  <Trans en={item.body} km={itemKm?.body ?? item.body} />
                </Text>
              </Card>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
