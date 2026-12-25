import { TechItem } from "@/components/data-display/tech-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

// Section id is `stack`, not `tech`: the footer links to #stack.
export async function TechStack() {
  const { tech } = await getSiteData();
  const km = TRANSLATIONS.km.tech;
  // With an odd number of groups the two-column grid ends one cell short; the
  // first card stretches to full width to absorb it. Computed, so it switches
  // itself off at an even count.
  const leadSpansFullRow = tech.groups.length % 2 === 1;

  return (
    <Section id="stack" surface="night-alt" labelledBy={headingId("stack")}>
      <Container>
        <BandHeader
          variant="tokyo"
          id="stack"
          eyebrow={<Trans en={tech.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={tech.header.heading} km={km.heading} />}
          subhead={
            tech.header.subhead ? (
              <Trans en={tech.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        <ul
          role="list"
          className={cn(tokens.layout["feature-grid-2"], "mt-10 sm:mt-12")}
        >
          {tech.groups.map((group, index) => {
            const t = group.title.toLowerCase();
            const groupKm =
              km.groups[group.id] ??
              (t.includes("design") || t.includes("simulation")
                ? km.groups.design
                : km.groups.analysis);

            return (
              <Card
                key={group.id}
                as="li"
                surface="muted"
                className={cn(
                  "group flex flex-col gap-6 p-7 transition-all duration-300",
                  leadSpansFullRow && index === 0 && "md:col-span-2",
                )}
              >
                <div className="flex flex-col gap-1">
                  <Text as="h3" variant="title-sm">
                    <Trans en={group.title} km={groupKm?.title ?? group.title} />
                  </Text>
                  {/* No tone prop: the default gray-700 measures 9.45:1 on this
                      grey card. card-meta's gray-500 would be 4.43:1 — a
                      contrast failure; that key is for white surfaces only. */}
                  <Text variant="body-sm">
                    <Trans
                      en={group.descriptor}
                      km={groupKm?.descriptor ?? group.descriptor}
                    />
                  </Text>
                </div>

                <div className={tokens.overrides["tech-marquee-viewport"]}>
                  <div
                    className={
                      index % 2 === 1
                        ? tokens.overrides["tech-marquee-track-reverse"]
                        : tokens.overrides["tech-marquee-track"]
                    }
                  >
                    <ul
                      role="list"
                      className={tokens.overrides["tech-marquee-group"]}
                    >
                      {group.items.map((item) => (
                        <TechItem key={item.name} item={item} />
                      ))}
                    </ul>
                    <ul
                      role="list"
                      aria-hidden="true"
                      className={cn(
                        tokens.overrides["tech-marquee-group"],
                        tokens.overrides["tech-marquee-clone"],
                      )}
                    >
                      {group.items.map((item) => (
                        <TechItem key={`${item.name}-clone`} item={item} />
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
