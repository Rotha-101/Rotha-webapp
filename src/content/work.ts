import bessTrackerCover from "@/assets/images/work/bess-tracker.png";
import cropYieldCover from "@/assets/images/work/crop-yield.jpg";
import hotelDbCover from "@/assets/images/work/hotel-db.jpg";
import laptopPriceCover from "@/assets/images/work/laptop-price.jpg";
import swgDispatchEmsCover from "@/assets/images/work/swg-dispatch-ems.png";
import tourismForecastCover from "@/assets/images/work/tourism-forecast.webp";

import type { WorkContent } from "./types";

export const WORK = {
  header: {
    id: "work",
    eyebrow: "Work",
    heading: "Selected projects & case studies.",
    subhead:
      "Intelligent Energy Management Systems, predictive machine learning pipelines, econometric forecasting, and relational database architectures.",
  },
  projects: [
    {
      id: "swg-dispatch-ems",
      name: "SWG Dispatch EMS",
      domain: "swgdispatchems.vercel.app",
      href: "https://swgdispatchems.vercel.app",
      featured: true,
      description:
        "Intelligent Energy Management System module designed to monitor, control, and optimize power dispatch operations in real time across switchgear, BESS, and SCADA.",
      role: "Full-Stack Data Engineer & System Architect — built real-time power dispatch monitoring, switchgear and BESS telemetry coordination, and operational dashboards.",
      stack: ["TypeScript", "JavaScript", "React", "SCADA Analytics", "BESS Telemetry", "Tailwind CSS"],
      screenshot: {
        src: swgDispatchEmsCover,
        alt: "Real-time energy management system interface showing dispatch monitoring, switchgear telemetry, and power coordination controls.",
      },
      linkLabel: "View live platform",
    },
    {
      id: "laptop-price",
      name: "Laptop Price Prediction",
      domain: "github.com",
      href: "https://github.com/Rotha-101/Data-Science-Project",
      featured: false,
      description:
        "End-to-end pricing model and regression pipeline for laptop market data: data cleaning, exploratory analysis, feature engineering, and model comparison.",
      role: "Data Analyst & Model Developer — scraped and cleaned dataset, performed EDA, engineered features, and evaluated Linear Regression, Random Forest, and Support Vector Regressor (SVR).",
      stack: ["Python", "Pandas", "Scikit-Learn", "SVR", "EDA", "Feature Engineering"],
      screenshot: {
        src: laptopPriceCover,
        alt: "Predictive regression analytics interface showing multi-variable parameter valuation, operational benchmarks, and statistical distribution charts.",
      },
      linkLabel: "View project repository",
    },
    {
      id: "tourism-forecasting",
      name: "Forecasting Tourism in Cambodia",
      domain: "github.com",
      href: "https://github.com/Rotha-101",
      featured: false,
      description:
        "Time-series forecasting on Cambodia tourism data using Python and statistical models to identify seasonality and post-COVID recovery trends for economic planning.",
      role: "Data Analyst & Time Series Forecaster — collected and preprocessed longitudinal data, benchmarked ARIMA, SARIMA, Prophet, and LSTM architectures, and evaluated with MSE.",
      stack: ["Time Series", "Forecasting", "Python", "Statsmodels", "MSE", "SARIMA"],
      screenshot: {
        src: tourismForecastCover,
        alt: "Econometric time series forecasting console illustrating historical arrivals, trend components, and predictive confidence intervals.",
      },
      linkLabel: "View case study",
    },
    {
      id: "crop-yield",
      name: "Crop Yield Prediction & Recommendation",
      domain: "github.com",
      href: "https://github.com/Rotha-101",
      featured: false,
      description:
        "Machine learning models for agricultural crop yield prediction using environmental, soil, and weather features, paired with a crop recommendation engine.",
      role: "Data Analyst & ML Engineer — cleaned agricultural datasets, engineered soil and meteorological features, trained Random Forest and XGBoost models, and evaluated via R², MAE, and RMSE.",
      stack: ["XGBoost", "Random Forest", "Feature Engineering", "Pandas", "Scikit-Learn", "RMSE"],
      screenshot: {
        src: cropYieldCover,
        alt: "Agricultural analytics interface highlighting predictive harvest models, feature weights, and crop ranking metrics.",
      },
      linkLabel: "View model pipeline",
    },
    {
      id: "hotel-reservation-db",
      name: "Hotel Reservation System Database",
      domain: "github.com",
      href: "https://github.com/Rotha-101",
      featured: false,
      description:
        "Relational database for hotel operations covering room booking, guest management, staff scheduling, and payment confirmation workflows with ERD and normalized schemas.",
      role: "Database Designer & Developer — architected ER diagrams, established 3NF normalized relational schemas across core entities, enforced integrity constraints, and optimized SQL workflows.",
      stack: ["MySQL", "SQL Queries", "ERD Design", "Relational Modeling", "Database Normalization"],
      screenshot: {
        src: hotelDbCover,
        alt: "Relational database management console outlining entity-relationship structures, foreign keys, and table normalization.",
      },
      linkLabel: "View database schema",
    },
    {
      id: "ess-data-visualization",
      name: "ESS Data Visualization",
      domain: "github.com",
      href: "https://github.com/Rotha-101/ESS-TOOL-V3",
      featured: false,
      description:
        "Interactive energy storage telemetry visualization and validation toolbox featuring multi-plant distribution charts, file validation debugging, cycle calculations, and daily performance graphs.",
      role: "Data Engineer & Visualization Architect — built multi-plant battery telemetry pipelines, automated Excel validation inspection, cycle-counting calculations, and MATLAB/report export workflows.",
      stack: [
        "Python",
        "TypeScript",
        "BESS Telemetry",
        "SCADA Analytics",
        "Data Visualization",
        "Excel Pipelines",
      ],
      screenshot: {
        src: bessTrackerCover,
        alt: "EMS Toolbox platform displaying plant status KPIs, distribution donut charts, data quality score, and Excel validation preview table.",
      },
      linkLabel: "View repository",
    },
  ],
} as const satisfies WorkContent;
