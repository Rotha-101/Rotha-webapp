import {
  CareerRoadmapMap,
  type CareerStation,
} from "@/components/islands/career-roadmap-map";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import { listRoles } from "@/lib/cms/admin-queries";
import { getSiteData } from "@/lib/cms/public";
import {
  formatDuration,
  formatMonth,
  monthsBetween,
  type IsoMonth,
  type IsoMonthOrPresent,
} from "@/lib/duration";
import { getNow } from "@/lib/now";

const STAGE_IDS = ["origin", "research", "active"] as const;

export async function Experience() {
  const [{ experience }, dbRoles] = await Promise.all([
    getSiteData(),
    listRoles(),
  ]);
  const km = TRANSLATIONS.km.experience;
  const now = getNow();

  // Map PostgreSQL experience_roles into CareerRoadmapMap stations (chronological 01 -> 03)
  const chronological = [...dbRoles].reverse();
  const stations: CareerStation[] = chronological.map((role, idx) => {
    const start = role.startMonth as IsoMonth;
    const end = role.endMonth as IsoMonthOrPresent;
    const range = `${formatMonth(start)} – ${end === "present" ? "Present" : formatMonth(end)}`;
    const duration = formatDuration(monthsBetween(start, end, now));
    const num = String(idx + 1).padStart(2, "0");
    const stageId = STAGE_IDS[Math.min(idx, STAGE_IDS.length - 1)];

    return {
      id: stageId,
      number: num,
      stageTag:
        role.stageTag || `${num} • ${role.company.toUpperCase()}`,
      period: `${range} · ${duration}`,
      title: role.position,
      organization: role.organizationSubtitle
        ? `${role.company} · ${role.organizationSubtitle}`
        : role.company,
      learned: role.learned || role.bullets[0] || "",
      achieved: role.achieved || role.bullets[1] || role.bullets[0] || "",
      bullets: role.bullets,
      tags: role.tags ?? [],
      active: role.isActiveRole || role.endMonth === "present",
    };
  });

  return (
    <Section
      id="experience"
      surface="night"
      labelledBy={headingId("experience")}
    >
      <Container>
        <BandHeader
          variant="tokyo"
          id="experience"
          eyebrow={<Trans en={experience.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={experience.header.heading} km={km.heading} />}
          subhead={
            experience.header.subhead ? (
              <Trans en={experience.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        <div className="mt-10 sm:mt-12">
          <CareerRoadmapMap stations={stations} />
        </div>
      </Container>
    </Section>
  );
}
