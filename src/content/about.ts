import portrait from "@/assets/images/chea-rotha-portrait.png";

import type { AboutContent } from "./types";

export const ABOUT = {
  header: {
    id: "about",
    eyebrow: "About",
    heading: "From Applied Mathematics to high-impact ML systems.",
  },
  photo: {
    src: portrait,
    alt: "Chea Rotha, Data Scientist and Machine Learning Engineer, graduate of the Institute of Technology of Cambodia.",
  },
  paragraphs: [
    [
      "I am an innovative Data Scientist and Machine Learning Engineer with over two years of experience and a strong academic foundation in Applied Mathematics and Statistics. I graduated with an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC) in 2025, where my thesis was dedicated to the analysis and forecasting of inflation in Cambodia.",
    ],
    [
      "Currently at SchniecTech Group, I work as a Battery Energy Storage System (BESS) Engineer in Data Analysis. I analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms, building real-time monitoring dashboards, detecting grid instability patterns, and optimizing battery charge/discharge cycles.",
    ],
    [
      "Previously, as an Associate Data Scientist at the Ministry of Planning, I developed a hybrid macroeconomic forecasting model combining XGBoost, LSTM, and SARIMAX to advance the precision of national economic projections. Before that, at Sunrise Institute, I trained students in practical Python, machine learning algorithms, and interactive business intelligence dashboards.",
    ],
    [
      "I specialize in the end-to-end engineering of predictive systems: rigorous feature engineering, statistical hypothesis testing, hybrid model architectures, and actionable data storytelling for technical and leadership stakeholders.",
    ],
  ],
  quickBitsLead: "A few quick bits:",
  quickBits: [
    "B.Eng. in Data Science (Applied Math & Stats), ITC (2025)",
    "Thesis: Analysis and Forecasting of Inflation in Cambodia",
    "BESS telemetry & EMS/SCADA analysis @ SchniecTech",
    "Hybrid modeling: XGBoost + LSTM + SARIMAX",
    "Languages: Khmer (native), English (fluent), French (basic)",
    "Based in Toul Kork, Phnom Penh, Cambodia",
  ],
  closing:
    "I'm open to Data Science and Machine Learning roles where I can deploy predictive models to solve complex real-world challenges. Say hello.",
} as const satisfies AboutContent;
