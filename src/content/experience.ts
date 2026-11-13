import type { StaticImageData } from "next/image";

import ministryOfPlanningLogo from "@/assets/images/companies/ministry-of-planning.svg";
import schniecTechLogo from "@/assets/images/companies/schniectech.png";
import sunriseInstituteLogo from "@/assets/images/companies/sunrise-institute.svg";

import type { ExperienceContent } from "./types";

const LOGOS: Readonly<Record<string, StaticImageData>> = {
  schniecTech: schniecTechLogo,
  ministryOfPlanning: ministryOfPlanningLogo,
  sunriseInstitute: sunriseInstituteLogo,
};

export const EXPERIENCE = {
  header: {
    id: "experience",
    eyebrow: "Experience",
    heading: "Applied science in real-world systems.",
    subhead:
      "From training future analysts to forecasting national economic indicators and analyzing utility-scale battery storage telemetry.",
  },
  roles: [
    {
      id: "schniectech",
      company: "SchniecTech Group",
      position: "BESS Engineer, Data Analysis",
      logo: LOGOS.schniecTech,
      startISO: "2025-12",
      endISO: "present",
      bullets: [
        "Analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms.",
        "Build and maintain interactive dashboards for real-time monitoring of grid and plant performance, correlating frequency with dispatch behavior.",
        "Monitor battery State of Charge (SOC), optimize charge/discharge cycles, align NCC dispatch commands, and detect power fluctuations and system faults.",
      ],
    },
    {
      id: "ministry-of-planning",
      company: "Ministry of Planning, Cambodia",
      position: "Associate Data Scientist",
      logo: LOGOS.ministryOfPlanning,
      startISO: "2025-02",
      endISO: "2025-10",
      bullets: [
        "Developed a hybrid inflation forecasting model (XGBoost + LSTM + SARIMAX), improving accuracy of national economic projections.",
        "Engineered end-to-end data pipelines for macroeconomic indicators, including statistical cleaning, feature engineering, and stationarity testing.",
        "Analyzed global commodities (oil, gold) and domestic drivers, producing interactive dashboards and reports to support economic planning.",
      ],
    },
    {
      id: "sunrise-institute",
      company: "Sunrise Institute",
      position: "Instructor – Data Science",
      logo: LOGOS.sunriseInstitute,
      startISO: "2024-01",
      endISO: "2025-02",
      bullets: [
        "Taught exploratory data analysis (EDA), statistics, machine learning, forecasting, and data visualization using Python and Power BI.",
        "Guided students in building dashboards, performing analytical modeling, and deriving actionable insights from real-world datasets.",
        "Designed hands-on exercises and mini-projects to strengthen analytical problem solving, data storytelling, and production coding skills.",
      ],
    },
  ],
} as const satisfies ExperienceContent;
