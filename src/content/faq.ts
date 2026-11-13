import type { FaqContent } from "./types";

export const FAQ = {
  header: {
    id: "faq",
    eyebrow: "FAQ",
    heading: "Questions employers ask.",
    subhead: "Direct answers based on my background and experience. Anything else, send an email.",
  },
  groupName: "faq",
  items: [
    {
      id: "roles",
      question: "What kind of role are you looking for?",
      answer:
        "Data Scientist, Machine Learning Engineer, or Time-Series Data Analyst positions. I am especially interested in predictive modeling, renewable energy/BESS telemetry analysis, and econometric forecasting.",
    },
    {
      id: "academic-background",
      question: "What is your academic foundation?",
      answer:
        "I hold an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC, 2020–2025), majoring in Applied Mathematics and Statistics. My engineering thesis centered on the analysis and forecasting of inflation in Cambodia.",
    },
    {
      id: "bess-experience",
      question: "What experience do you have with BESS and time-series data?",
      answer:
        "At SchniecTech Group, I analyze high-frequency telemetry (Active Power, Grid Frequency, SOC, Voltage) from EMS and SCADA platforms, detecting grid instability patterns, optimizing battery cycling, and building real-time operational dashboards.",
    },
    {
      id: "ml-frameworks",
      question: "Which machine learning frameworks and tools do you use?",
      answer:
        "Python is my primary language, with Scikit-Learn, TensorFlow, XGBoost, and SVR for predictive modeling; ARIMA, SARIMA, Prophet, and LSTM for time-series forecasting; and Pandas, NumPy, Matplotlib, and Power BI for data analytics.",
    },
    {
      id: "databases",
      question: "Can you design databases and data pipelines?",
      answer:
        "Yes. I have solid experience designing normalized relational databases (MySQL, PostgreSQL, SQLite) with formal ERDs, as well as engineering end-to-end data cleaning, feature engineering, and stationarity testing pipelines.",
    },
    {
      id: "languages",
      question: "Which languages do you speak?",
      answer:
        "Khmer is my native language, English is fluent (studied at Aii Language Center, 2019–2022), and I have basic knowledge of French.",
    },
    {
      id: "contact-availability",
      question: "Are you available, and how do we connect?",
      answer:
        "Yes, I am actively available for full-time opportunities. You can email me at chearotha.itc.edu@gmail.com or call +855 97 4865 856 to discuss roles or request full references.",
    },
  ],
} as const satisfies FaqContent;
