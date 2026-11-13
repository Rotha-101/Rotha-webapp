import type { NavContent } from "./types";

export const NAV = {
  // "/#hero", not "/": next/link ignores a click on the route you are already
  // on, so "/" would never scroll. The leading slash also keeps the link
  // working from the 404 page.
  wordmark: { label: "chearotha", href: "/#hero" },
  landmarkLabel: "Main",
  // Five links is the ceiling — six start wrapping on tablet widths. Tools,
  // FAQ and Contact are left out here but stay in the footer, which keeps
  // every section linked (check-anchors verifies this). The section id behind
  // "Recognition" is still #testimonials.
  links: [
    { label: "Home", href: "/" },
    { label: "Articles", href: "/articles" },
    { label: "Tutorials", href: "/tutorials" },
    { label: "Courses", href: "/courses" },
    { label: "News", href: "/news" },
    { label: "Resources", href: "/resources" },
    { label: "Projects", href: "/#work" },
    { label: "Research", href: "/research" },
  ],
  cv: {
    label: "Download CV",
    href: "/files/chea-rotha-cv.pdf",
  },
  cta: { label: "Let's talk", href: "#contact" },
  menuOpenLabel: "Open menu",
  menuCloseLabel: "Close menu",
  menuTitle: "Navigation menu",
} as const satisfies NavContent;
