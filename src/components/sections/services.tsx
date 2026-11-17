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

export function Services() {
  const km = TRANSLATIONS.km.capabilities;

  return (
    <Section id="services" surface="soft" labelledBy={headingId("services")}>
      <Container>
        <BandHeader
          id={CAPABILITIES.header.id}
          eyebrow={<Trans en={CAPABILITIES.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={CAPABILITIES.header.heading} km={km.heading} />}
          subhead={
            CAPABILITIES.header.subhead ? (
              <Trans en={CAPABILITIES.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        {/* Asymmetric Bento Grid layout: 7/5 split on row 1, 5/7 split on row 2 */}
        <ul
          role="list"
          className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {CAPABILITIES.items.map((item, idx) => {
            const itemKm = km.items[item.id];
            const spanClass =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : idx === 2
                    ? "lg:col-span-5"
                    : "lg:col-span-7";

            const tagLabel =
              idx === 0
                ? "2,160+ MWh Fleet Governance"
                : idx === 1
                  ? "SARIMAX + LSTM Modeling"
                  : idx === 2
                    ? "Thermal & Cell Longevity"
                    : "4 Connected Offices";

            return (
              <Card
                key={item.id}
                as="li"
                surface="muted"
                className={cn(
                  "group flex flex-col justify-between p-7 transition-all duration-300",
                  spanClass,
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className={tokens.overrides["service-icon-box"]}>
                      <Icon icon={CAPABILITY_ICONS[item.icon]} size="md" />
                    </div>
                    <span className={tokens.overrides["badge-code"]}>
                      {tagLabel}
                    </span>
                  </div>
                  <Text as="h3" variant="title-md">
                    <Trans en={item.title} km={itemKm?.title ?? item.title} />
                  </Text>
                  <Text variant="body-md" className="mt-3 text-pretty">
                    <Trans en={item.body} km={itemKm?.body ?? item.body} />
                  </Text>
                </div>
              </Card>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
