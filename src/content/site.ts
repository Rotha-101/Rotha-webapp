import type { SiteContent } from "./types";

export const SITE = {
  wordmark: "chearotha",
  name: "Chea Rotha",
  // Rendered verbatim into the OG image and JSON-LD. Keep it short or the OG
  // line wraps.
  jobTitle: "Data Scientist & ML Engineer",
  // Canonical URL, sitemap, OG image and llms.txt all derive from this one value.
  url: "https://chearotha.dev",
  title:
    "Chea Rotha — Data Scientist & Machine Learning Engineer in Phnom Penh, Cambodia",
  titleTemplate: "%s | Chea Rotha",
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
  ogTitle: "Chea Rotha — Data Scientist & Machine Learning Engineer",
  ogDescription:
    "Data Scientist and ML Engineer (ITC Applied Mathematics & Statistics). BESS time-series data analysis, macroeconomic forecasting, and predictive systems in Phnom Penh.",
  ogImageAlt: "Chea Rotha, Data Scientist and Machine Learning Engineer — chearotha.dev",
  twitterTitle: "Chea Rotha — Data Scientist & Machine Learning Engineer",
  twitterDescription:
    "Data Scientist and ML Engineer in Phnom Penh — BESS time-series analysis, hybrid forecasting models, and predictive ML systems.",
  locale: "en_US",
  themeColor: "white",
  locationLabel: "Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)",
  locality: "Phnom Penh",
  region: "Phnom Penh",
  countryCode: "KH",
  timeZone: "Asia/Phnom_Penh",
  // Spelled exactly as on the CV.
  email: "chearotha.itc.edu@gmail.com",
  emailHref: "mailto:chearotha.itc.edu@gmail.com",
  phoneLabel: "+855 97 4865 856",
  phoneHref: "tel:+855974865856",
  cv: {
    label: "Download CV",
    href: "/files/chea-rotha-cv.pdf",
  },
  // One record read by both hero and footer, so they can never disagree.
  availability: { available: true, label: "Open to Data Science & ML roles" },
  social: [
    { label: "GitHub", href: "https://github.com/Rotha-101", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/chea-rotha-44268b2a5/",
      icon: "linkedin",
    },
    {
      label: "Threads",
      href: "https://www.threads.com/@___ishida_ito___",
      icon: "threads",
    },
    { label: "X", href: "https://x.com/Rotha_TTT", icon: "x" },
  ],
  skipLinkLabel: "Skip to main content",
  mainLandmarkLabel: "Main content",
  notFound: {
    title: "Page not found",
    heading: "That page doesn't exist.",
    body: "The whole site lives on a single page, so there is not much to get lost in. The link below takes you back to it.",
    link: { label: "Back to the homepage", href: "/" },
  },
  errorPage: {
    title: "Something went wrong",
    heading: "Something went wrong.",
    body: "An unexpected error stopped this page from rendering. Trying again usually fixes it. If it keeps happening, email chearotha.itc.edu@gmail.com.",
    retryLabel: "Try again",
    link: { label: "Back to the homepage", href: "/" },
    digestLabel: "Error reference",
  },
} as const satisfies SiteContent;
