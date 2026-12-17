import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";

// Prerendered from the CMS and regenerated on every admin save (tag
// revalidation). The daily revalidate only keeps the computed values that age
// without an edit — "present" role durations, the footer year — current.
export const revalidate = 86400;

// Tokyo-editorial home. The navy dark scope comes from SiteChrome (every
// public page has it). Bands alternate `night` / `night-alt`: move a section
// and swap its surface with the one it traded places with, or two equal navies
// end up adjacent.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProjects />
      <Services />
      <About />
      <TechStack />
      <Experience />
      <Testimonials />
      <CtaBand />
    </>
  );
}
