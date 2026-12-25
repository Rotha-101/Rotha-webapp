import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";

// Prerendered from the CMS and regenerated on every admin save (tag
// revalidation). Every section's visibility is controlled from /admin/appearance.
export const revalidate = 86400;

export default async function Home() {
  const siteData = await getSiteData();
  const show = resolveAppearance(siteData.appearance).sectionVisibility;

  return (
    <>
      <Hero />
      {show.work ? <FeaturedProjects /> : null}
      {show.services ? <Services /> : null}
      {show.about ? <About /> : null}
      {show.stack ? <TechStack /> : null}
      {show.experience ? <Experience /> : null}
      {show.testimonials ? <Testimonials /> : null}
      {show.contact ? <CtaBand /> : null}
    </>
  );
}
