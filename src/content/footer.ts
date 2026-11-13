import type { FooterContent } from "./types";

export const FOOTER = {
  landmarkLabel: "Site footer",
  brand: {
    wordmark: "chearotha",
    tagline:
      "Data Scientist & ML Engineer — predictive systems and time-series analytics.",
    location: "Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)",
  },
  columns: [
    {
      id: "sections",
      heading: "Sections",
      links: [
        { label: "Services", href: "#services" },
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Tools", href: "#stack" },
        { label: "Experience", href: "#experience" },
        { label: "References", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      id: "connect",
      heading: "Connect",
      links: [
        { label: "GitHub", href: "https://github.com/Rotha-101" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/chea-rotha-44268b2a5" },
        { label: "X", href: "https://x.com/Rotha_TTT" },
        { label: "Facebook", href: "https://www.facebook.com/share/1FgdPNCYxy" },
        { label: "Instagram", href: "https://www.instagram.com/ja_rothea" },
        { label: "Email", href: "mailto:chearotha.itc.edu@gmail.com" },
        { label: "Phone", href: "tel:+855974865856" },
      ],
    },
    {
      id: "resources",
      heading: "Resources",
      links: [
        { label: "Research", href: "/research" },
        { label: "Download CV", href: "/files/chea-rotha-cv.pdf" },
        { label: "llms.txt", href: "/llms.txt" },
      ],
    },
  ],
  copyright: {
    symbol: "©",
    owner: "Chea Rotha",
    separator: "·",
    segments: [
      "Built with Next.js & PostgreSQL in Phnom Penh, Cambodia.",
    ],
  },
} as const satisfies FooterContent;
