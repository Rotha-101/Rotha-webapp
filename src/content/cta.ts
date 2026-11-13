import type { CtaContent } from "./types";

export const CTA = {
  id: "contact",
  eyebrow: "Contact",
  heading: "Looking for a Data Scientist or ML Engineer?",
  subhead:
    "Tell me about your team, project, or data challenge. I'll reply promptly with my full CV, references, and technical case studies.",
  primary: {
    label: "Email me",
    href: "mailto:chearotha.itc.edu@gmail.com",
  },
  secondary: {
    label: "Download CV",
    href: "/files/chea-rotha-cv.pdf",
  },
  contactsLead: "You can also reach me directly:",
  contacts: [
    {
      id: "email",
      label: "Email",
      value: "chearotha.itc.edu@gmail.com",
      href: "mailto:chearotha.itc.edu@gmail.com",
      copyLabel: "Copy email address",
      copiedLabel: "Copied!",
    },
    {
      id: "phone",
      label: "Phone",
      value: "+855 97 4865 856",
      href: "tel:+855974865856",
      copyLabel: "Copy phone number",
      copiedLabel: "Copied!",
    },
  ],
} as const satisfies CtaContent;
