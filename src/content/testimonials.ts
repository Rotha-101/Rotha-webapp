import pakrinaLongAvatar from "@/assets/images/avatars/pakrina-long.png";
import phaukSokkheyAvatar from "@/assets/images/avatars/phauk-sokkhey.png";

import type { TestimonialsContent } from "./types";

export const TESTIMONIALS = {
  header: {
    id: "testimonials",
    eyebrow: "References",
    heading: "Academic & technical endorsements.",
    subhead:
      "From faculty leadership and instructors at the Institute of Technology of Cambodia.",
  },
  items: [
    {
      id: "phauk-sokkhey",
      name: "Dr. PHAUK Sokkhey, Ph.D",
      title: "Deputy Head of AMS & Head of Master Program in Data Science, ITC",
      quote:
        "Rotha combines rigorous mathematical thinking with practical data science execution. His engineering research in hybrid time-series forecasting demonstrates exceptional analytical and predictive modeling depth.",
      avatar: {
        src: phaukSokkheyAvatar,
        alt: "Dr. PHAUK Sokkhey, Ph.D, Deputy Head of AMS & Head of Master Program in Data Science, ITC",
      },
    },
    {
      id: "pakrina-long",
      name: "Mr. Pakrina Long",
      title: "IT Lecturer in Data Science, Institute of Technology of Cambodia",
      quote:
        "A highly capable Data Scientist and ML Engineer with proven expertise across end-to-end predictive systems, relational database architecture, and complex analytical workflows.",
      avatar: {
        src: pakrinaLongAvatar,
        alt: "Mr. Pakrina Long, IT Lecturer in Data Science, Institute of Technology of Cambodia",
      },
    },
  ],
} as const satisfies TestimonialsContent;
