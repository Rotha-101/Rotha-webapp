import type { TrustBarContent } from "./types";

export const TRUST_BAR = {
  intro: "Organizations & institutions I've worked and trained with",
  marks: [
    { name: "Institute of Technology of Cambodia", href: "https://itc.edu.kh" },
    { name: "SchniecTech Group" },
    { name: "Ministry of Planning" },
    { name: "Sunrise Institute" },
    { name: "Aii Language Center" },
  ],
} as const satisfies TrustBarContent;
