import {
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GraphIcon,
  ShieldIcon,
  StackIcon,
  ZapIcon,
  type Icon as PrimerIcon,
} from "@primer/octicons-react";

import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { CAPABILITIES } from "@/content/capabilities";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { listCapabilities } from "@/lib/cms/admin-queries";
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

const SERVICE_ICONS: Record<string, PrimerIcon> = {
  activity: ZapIcon,
  "trending-up": GraphIcon,
  layers: StackIcon,
  database: DatabaseIcon,
  shield: ShieldIcon,
  cpu: CpuIcon,
  code: CodeIcon,
};

export async function Services() {
  const km = TRANSLATIONS.km.capabilities;
  const dbRows = (await listCapabilities()).filter((row) => row.isVisible);
  const items = dbRows.length
    ? dbRows
    : CAPABILITIES.items.map((item) => ({
        id: item.id,
        title: item.title,
        titleKm: km.items[item.id]?.title ?? item.title,
        body: item.body,
        bodyKm: km.items[item.id]?.body ?? item.body,
        icon: item.icon,
      }));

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
          {items.map((item, idx) => {
            const palette = SERVICE_VARIANTS[idx % SERVICE_VARIANTS.length];
            const Glyph = SERVICE_ICONS[item.icon] ?? StackIcon;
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
                <div className={palette.icon}>
                  <Icon icon={Glyph} size="md" />
                </div>
                <Text as="h3" variant="title-md">
                  <Trans en={item.title} km={item.titleKm || item.title} />
                </Text>
                <Text variant="body-md" tone="muted" className="text-pretty">
                  <Trans en={item.body} km={item.bodyKm || item.body} />
                </Text>
              </Card>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
