import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";
import * as tokens from "@/design/tokens";

// Prerendered from the CMS and regenerated on every admin save (tag
// revalidation). The daily revalidate only keeps the computed values that age
// without an edit — "present" role durations, the footer year — current.
export const revalidate = 86400;

// Tokyo-editorial home: the whole page is dark-scoped (`dark` class plus
// data-theme="dark"), so every card renders its existing dark variant and
// .home-night repaints the canvases in the reference's navy — regardless of
// the theme toggle, which still governs every other page. Bands alternate
// `night` / `night-alt`: move a section and swap its surface with the one it
// traded places with, or two equal navies end up adjacent.
export default function Home() {
  return (
    <div data-theme="dark" className={tokens.overrides["home-night"]}>
      <Hero />
      <TrustBar />
      <FeaturedProjects />
      <Services />
      <About />
      <TechStack />
      <Experience />
      <Testimonials />
      <CtaBand />
    </div>
  );
}
