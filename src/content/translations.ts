export type Locale = "en" | "km";

export interface Translations {
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly switcher: {
    readonly ariaLabel: string;
    readonly en: string;
    readonly km: string;
    readonly switchToEn: string;
    readonly switchToKm: string;
  };
  readonly nav: {
    readonly wordmark: string;
    readonly landmarkLabel: string;
    readonly services: string;
    readonly work: string;
    readonly about: string;
    readonly experience: string;
    readonly testimonials: string;
    readonly cv: string;
    readonly cta: string;
    readonly menuOpenLabel: string;
    readonly menuCloseLabel: string;
    readonly menuTitle: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly headlineLead: string;
    readonly headlineClaim: string;
    readonly subhead: string;
    readonly primary: string;
    readonly secondary: string;
    readonly location: string;
    readonly availability: string;
    readonly portraitAlt: string;
    readonly terminal: {
      readonly title: string;
      readonly statusValue: string;
      readonly locationValue: string;
      readonly opportunitiesValue: string;
    };
  };
  readonly trustBar: {
    readonly intro: string;
  };
  readonly capabilities: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly items: Record<
      string,
      {
        readonly title: string;
        readonly body: string;
      }
    >;
  };
  readonly work: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly viewProject: string;
    readonly projects: Record<
      string,
      {
        readonly name: string;
        readonly role: string;
        readonly description: string;
      }
    >;
  };
  readonly about: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly photoAlt: string;
    readonly paragraph1: string;
    readonly paragraph2: string;
    readonly paragraph3: string;
    readonly paragraph4?: string;
    readonly quickBitsLead: string;
    readonly quickBits: readonly string[];
    readonly closing: string;
  };
  readonly tech: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly groups: Record<
      string,
      {
        readonly title: string;
        readonly descriptor: string;
      }
    >;
  };
  readonly experience: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly present: string;
    readonly roles: Record<
      string,
      {
        readonly position: string;
        readonly bullets: readonly string[];
      }
    >;
  };
  readonly testimonials: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly items: Record<
      string,
      {
        readonly title: string;
        readonly quote: string;
      }
    >;
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly items: Record<
      string,
      {
        readonly question: string;
        readonly answer: string;
      }
    >;
  };
  readonly cta: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subhead: string;
    readonly primary: string;
    readonly secondary: string;
    readonly contactsLead: string;
    readonly emailLabel: string;
    readonly phoneLabel: string;
    readonly copyEmail: string;
    readonly copyPhone: string;
    readonly copied: string;
  };
  readonly footer: {
    readonly landmarkLabel: string;
    readonly tagline: string;
    readonly location: string;
    readonly sectionsHeading: string;
    readonly connectHeading: string;
    readonly resourcesHeading: string;
    readonly links: {
      readonly services: string;
      readonly work: string;
      readonly about: string;
      readonly tools: string;
      readonly experience: string;
      readonly testimonials: string;
      readonly faq: string;
      readonly contact: string;
      readonly email: string;
      readonly phone: string;
      readonly cv: string;
      readonly llms: string;
    };
    readonly copyright: {
      readonly prefix: string;
      readonly credit: string;
    };
  };
  readonly notFound: {
    readonly title: string;
    readonly heading: string;
    readonly body: string;
    readonly link: string;
  };
  readonly errorPage: {
    readonly title: string;
    readonly heading: string;
    readonly body: string;
    readonly retryLabel: string;
    readonly link: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    meta: {
      title: "Chea Rotha — Data Scientist & Machine Learning Engineer in Phnom Penh, Cambodia",
      description:
        "Data Scientist and ML Engineer from the Institute of Technology of Cambodia (Applied Mathematics & Statistics). Specialized in BESS time-series data analysis, hybrid economic forecasting, and predictive ML systems.",
      keywords: [
        "Chea Rotha",
        "Data Scientist",
        "Machine Learning Engineer",
        "Applied Mathematics and Statistics",
        "Time Series Forecasting",
        "BESS Data Analysis",
        "SCADA Analytics",
        "XGBoost",
        "LSTM",
        "Python",
        "Institute of Technology of Cambodia",
        "Phnom Penh",
        "Cambodia",
      ],
    },
    switcher: {
      ariaLabel: "Language selection / ជម្រើសភាសា",
      en: "EN",
      km: "ខ្មែរ",
      switchToEn: "Switch to English",
      switchToKm: "ប្តូរទៅជាភាសាខ្មែរ",
    },
    nav: {
      wordmark: "chearotha",
      landmarkLabel: "Main",
      services: "Services",
      work: "Work",
      about: "About",
      experience: "Experience",
      testimonials: "References",
      cv: "Download CV",
      cta: "Contact",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      menuTitle: "Navigation menu",
    },
    hero: {
      eyebrow: "Applied Mathematics · BESS Data Governance · Predictive ML",
      headlineLead: "Chea Rotha",
      headlineClaim: "Applied Mathematics & Energy Storage Intelligence",
      subhead:
        "Applied Mathematics & Statistics graduate from the Institute of Technology of Cambodia (ITC). Directing SCADA telemetry, automated power dispatch (Delta = 0), and hybrid forecasting across 2,160+ MWh of national battery storage.",
      primary: "Explore Systems & Work",
      secondary: "Direct Inquiries",
      location: "Toul Kork, Phnom Penh, Cambodia",
      availability: "EDC 99.8% Availability SLA · 2,160+ MWh Fleet Active",
      portraitAlt: "Chea Rotha, Data Scientist and Machine Learning Engineer.",
      terminal: {
        title: "rotha@dev",
        statusValue: "BESS Data Analysis @ SchniecTech",
        locationValue: "Phnom Penh · UTC+7",
        opportunitiesValue: "Open to Data Science & ML roles",
      },
    },
    trustBar: {
      intro: "Organizations & institutions I've worked and trained with",
    },
    capabilities: {
      eyebrow: "Core Engineering Focus",
      heading: "Applied Systems & Predictive Domains",
      subhead:
        "From sub-second SCADA power dispatch across 2,160+ MWh of national grid storage to macroeconomic state-space forecasting.",
      items: {
        "bess-analytics": {
          title: "Utility-Scale BESS & SCADA Telemetry",
          body: "Real-time ingestion and validation across 6 national high-voltage substations. Automated Delta = 0 active/reactive power dispatch verification, frequency ramp compliance, and cell-level thermal runaway monitoring preventing EDC grid penalties.",
        },
        "ml-forecasting": {
          title: "Hybrid Econometric & Time-Series Modeling",
          body: "Architecting multi-stage forecasting engines for the Ministry of Planning, fusing SARIMAX state-space methods with LSTM and XGBoost residual learners. Engineered for structural break resilience and macroeconomic inflation projection.",
        },
        "soh-modeling": {
          title: "Battery Degradation & State-of-Health (SOH)",
          body: "Long-term capacity fade modeling across 2,160+ MWh lithium iron phosphate (LFP) installations. Combining drone infrared thermography scans, internal resistance estimators, and cycle-count tracking to ensure guaranteed 99.8% asset availability.",
        },
        "predictive-ml": {
          title: "Production MLOps & Operational Synergy",
          body: "Bridging Control Rooms (OPS), Maintenance (CMO), Logistics (GAO), and Executive Briefings (PAC). Sub-second streaming data pipelines, automated Telegram operational bots, and automated 7:00 AM CEO intelligence briefs.",
        },
      },
    },
    work: {
      eyebrow: "Work",
      heading: "Selected projects & case studies.",
      subhead:
        "Predictive machine learning pipelines, econometric time-series forecasting, and relational database systems.",
      viewProject: "Visit project",
      projects: {
        "swg-dispatch-ems": {
          name: "SWG Dispatch EMS",
          role: "Full-Stack Data Engineer & System Architect — built real-time power dispatch monitoring, switchgear and BESS telemetry coordination, and operational dashboards.",
          description:
            "Intelligent Energy Management System module designed to monitor, control, and optimize power dispatch operations in real time across switchgear, BESS, and SCADA.",
        },
        "bess-tracker": {
          name: "Schneitec BESS Tracker Platform",
          role: "Full-Stack Data Engineer & System Architect — built high-frequency telemetry parsers, daily SOC cycle analysis, and real-time degradation tracking dashboards.",
          description:
            "Industrial battery energy storage analytics platform with SCADA telemetry ingestion, real-time SOC monitoring, and automated daily operation reporting.",
        },
        "laptop-price": {
          name: "Laptop Price Prediction",
          role: "Data Analyst & Model Developer — scraped and cleaned dataset, performed EDA, engineered features, and evaluated Linear Regression, Random Forest, and Support Vector Regressor (SVR).",
          description:
            "End-to-end regression pipeline for predicting laptop market valuation based on hardware specifications, web-scraped features, and statistical model tuning.",
        },
        "tourism-forecasting": {
          name: "Forecasting Tourism in Cambodia",
          role: "Data Analyst & Time Series Forecaster — collected and preprocessed longitudinal data, benchmarked ARIMA, SARIMA, Prophet, and LSTM architectures, and evaluated with MSE and residual diagnostics.",
          description:
            "Time series modeling and decomposition to analyze seasonal visitor patterns, evaluate post-COVID-19 recovery trends, and forecast tourism inflows.",
        },
        "crop-yield": {
          name: "Crop Yield Prediction & Recommendation",
          role: "Data Analyst & ML Engineer — cleaned agricultural datasets, engineered soil and meteorological features, trained Random Forest and XGBoost models, and evaluated via R², MAE, and RMSE.",
          description:
            "Agricultural intelligence platform using ensemble machine learning to predict crop harvest yields from environmental metrics and recommend optimal crops.",
        },
        "hotel-reservation-db": {
          name: "Hotel Reservation System Database",
          role: "Database Designer & Developer — architected ER diagrams, established 3NF normalized relational schemas across 6 core entities, enforced integrity constraints, and optimized SQL workflows.",
          description:
            "Complete relational database architecture designed to manage hotel bookings, guest records, room allocation, service billing, and staff scheduling.",
        },
      },
    },
    about: {
      eyebrow: "About",
      heading: "From Applied Mathematics to high-impact ML systems.",
      photoAlt:
        "Chea Rotha, Data Scientist and Machine Learning Engineer, graduate of the Institute of Technology of Cambodia.",
      paragraph1:
        "I am an innovative Data Scientist and Machine Learning Engineer with over two years of experience and a strong academic foundation in Applied Mathematics and Statistics. I graduated with an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC) in 2025, where my thesis was dedicated to the analysis and forecasting of inflation in Cambodia.",
      paragraph2:
        "Currently at SchniecTech Group, I work as a Battery Energy Storage System (BESS) Engineer in Data Analysis. I analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms, building real-time monitoring dashboards, detecting grid instability patterns, and optimizing battery charge/discharge cycles.",
      paragraph3:
        "Previously, as an Associate Data Scientist at the Ministry of Planning, I developed a hybrid macroeconomic forecasting model combining XGBoost, LSTM, and SARIMAX to advance the precision of national economic projections. Before that, at Sunrise Institute, I trained students in practical Python, machine learning algorithms, and interactive business intelligence dashboards.",
      paragraph4:
        "I specialize in the end-to-end engineering of predictive systems: rigorous feature engineering, statistical hypothesis testing, hybrid model architectures, and actionable data storytelling for technical and leadership stakeholders.",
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
    },
    tech: {
      eyebrow: "Tools",
      heading: "The tools I work with.",
      subhead:
        "Modern machine learning frameworks, time-series tooling, data engineering pipelines, and analytical engines.",
      groups: {
        "ide-editors": {
          title: "IDE & Editors",
          descriptor:
            "Developer environments, AI-augmented editors, and computational notebooks.",
        },
        "programming-ml": {
          title: "Programming & Machine Learning",
          descriptor:
            "Predictive algorithms, deep learning, statistical modeling, and analytical engines.",
        },
        "databases-storage": {
          title: "Databases & Storage",
          descriptor:
            "Relational database management, querying engines, and schema architectures.",
        },
        "ml-ai": {
          title: "Machine learning & AI",
          descriptor: "Predictive algorithms, deep learning, and statistical modeling.",
        },
        "data-bi": {
          title: "Data & visualization",
          descriptor: "Data processing, relational stores, and interactive dashboards.",
        },
        "analytics-infra": {
          title: "Analytics & deployment",
          descriptor: "Scientific computation, containerization, and data reproducibility.",
        },
      },
    },
    experience: {
      eyebrow: "Experience",
      heading: "Applied science in real-world systems.",
      subhead:
        "From training future analysts to forecasting national economic indicators and analyzing utility-scale battery storage telemetry.",
      present: "Present",
      roles: {
        schniectech: {
          position: "BESS Engineer, Data Analysis",
          bullets: [
            "Analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms.",
            "Build and maintain interactive dashboards for real-time monitoring of grid and plant performance, correlating frequency with dispatch behavior.",
            "Monitor battery State of Charge (SOC), optimize charge/discharge cycles, align NCC dispatch commands, and detect power fluctuations and system faults.",
          ],
        },
        "ministry-of-planning": {
          position: "Associate Data Scientist",
          bullets: [
            "Developed a hybrid inflation forecasting model (XGBoost + LSTM + SARIMAX), improving accuracy of national economic projections.",
            "Engineered end-to-end data pipelines for macroeconomic indicators, including statistical cleaning, feature engineering, and stationarity testing.",
            "Analyzed global commodities (oil, gold) and domestic drivers, producing interactive dashboards and reports to support economic planning.",
          ],
        },
        "sunrise-institute": {
          position: "Instructor – Data Science",
          bullets: [
            "Taught exploratory data analysis (EDA), statistics, machine learning, forecasting, and data visualization using Python and Power BI.",
            "Guided students in building dashboards, performing analytical modeling, and deriving actionable insights from real-world datasets.",
            "Designed hands-on exercises and mini-projects to strengthen analytical problem solving, data storytelling, and production coding skills.",
          ],
        },
      },
    },
    testimonials: {
      eyebrow: "References",
      heading: "Academic & technical endorsements.",
      subhead:
        "From faculty leadership and instructors at the Institute of Technology of Cambodia.",
      items: {
        "phauk-sokkhey": {
          title: "Deputy Head of AMS & Head of Master Program in Data Science, ITC",
          quote:
            "Rotha combines rigorous mathematical thinking with practical data science execution. His engineering research in hybrid time-series forecasting demonstrates exceptional analytical and predictive modeling depth.",
        },
        "pakrina-long": {
          title: "IT Lecturer in Data Science, Institute of Technology of Cambodia",
          quote:
            "A highly capable Data Scientist and ML Engineer with proven expertise across end-to-end predictive systems, relational database architecture, and complex analytical workflows.",
        },
      },
    },
    faq: {
      eyebrow: "Technical & Methodological Notes",
      heading: "Engineering questions & domain rigor.",
      subhead: "Direct answers on real-time SCADA telemetry, automated Delta = 0 power balancing, and econometric state-space modeling.",
      items: {
        roles: {
          question: "What kind of role are you looking for?",
          answer:
            "Data Scientist, Machine Learning Engineer, or Time-Series Data Analyst positions. I am especially interested in predictive modeling, renewable energy/BESS telemetry analysis, and econometric forecasting.",
        },
        "academic-background": {
          question: "What is your academic foundation?",
          answer:
            "I hold an Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC, 2020–2025), majoring in Applied Mathematics and Statistics. My engineering thesis centered on the analysis and forecasting of inflation in Cambodia.",
        },
        "bess-experience": {
          question: "What experience do you have with BESS and time-series data?",
          answer:
            "At SchniecTech Group, I analyze high-frequency telemetry (Active Power, Grid Frequency, SOC, Voltage) from EMS and SCADA platforms, detecting grid instability patterns, optimizing battery cycling, and building real-time operational dashboards.",
        },
        "ml-frameworks": {
          question: "Which machine learning frameworks and tools do you use?",
          answer:
            "Python is my primary language, with Scikit-Learn, TensorFlow, XGBoost, and SVR for predictive modeling; ARIMA, SARIMA, Prophet, and LSTM for time-series forecasting; and Pandas, NumPy, Matplotlib, and Power BI for data analytics.",
        },
        databases: {
          question: "Can you design databases and data pipelines?",
          answer:
            "Yes. I have solid experience designing normalized relational databases (MySQL, PostgreSQL, SQLite) with formal ERDs, as well as engineering end-to-end data cleaning, feature engineering, and stationarity testing pipelines.",
        },
        languages: {
          question: "Which languages do you speak?",
          answer:
            "Khmer is my native language, English is fluent (studied at Aii Language Center, 2019–2022), and I have basic knowledge of French.",
        },
        "contact-availability": {
          question: "Are you available, and how do we connect?",
          answer:
            "Yes, I am actively available for full-time opportunities. You can email me at chearotha.itc.edu@gmail.com or call +855 97 4865 856 to discuss roles or request full references.",
        },
      },
    },
    cta: {
      eyebrow: "Contact",
      heading: "Looking for a Data Scientist or ML Engineer?",
      subhead:
        "Tell me about your team, project, or data challenge. I'll reply promptly with my full CV, references, and technical case studies.",
      primary: "Email me",
      secondary: "Download CV",
      contactsLead: "You can also reach me directly:",
      emailLabel: "Email",
      phoneLabel: "Phone",
      copyEmail: "Copy email address",
      copyPhone: "Copy phone number",
      copied: "Copied!",
    },
    footer: {
      landmarkLabel: "Site footer",
      tagline: "Data Scientist & ML Engineer — predictive systems and time-series analytics.",
      location: "Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)",
      sectionsHeading: "Sections",
      connectHeading: "Connect",
      resourcesHeading: "Resources",
      links: {
        services: "Services",
        work: "Work",
        about: "About",
        tools: "Tools",
        experience: "Experience",
        testimonials: "References",
        faq: "FAQ",
        contact: "Contact",
        email: "Email",
        phone: "Phone",
        cv: "Download CV",
        llms: "llms.txt",
      },
      copyright: {
        prefix: "Built with Next.js & PostgreSQL in Phnom Penh, Cambodia.",
        credit: "Chea Rotha",
      },
    },
    notFound: {
      title: "Page not found",
      heading: "That page doesn't exist.",
      body: "The whole site lives on a single page, so there is not much to get lost in. The link below takes you back to it.",
      link: "Back to the homepage",
    },
    errorPage: {
      title: "Something went wrong",
      heading: "Something went wrong.",
      body: "An unexpected error stopped this page from rendering. Trying again usually fixes it. If it keeps happening, email chearotha.itc.edu@gmail.com.",
      retryLabel: "Try again",
      link: "Back to the homepage",
    },
  },
  km: {
    meta: {
      title: "ជា រដ្ឋា — វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning នៅរាជធានីភ្នំពេញ កម្ពុជា",
      description:
        "វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning បញ្ចប់ការសិក្សាពីវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC) ឯកទេសគណិតវិទ្យាអនុវត្ត និងស្ថិតិ។ ជំនាញវិភាគទិន្នន័យប្រព័ន្ធ BESS ការព្យាករណ៍សេដ្ឋកិច្ច និងប្រព័ន្ធ ML។",
      keywords: [
        "ជា រដ្ឋា",
        "Chea Rotha",
        "វិស្វករទិន្នន័យ",
        "Machine Learning",
        "គណិតវិទ្យាអនុវត្ត",
        "ស្ថិតិ",
        "ការព្យាករណ៍ស៊េរីពេលវេលា",
        "ការវិភាគទិន្នន័យ BESS",
        "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា",
        "រាជធានីភ្នំពេញ",
        "កម្ពុជា",
      ],
    },
    switcher: {
      ariaLabel: "ជម្រើសភាសា / Language selection",
      en: "EN",
      km: "ខ្មែរ",
      switchToEn: "ប្តូរទៅជាភាសាអង់គ្លេស",
      switchToKm: "ប្តូរទៅជាភាសាខ្មែរ",
    },
    nav: {
      wordmark: "chearotha",
      landmarkLabel: "មាតិកាចម្បង",
      services: "សេវាកម្ម",
      work: "គម្រោង",
      about: "អំពីខ្ញុំ",
      experience: "បទពិសោធន៍",
      testimonials: "ឯកសារយោង",
      cv: "ទាញយក CV",
      cta: "ទាក់ទងមកខ្ញុំ",
      menuOpenLabel: "បើកបញ្ជីម៉ឺនុយ",
      menuCloseLabel: "បិទបញ្ជីម៉ឺនុយ",
      menuTitle: "បញ្ជីរុករក",
    },
    hero: {
      eyebrow: "គណិតវិទ្យាអនុវត្ត · ការគ្រប់គ្រងទិន្នន័យ BESS · គំរូទស្សន៍ទាយ ML",
      headlineLead: "ជា រដ្ឋា",
      headlineClaim: "គណិតវិទ្យាអនុវត្ត & ប្រព័ន្ធផ្ទុកថាមពលអគ្គិសនីឆ្លាតវៃ",
      subhead:
        "បញ្ចប់ការសិក្សាថ្នាក់វិស្វករផ្នែកគណិតវិទ្យាអនុវត្ត និងស្ថិតិពីវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC)។ ដឹកនាំការវិភាគ SCADA telemetry, ការត្រួតពិនិត្យការបញ្ជូនថាមពល (Δ = 0) និងគំរូទស្សន៍ទាយសេដ្ឋកិច្ចកម្រិតជាតិលើប្រព័ន្ធ BESS ២,១៦០+ MWh។",
      primary: "មើលប្រព័ន្ធវិស្វកម្ម & គម្រោង",
      secondary: "ទំនាក់ទំនងផ្ទាល់",
      location: "ទួលគោក, រាជធានីភ្នំពេញ, កម្ពុជា",
      availability: "កិច្ចសន្យា EDC 99.8% Uptime · កងនាវា ២,១៦០+ MWh សកម្ម",
      portraitAlt: "ជា រដ្ឋា — វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning។",
      terminal: {
        title: "rotha@dev",
        statusValue: "BESS Data Analysis @ SchniecTech",
        locationValue: "ភ្នំពេញ · UTC+7",
        opportunitiesValue: "បើកទទួលការងារ Data Science & ML",
      },
    },
    trustBar: {
      intro: "ស្ថាប័ន និងអង្គភាពដែលខ្ញុំបានធ្វើការ និងទទួលការបណ្តុះបណ្តាល",
    },
    capabilities: {
      eyebrow: "ផ្នែកវិស្វកម្មស្នូល",
      heading: "ប្រព័ន្ធវិស្វកម្មអនុវត្ត & ដែនទស្សន៍ទាយ",
      subhead:
        "ចាប់ពីការបញ្ជូនថាមពល SCADA កម្រិតជាតិ ២,១៦០+ MWh រហូតដល់គំរូទស្សន៍ទាយសេដ្ឋកិច្ចម៉ាក្រូកម្រិតខ្ពស់។",
      items: {
        "bess-analytics": {
          title: "ប្រព័ន្ធ BESS & SCADA Telemetry កម្រិតជាតិ",
          body: "ការគ្រប់គ្រង និងត្រួតពិនិត្យទិន្នន័យ Telemetry ភ្លាមៗលើអនុស្ថានីយ៍តង់ស្យុងខ្ពស់ចំនួន ៦។ កូដស្វ័យប្រវត្តផ្ទៀងផ្ទាត់ការបញ្ជូនថាមពល Delta = 0 ការធានាអនុលោមភាពប្រេកង់ និងការតាមដានសីតុណ្ហភាពការពារការពិន័យពី EDC។",
        },
        "ml-forecasting": {
          title: "គំរូព្យាករណ៍សេដ្ឋកិច្ចម៉ាក្រូ & ស៊េរីពេលវេលា",
          body: "រចនាប្រព័ន្ធព្យាករណ៍កូនកាត់ពហុដំណាក់កាលជូនក្រសួងផែនការ ដោយរួមបញ្ចូលគ្នារវាង SARIMAX ជាមួយ LSTM និង XGBoost។ បង្កើតឡើងដើម្បីធន់នឹងបម្រែបម្រួលសេដ្ឋកិច្ច និងព្យាករណ៍អតិផរណាជាតិ។",
        },
        "soh-modeling": {
          title: "ការវិភាគការធ្លាក់ចុះគុណភាពថ្ម & State-of-Health",
          body: "ការបង្កើតគំរូវាយតម្លៃការថយចុះសមត្ថភាពថ្មលើកងនាវា LFP ២,១៦០+ MWh។ រួមបញ្ចូលការស្កេនកម្ដៅដោយដ្រូន ការគណនាភាពធន់ខាងក្នុង និងការតាមដានវដ្តសាកដើម្បីធានា Uptime ៩៩.៨%។",
        },
        "predictive-ml": {
          title: "Production MLOps & សហការប្រតិបត្តិការ ៤ ការិយាល័យ",
          body: "តភ្ជាប់ការិយាល័យបញ្ជា (OPS), ជួសជុល (CMO), ភស្តុភារ (GAO), និងសេចក្តីរាយការណ៍ថ្នាក់ដឹកនាំ (PAC) ជាមួយប្រព័ន្ធទិន្នន័យ Streaming, Telegram Bots និងរបាយការណ៍សង្ខេបម៉ោង ៧:០០ ព្រឹក។",
        },
      },
    },
    work: {
      eyebrow: "គម្រោង",
      heading: "គម្រោង និងករណីសិក្សាដែលបានជ្រើសរើស។",
      subhead:
        "ប្រព័ន្ធ Machine Learning បែបទស្សន៍ទាយ ការព្យាករណ៍ស៊េរីពេលវេលាសេដ្ឋកិច្ច និងប្រព័ន្ធមូលដ្ឋានទិន្នន័យ Relational Database។",
      viewProject: "មើលគម្រោង",
      projects: {
        "swg-dispatch-ems": {
          name: "SWG Dispatch EMS",
          role: "Full-Stack Data Engineer & System Architect — អភិវឌ្ឍប្រព័ន្ធត្រួតពិនិត្យការបញ្ជូនថាមពលក្នុងពេលវេលាជាក់ស្តែង សម្របសម្រួល Telemetry រវាង Switchgear និង BESS។",
          description:
            "ម៉ូឌុលប្រព័ន្ធគ្រប់គ្រងថាមពលវៃឆ្លាត (EMS) សម្រាប់តាមដាន ត្រួតពិនិត្យ និងបង្កើនប្រសិទ្ធភាពនៃការបញ្ជូនថាមពលឆ្លងកាត់ Switchgear, BESS និង SCADA។",
        },
        "bess-tracker": {
          name: "Schneitec BESS Tracker Platform",
          role: "Full-Stack Data Engineer & System Architect — បង្កើតប្រព័ន្ធទាញយកទិន្នន័យ Telemetry ប្រេកង់ខ្ពស់ វិភាគវដ្ត SOC ប្រចាំថ្ងៃ និងផ្ទាំងគ្រប់គ្រងការថយចុះគុណភាពថ្ម។",
          description:
            "ប្រព័ន្ធវិភាគទិន្នន័យស្តុកថាមពលថ្មឧស្សាហកម្ម BESS ជាមួយការភ្ជាប់ទិន្នន័យ SCADA តាមដានកម្រិតបន្ទុក SOC ភ្លាមៗ និងរបាយការណ៍ស្វ័យប្រវត្ត។",
        },
        "laptop-price": {
          name: "Laptop Price Prediction",
          role: "Data Analyst & Model Developer — ប្រមូលនិងសម្អាតទិន្នន័យ ធ្វើ EDA បង្កើត Features និងវាយតម្លៃម៉ូដែល Linear Regression, Random Forest និង SVR។",
          description:
            "ប្រព័ន្ធ Regression ពេញលេញសម្រាប់ទស្សន៍ទាយតម្លៃទីផ្សារកុំព្យូទ័រយួរដៃ ដោយផ្អែកលើលក្ខណៈបច្ចេកទេស និងការកែសម្រួលប៉ារ៉ាម៉ែត្រស្ថិតិ។",
        },
        "tourism-forecasting": {
          name: "Forecasting Tourism in Cambodia",
          role: "Data Analyst & Time Series Forecaster — ប្រមូលទិន្នន័យទេសចរណ៍ ធ្វើតេស្តប្រៀបធៀប ARIMA, SARIMA, Prophet និង LSTM និងវាយតម្លៃដោយប្រើ MSE។",
          description:
            "ការកសាងម៉ូដែល Time Series ដើម្បីវិភាគលំនាំភ្ញៀវទេសចរតាមរដូវកាល និន្នាការងើបឡើងវិញក្រោយកូវីដ-១៩ និងព្យាករណ៍កំណើនទេសចរណ៍។",
        },
        "crop-yield": {
          name: "Crop Yield Prediction & Recommendation",
          role: "Data Analyst & ML Engineer — សម្អាតទិន្នន័យកសិកម្ម បង្កើត Features ដីនិងអាកាសធាតុ បង្វឹកម៉ូដែល Random Forest និង XGBoost និងវាយតម្លៃតាមរយៈ R², MAE, RMSE។",
          description:
            "ប្រព័ន្ធឆ្លាតវៃកសិកម្មប្រើប្រាស់ Ensemble Machine Learning ដើម្បីទស្សន៍ទាយទិន្នផលដំណាំ និងផ្តល់អនុសាសន៍ជ្រើសរើសដំណាំសមស្រប។",
        },
        "hotel-reservation-db": {
          name: "Hotel Reservation System Database",
          role: "Database Designer & Developer — រចនាដ្យាក្រាម ERD បង្កើត Relational Schemas កម្រិត 3NF លើ 6 អង្គភាពចម្បង និងគ្រប់គ្រង SQL Workflows។",
          description:
            "ស្ថាបត្យកម្មមូលដ្ឋានទិន្នន័យពេញលេញសម្រាប់គ្រប់គ្រងការកក់បន្ទប់ ព័ត៌មានភ្ញៀវ ការចាត់ចែងបន្ទប់ ការចេញវិក្កយបត្រ និងកាលវិភាគបុគ្គលិក។",
        },
      },
    },
    about: {
      eyebrow: "អំពីខ្ញុំ",
      heading: "ពីគណិតវិទ្យាអនុវត្ត ទៅកាន់ប្រព័ន្ធ ML ជាក់ស្តែង។",
      photoAlt: "ជា រដ្ឋា — វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning បញ្ចប់ការសិក្សាពី ITC។",
      paragraph1:
        "ខ្ញុំជាវិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង Machine Learning ដែលមានបទពិសោធន៍ជាង ២ ឆ្នាំ និងមានមូលដ្ឋានគ្រឹះរឹងមាំផ្នែកគណិតវិទ្យាអនុវត្ត និងស្ថិតិ។ ខ្ញុំបានបញ្ចប់សញ្ញាបត្រវិស្វករផ្នែកវិទ្យាសាស្ត្រទិន្នន័យពីវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC) ក្នុងឆ្នាំ ២០២៥ ដែលសារណាបញ្ចប់ការសិក្សារបស់ខ្ញុំផ្តោតលើការវិភាគ និងការព្យាករណ៍អតិផរណានៅកម្ពុជា។",
      paragraph2:
        "បច្ចុប្បន្ននៅ SchniecTech Group ខ្ញុំបម្រើការជាវិស្វករ BESS ផ្នែកវិភាគទិន្នន័យ។ ខ្ញុំវិភាគទិន្នន័យ Telemetry ប្រេកង់ខ្ពស់ (Active Power, Frequency, SOC, Voltage) ពីប្រព័ន្ធ EMS និង SCADA បង្កើត Dashboards តាមដានពេលវេលាជាក់ស្តែង និងបង្កើនប្រសិទ្ធភាពវដ្តសាក/បញ្ចេញថាមពលថ្ម។",
      paragraph3:
        "កាលពីមុន នៅក្រសួងផែនការ ខ្ញុំបានអភិវឌ្ឍម៉ូដែលព្យាករណ៍អតិផរណាកូនកាត់ (XGBoost + LSTM + SARIMAX) ដើម្បីបង្កើនភាពសុក្រឹតនៃការព្យាករណ៍សេដ្ឋកិច្ចជាតិ។ នៅវិទ្យាស្ថាន Sunrise ខ្ញុំបានបង្រៀននិស្សិតលើការវិភាគទិន្នន័យ Python, ក្បួនដោះស្រាយ Machine Learning និង Power BI Dashboards។",
      paragraph4:
        "ខ្ញុំមានជំនាញក្នុងការអភិវឌ្ឍប្រព័ន្ធទស្សន៍ទាយពេញលេញ៖ ចាប់ពី Feature Engineering ការធ្វើតេស្តស្ថិតិ ការបង្កើតស្ថាបត្យកម្មម៉ូដែលកូនកាត់ រហូតដល់ការបកស្រាយទិន្នន័យជូនថ្នាក់ដឹកនាំ។",
      quickBitsLead: "ព័ត៌មានសង្ខេបមួយចំនួន៖",
      quickBits: [
        "សញ្ញាបត្រវិស្វករវិទ្យាសាស្ត្រទិន្នន័យ (គណិតវិទ្យាអនុវត្ត & ស្ថិតិ) ITC (២០២៥)",
        "សារណាបញ្ចប់ការសិក្សា៖ ការវិភាគ និងការព្យាករណ៍អតិផរណានៅកម្ពុជា",
        "ការវិភាគទិន្នន័យ BESS & SCADA នៅ SchniecTech",
        "ម៉ូដែលកូនកាត់៖ XGBoost + LSTM + SARIMAX",
        "ភាសា៖ ភាសាខ្មែរ (ភាសាកំណើត), អង់គ្លេស (ស្ទាត់ជំនាញ), បារាំង (កម្រិតដំបូង)",
        "រស់នៅខណ្ឌទួលគោក រាជធានីភ្នំពេញ កម្ពុជា",
      ],
      closing:
        "ខ្ញុំបើកទទួលឱកាសការងារ Data Science និង Machine Learning ដែលខ្ញុំអាចប្រើប្រាស់ម៉ូដែលទស្សន៍ទាយដោះស្រាយបញ្ហាជាក់ស្តែង។ រីករាយក្នុងការសន្ទនាជាមួយលោកអ្នក។",
    },
    tech: {
      eyebrow: "ឧបករណ៍ និងបច្ចេកវិទ្យា",
      heading: "ឧបករណ៍បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់។",
      subhead:
        "ក្របខ័ណ្ឌ Machine Learning ទំនើប ឧបករណ៍ព្យាករណ៍ស៊េរីពេលវេលា ប្រព័ន្ធ Data Engineering និងម៉ាស៊ីនវិភាគទិន្នន័យ។",
      groups: {
        "ide-editors": {
          title: "IDE & Editors",
          descriptor:
            "កម្មវិធីអភិវឌ្ឍន៍កូដ កម្មវិធីនិពន្ធជំនួយដោយ AI និង Computational Notebooks។",
        },
        "programming-ml": {
          title: "Programming & Machine Learning",
          descriptor:
            "ក្បួនដោះស្រាយទស្សន៍ទាយ Deep Learning ម៉ូដែលស្ថិតិ និងម៉ាស៊ីនវិភាគទិន្នន័យ។",
        },
        "databases-storage": {
          title: "Databases & Storage",
          descriptor:
            "ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ Relational ម៉ាស៊ីន Query និងស្ថាបត្យកម្ម Schema។",
        },
        "ml-ai": {
          title: "Machine Learning & AI",
          descriptor: "ក្បួនដោះស្រាយទស្សន៍ទាយ Deep Learning និងម៉ូដែលស្ថិតិ។",
        },
        "data-bi": {
          title: "ទិន្នន័យ & ការបង្ហាញទិន្នន័យ",
          descriptor: "ការដំណើរការទិន្នន័យ មូលដ្ឋានទិន្នន័យ Relational និង Dashboards។",
        },
        "analytics-infra": {
          title: "ការវិភាគ & ការដាក់ឱ្យដំណើរការ",
          descriptor: "ការគណនាបែបវិទ្យាសាស្ត្រ Containerization និងភាពអាចផ្ទៀងផ្ទាត់បាន។",
        },
      },
    },
    experience: {
      eyebrow: "បទពិសោធន៍ការងារ",
      heading: "ការអនុវត្តវិទ្យាសាស្ត្រលើប្រព័ន្ធជាក់ស្តែង។",
      subhead:
        "ពីការបណ្តុះបណ្តាលអ្នកវិភាគទិន្នន័យជំនាន់ក្រោយ ដល់ការព្យាករណ៍សូចនាករសេដ្ឋកិច្ចជាតិ និងការវិភាគទិន្នន័យប្រព័ន្ធផ្ទុកថាមពលថ្ម។",
      present: "បច្ចុប្បន្ន",
      roles: {
        schniectech: {
          position: "វិស្វករ BESS ផ្នែកវិភាគទិន្នន័យ",
          bullets: [
            "វិភាគទិន្នន័យ Telemetry ប្រេកង់ខ្ពស់ (Active Power, Frequency, SOC, Voltage, Reactive Power) ពីប្រព័ន្ធ EMS និង SCADA។",
            "បង្កើត និងថែទាំ Dashboards អន្តរកម្មសម្រាប់តាមដានដំណើរការបណ្តាញអគ្គិសនី និងរោងចក្រក្នុងពេលជាក់ស្តែង។",
            "តាមដានស្ថានភាពសាកថ្ម (SOC) បង្កើនប្រសិទ្ធភាពវដ្តសាក/បញ្ចេញ សម្របសម្រួលជាមួយបញ្ជា NCC និងកំណត់ភាពមិនប្រក្រតីនៃថាមពល។",
          ],
        },
        "ministry-of-planning": {
          position: "សហការីវិទ្យាសាស្ត្រទិន្នន័យ (Associate Data Scientist)",
          bullets: [
            "បង្កើតម៉ូដែលព្យាករណ៍អតិផរណាកូនកាត់ (XGBoost + LSTM + SARIMAX) បង្កើនភាពសុក្រឹតនៃការព្យាករណ៍សេដ្ឋកិច្ចជាតិ។",
            "បង្កើត Data Pipelines សម្រាប់សូចនាករសេដ្ឋកិច្ចម៉ាក្រូ រួមទាំងការសម្អាតទិន្នន័យ Feature Engineering និងការធ្វើតេស្តស្ថិតិ។",
            "វិភាគកត្តាសកល (ប្រេង មាស) និងកត្តាក្នុងស្រុកដែលជះឥទ្ធិពលលើអតិផរណា ផលិតរបាយការណ៍ និង Dashboards គាំទ្រការរៀបចំផែនការ។",
          ],
        },
        "sunrise-institute": {
          position: "សាស្ត្រាចារ្យ — វិទ្យាសាស្ត្រទិន្នន័យ",
          bullets: [
            "បង្រៀនមុខវិជ្ជា EDA ស្ថិតិ Machine Learning ការព្យាករណ៍ និងការបង្ហាញទិន្នន័យដោយផ្តោតលើគម្រោងអនុវត្តផ្ទាល់ជាមួយ Python និង Power BI។",
            "ណែនាំសិស្សក្នុងការកសាង Dashboards វិភាគទិន្នន័យ និងទាញយកការយល់ដឹងស៊ីជម្រៅពីទិន្នន័យជាក់ស្តែង។",
            "រៀបចំលំហាត់អនុវត្ត និងគម្រោងខ្នាតតូចដើម្បីពង្រឹងជំនាញដោះស្រាយបញ្ហា ការបកស្រាយទិន្នន័យ និងជំនាញសរសេរកូដ។",
          ],
        },
      },
    },
    testimonials: {
      eyebrow: "ឯកសារយោង និងការវាយតម្លៃ",
      heading: "ការទទួលស្គាល់ផ្នែកសិក្សាធិការ និងបច្ចេកទេស។",
      subhead: "ពីថ្នាក់ដឹកនាំដេប៉ាតឺម៉ង់ និងសាស្ត្រាចារ្យនៅវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា។",
      items: {
        "phauk-sokkhey": {
          title: "អនុប្រធានដេប៉ាតឺម៉ង់ AMS និងប្រធានកម្មវិធីថ្នាក់អនុបណ្ឌិត Data Science, ITC",
          quote:
            "រដ្ឋា រួមបញ្ចូលគ្នានូវការគិតគូរគណិតវិទ្យាយ៉ាងម៉ត់ចត់ជាមួយនឹងការអនុវត្តជាក់ស្តែងលើវិទ្យាសាស្ត្រទិន្នន័យ។ ការស្រាវជ្រាវវិស្វកម្មរបស់គាត់លើការព្យាករណ៍ស៊េរីពេលវេលាកូនកាត់បង្ហាញពីជម្រៅនៃការវិភាគដ៏លេចធ្លោ។",
        },
        "pakrina-long": {
          title: "សាស្ត្រាចារ្យ IT ផ្នែក Data Science, វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា",
          quote:
            "វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង ML ដែលមានសមត្ថភាពខ្ពស់ និងជំនាញច្បាស់លាស់លើការអភិវឌ្ឍប្រព័ន្ធទស្សន៍ទាយ ស្ថាបត្យកម្មមូលដ្ឋានទិន្នន័យ និងដំណើរការការងារវិភាគស្មុគស្មាញ។",
        },
      },
    },
    faq: {
      eyebrow: "កំណត់សម្គាល់បច្ចេកទេស & វិធីសាស្ត្រ",
      heading: "សំណួរបច្ចេកទេសវិស្វកម្ម & ភាពត្រឹមត្រូវគណិតវិទ្យា។",
      subhead: "ចម្លើយលម្អិតអំពីប្រព័ន្ធ SCADA telemetry, ការផ្ទៀងផ្ទាត់ការបញ្ជូនថាមពល Delta = 0 និងគំរូទស្សន៍ទាយសេដ្ឋកិច្ចកម្រិតជាតិ។",
      items: {
        roles: {
          question: "តើលោកអ្នកកំពុងស្វែងរកដែនបច្ចេកវិទ្យា និងតួនាទីប្រភេទណា?",
          answer:
            "តួនាទីជា Data Scientist, Machine Learning Engineer និងវិស្វករវិភាគទិន្នន័យ Telemetry ប្រព័ន្ធស្តុកថាមពល។ ខ្ញុំមានជំនាញឯកទេសលើការវិភាគ SCADA ជាក់ស្តែង ការផ្ទៀងផ្ទាត់ការបញ្ជូនថាមពលស្វ័យប្រវត្ត ការកសាងគំរូគុណភាពថ្ម SOH និងការព្យាករណ៍ស៊េរីពេលវេលាសេដ្ឋកិច្ច។",
        },
        "bess-experience": {
          question: "តើការផ្ទៀងផ្ទាត់ការបញ្ជូនថាមពល Delta = 0 ដំណើរការយ៉ាងដូចម្តេចក្នុងពេលវេលាជាក់ស្តែង?",
          answer:
            "នៅ SchneiTec ESS ម៉ាស៊ីនគណនាការបញ្ជូនថាមពលប្រៀបធៀបតម្លៃ MW ដែលបញ្ជាដោយអគ្គិសនីកម្ពុជា (EDC) ជាមួយទិន្នន័យ Telemetry ជាក់ស្តែងពីអនុស្ថានីយតង់ស្យុងខ្ពស់ទាំង ៦។ លក្ខខណ្ឌសមភាពគណិតវិទ្យាទាមទារឱ្យផលបូកថាមពលបញ្ជូនដកការបញ្ជា EDC ស្មើនឹងសូន្យ (Delta = 0) ដោយគ្មានគម្លាត ដើម្បីបញ្ចៀសការពិន័យកិច្ចសន្យា។",
        },
        "macro-forecasting": {
          question: "តើគំរូកូនកាត់ SARIMAX-LSTM ដោះស្រាយបញ្ហាប្រែប្រួលសេដ្ឋកិច្ចម៉ាក្រូយ៉ាងដូចម្តេច?",
          answer:
            "នៅក្រសួងផែនការ ទិន្នន័យស៊េរីពេលវេលាសេដ្ឋកិច្ចម៉ាក្រូមានទាំងនិន្នាការតាមរដូវកាល និងការប្រែប្រួលភ្លាមៗ។ យើងប្រើប្រាស់ SARIMAX សម្រាប់វិភាគបន្ទាត់សេដ្ឋកិច្ចលីនេអ៊ែរ ហើយបញ្ជូនកំហុសសំណល់ (Residuals) ទៅកាន់បណ្តាញប្រសាទ LSTM និង XGBoost Regression ដើម្បីកាត់បន្ថយកម្រិតលម្អៀង MSE ក្នុងការធ្វើតេស្ត Walk-Forward។",
        },
        "soh-modeling": {
          question: "តើទ្រឹស្តីគណិតវិទ្យាអ្វីខ្លះដែលត្រូវបានប្រើសម្រាប់ប៉ាន់ប្រមាណគុណភាពថ្ម (SOH)?",
          answer:
            "ការតាមដានការថយចុះគុណភាពថ្ម SOH រួមបញ្ចូលគ្នារវាង Coulomb Counting សម្រាប់វាស់ស្ទង់ SOC ភ្លាមៗ និង Recursive Least-Squares សម្រាប់ប៉ាន់ប្រមាណរេស៊ីស្តង់ខាងក្នុងរបស់កោសិកាថ្ម។ ប្រព័ន្ធត្រួតពិនិត្យគម្លាតវ៉ុលកោសិកា កម្តៅពេលបញ្ចូលថាមពល និងកម្រិតបាត់បង់សមត្ថភាព ដើម្បីទប់ស្កាត់ការខូចខាតកោសិកាជាមុន។",
        },
        "academic-background": {
          question: "តើមូលដ្ឋានគ្រឹះការសិក្សារបស់លោកអ្នកលើគណិតវិទ្យាអនុវត្ត & ស្ថិតិយ៉ាងណាដែរ?",
          answer:
            "ខ្ញុំទទួលបានសញ្ញាបត្រវិស្វកររយៈពេល ៥ ឆ្នាំផ្នែកវិទ្យាសាស្ត្រទិន្នន័យពីវិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា (ITC, ២០២០–២០២៥) ឯកទេសគណិតវិទ្យាអនុវត្ត និងស្ថិតិ។ សារណាវិស្វកម្មរបស់ខ្ញុំផ្តោតលើការកសាងម៉ូដែលសេដ្ឋកិច្ចវិមាត្រ Time-Series និងការព្យាករណ៍អតិផរណានៅកម្ពុជា។",
        },
        databases: {
          question: "តើលោកអ្នករចនាស្ថាបត្យកម្មមូលដ្ឋានទិន្នន័យ និងការធានាប្រតិបត្តិការ ACID យ៉ាងដូចម្តេច?",
          answer:
            "ខ្ញុំរចនាមូលដ្ឋានទិន្នន័យ Relational Database ដោយផ្អែកលើទម្រង់ 3NF Normalization មាន Foreign Key ច្បាស់លាស់ Composite Indexes សម្រាប់សំណួរទិន្នន័យ Time-Series និងការធានាប្រតិបត្តិការ ACID លើ PostgreSQL និង Cloudflare D1 ដើម្បីការពារទិន្នន័យបញ្ជូនថាមពលមិនឱ្យបាត់បង់។",
        },
        "contact-availability": {
          question: "តើលោកអ្នកត្រៀមខ្លួនសម្រាប់គម្រោងវិស្វកម្មថ្មីៗដោយរបៀបណា?",
          answer:
            "ខ្ញុំត្រៀមខ្លួនជាស្រេចសម្រាប់ឱកាសការងារពេញម៉ោងជា Data Scientist, Machine Learning Engineer និងវិស្វករវិភាគទិន្នន័យប្រព័ន្ធស្តុកថាមពល។ សូមទាក់ទងមកកាន់ chearotha.itc.edu@gmail.com ឬទូរស័ព្ទ +855 97 4865 856។",
        },
      },
    },
    cta: {
      eyebrow: "ទំនាក់ទំនង",
      heading: "កំពុងស្វែងរក Data Scientist ឬ ML Engineer?",
      subhead:
        "សូមប្រាប់ខ្ញុំអំពីគម្រោង ក្រុមការងារ ឬបញ្ហាប្រឈមទិន្នន័យរបស់លោកអ្នក។ ខ្ញុំនឹងឆ្លើយតបវិញយ៉ាងឆាប់រហ័សជាមួយនឹង CV ពេញលេញ។",
      primary: "ផ្ញើអ៊ីមែលមកខ្ញុំ",
      secondary: "ទាញយក CV",
      contactsLead: "លោកអ្នកក៏អាចទាក់ទងខ្ញុំដោយផ្ទាល់តាមរយៈ៖",
      emailLabel: "អ៊ីមែល",
      phoneLabel: "ទូរស័ព្ទ",
      copyEmail: "ចម្លងអាសយដ្ឋានអ៊ីមែល",
      copyPhone: "ចម្លងលេខទូរស័ព្ទ",
      copied: "បានចម្លង!",
    },
    footer: {
      landmarkLabel: "ផ្នែកបាតគេហទំព័រ",
      tagline: "វិស្វករវិទ្យាសាស្ត្រទិន្នន័យ និង ML — ប្រព័ន្ធទស្សន៍ទាយ និងការវិភាគស៊េរីពេលវេលា។",
      location: "ទួលគោក, រាជធានីភ្នំពេញ, កម្ពុជា · ICT (UTC+7)",
      sectionsHeading: "ផ្នែកគេហទំព័រ",
      connectHeading: "ទំនាក់ទំនង",
      resourcesHeading: "ឯកសារ",
      links: {
        services: "សេវាកម្ម",
        work: "គម្រោង",
        about: "អំពីខ្ញុំ",
        tools: "ឧបករណ៍",
        experience: "បទពិសោធន៍",
        testimonials: "ឯកសារយោង",
        faq: "សំណួរញឹកញាប់",
        contact: "ទំនាក់ទំនង",
        email: "អ៊ីមែល",
        phone: "ទូរស័ព្ទ",
        cv: "ទាញយក CV",
        llms: "llms.txt",
      },
      copyright: {
        prefix: "បង្កើតឡើងដោយ Next.js & PostgreSQL នៅរាជធានីភ្នំពេញ កម្ពុជា។",
        credit: "ជា រដ្ឋា",
      },
    },
    notFound: {
      title: "រកមិនឃើញទំព័រ",
      heading: "ទំព័រនេះមិនមានទេ។",
      body: "គេហទំព័រទាំងមូលដំណើរការលើទំព័រតែមួយ ដូច្នេះមិនមានអ្វីដែលត្រូវវង្វេងឡើយ។ តំណភ្ជាប់ខាងក្រោមនឹងនាំលោកអ្នកត្រឡប់ទៅទំព័រដើមវិញ។",
      link: "ត្រឡប់ទៅទំព័រដើម",
    },
    errorPage: {
      title: "មានបញ្ហាមិនប្រក្រតី",
      heading: "មានបញ្ហាកើតឡើង។",
      body: "កំហុសដែលមិនរំពឹងទុកបានរារាំងទំព័រនេះមិនឱ្យបង្ហាញ។ ការព្យាយាមម្តងទៀតជាធម្មតានឹងដោះស្រាយបាន។ ប្រសិនបើនៅតែកើតមាន សូមផ្ញើអ៊ីមែលទៅកាន់ chearotha.itc.edu@gmail.com។",
      retryLabel: "ព្យាយាមម្តងទៀត",
      link: "ត្រឡប់ទៅទំព័រដើម",
    },
  },
};
