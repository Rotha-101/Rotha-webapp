import Image from "next/image";

import { Card } from "@/components/primitives/card";
import { Text } from "@/components/primitives/text";
import { SchneiTecDiagramToggle } from "@/components/islands/schneitec-diagram-toggle";
import type { Role } from "@/content/types";
import * as tokens from "@/design/tokens";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import { cn } from "@/lib/cn";
import {
  formatDuration,
  formatDurationKm,
  formatMonth,
  formatMonthKm,
  monthsBetween,
} from "@/lib/duration";
import { getNow } from "@/lib/now";

// The same two characters formatRange() uses, so this card and that function
// can never render the range differently.
const EN_DASH = " – ";
const MIDDLE_DOT = " · ";

const ROLE_SKILLS: Record<string, readonly string[]> = {
  schniectech: [
    "BESS Telemetry",
    "SCADA & EMS",
    "Active & Reactive Power",
    "SOC Optimization",
    "Time-Series Analytics",
    "Python",
  ],
  "ministry-of-planning": [
    "Macroeconomic Forecasting",
    "Hybrid ML (XGBoost + LSTM)",
    "SARIMAX",
    "National Projections",
    "Data Pipelines",
  ],
  "sunrise-institute": [
    "Data Science Instruction",
    "Exploratory Data Analysis",
    "Applied Statistics",
    "Python",
    "Power BI",
  ],
};

const ROLE_METADATA: Record<string, { typeEn: string; typeKm: string; locEn: string; locKm: string }> = {
  schniectech: {
    typeEn: "Full-time · Energy Storage Engineering",
    typeKm: "ពេញម៉ោង · វិស្វកម្មថាមពលអគ្គិសនី",
    locEn: "Phnom Penh, Cambodia",
    locKm: "រាជធានីភ្នំពេញ",
  },
  "ministry-of-planning": {
    typeEn: "Research & Modeling · Government",
    typeKm: "ការស្រាវជ្រាវ & គំរូទស្សន៍ទាយ · រដ្ឋាភិបាល",
    locEn: "Phnom Penh, Cambodia",
    locKm: "រាជធានីភ្នំពេញ",
  },
  "sunrise-institute": {
    typeEn: "Faculty & Curriculum",
    typeKm: "ការបង្រៀន & កម្មវិធីសិក្សា",
    locEn: "Phnom Penh, Cambodia",
    locKm: "រាជធានីភ្នំពេញ",
  },
};

type ExperienceCardProps = {
  role: Role;
};

export function ExperienceCard({ role }: ExperienceCardProps) {
  const months = monthsBetween(role.startISO, role.endISO, getNow());
  const duration = formatDuration(months);
  const durationKm = formatDurationKm(months);
  const isCurrent = role.endISO === "present";

  const comp = role.company.toLowerCase();
  const roleKm =
    TRANSLATIONS.km.experience.roles[role.id] ??
    (comp.includes("schneitec") || comp.includes("schniec")
      ? TRANSLATIONS.km.experience.roles.schneitec
      : comp.includes("solar")
        ? role.startISO.includes("2025")
          ? TRANSLATIONS.km.experience.roles["solar-green-energy-2025"]
          : TRANSLATIONS.km.experience.roles["solar-green-energy-2024"]
        : TRANSLATIONS.km.experience.roles["lotus-green-team"]);

  const lookupKey =
    comp.includes("schneitec") || comp.includes("schniec")
      ? "schniectech"
      : comp.includes("planning")
        ? "ministry-of-planning"
        : comp.includes("sunrise")
          ? "sunrise-institute"
          : role.id;

  const skills = ROLE_SKILLS[lookupKey] ?? [];
  const meta = ROLE_METADATA[lookupKey] ?? {
    typeEn: "Professional Engineering Role",
    typeKm: "តួនាទីវិជ្ជាជីវៈវិស្វកម្ម",
    locEn: "Phnom Penh, Cambodia",
    locKm: "រាជធានីភ្នំពេញ",
  };

  return (
    <Card
      as="li"
      surface="outlined"
      className="group flex flex-col gap-6 p-6 sm:p-8 transition-all"
    >
      {/* Top Header Row: Emblem + Role Info + Date Range Badge */}
      <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between pb-5", tokens.overrides["hairline-bottom"])}>
        <div className="flex items-start gap-4 sm:gap-5">
          <div className={tokens.overrides["company-logo-slot"]}>
            <Image
              src={role.logo}
              alt=""
              sizes="(min-width: 640px) 180px, 140px"
              className={tokens.overrides["company-logo"]}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Text as="h3" variant="title-md">
                <Trans
                  en={role.position}
                  km={roleKm?.position ?? role.position}
                />
              </Text>
              {isCurrent ? (
                <span className={tokens.overrides["badge-success"]}>
                  <span className={tokens.overrides["availability-dot"]} />
                  <span className="lang-en">Active Role</span>
                  <span className="lang-km">កំពុងបម្រើការងារ</span>
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={tokens.overrides["count-strong"]}>
                {role.company}
              </span>
              <span className={tokens.overrides["card-meta"]}>·</span>
              <span className={tokens.overrides["card-meta"]}>
                <span className="lang-en">{meta.typeEn}</span>
                <span className="lang-km">{meta.typeKm}</span>
              </span>
              <span className={tokens.overrides["card-meta"]}>·</span>
              <span className={tokens.overrides["card-meta"]}>
                <span className="lang-en">{meta.locEn}</span>
                <span className="lang-km">{meta.locKm}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Date / Duration Badge */}
        <div className="shrink-0 self-start sm:self-auto">
          <span className={tokens.overrides["timeline-badge"]}>
            <span className="lang-en">
              <time dateTime={role.startISO}>{formatMonth(role.startISO)}</time>
              {EN_DASH}
              {role.endISO === "present" ? (
                "Present"
              ) : (
                <time dateTime={role.endISO}>{formatMonth(role.endISO)}</time>
              )}
              {MIDDLE_DOT}
              {duration}
            </span>
            <span className="lang-km">
              <time dateTime={role.startISO}>{formatMonthKm(role.startISO)}</time>
              {EN_DASH}
              {role.endISO === "present" ? (
                "បច្ចុប្បន្ន"
              ) : (
                <time dateTime={role.endISO}>{formatMonthKm(role.endISO)}</time>
              )}
              {MIDDLE_DOT}
              {durationKm}
            </span>
          </span>
        </div>
      </div>

      {/* Responsibilities & Engineering Accomplishments */}
      <div className="flex flex-col gap-3">
        <span className={tokens.overrides["card-meta"]}>Key Contributions & Systems Built:</span>
        <ul role="list" className="flex flex-col gap-3">
          {role.bullets.map((bullet, idx) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className={tokens.overrides["bullet-dot"]} />
              <Text variant="body-md">
                <Trans
                  en={bullet}
                  km={roleKm?.bullets?.[idx] ?? bullet}
                />
              </Text>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack & Core Competencies */}
      {skills.length ? (
        <div className={cn("flex flex-wrap items-center gap-2 pt-4", tokens.overrides["hairline-top"])}>
          <span className={tokens.overrides["card-meta"]}>Tech & Core Domains:</span>
          {skills.map((skill) => (
            <span key={skill} className={tokens.overrides["badge-code"]}>
              {skill}
            </span>
          ))}
        </div>
      ) : null}

      {/* SchneiTec ESS Platform Architecture Diagram Showcase */}
      {lookupKey === "schniectech" ? <SchneiTecDiagramToggle /> : null}
    </Card>
  );
}
