import Image from "next/image";
import NextLink from "next/link";

import { AboutVibeSketch } from "@/components/primitives/about-vibe-sketch";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { RichParagraph as ParagraphSegments } from "@/content/types";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const paragraphText = (segments: ParagraphSegments) =>
  segments
    .map((segment) => (typeof segment === "string" ? segment : segment.text))
    .join("");

export async function About() {
  const { about } = await getSiteData();
  const km = TRANSLATIONS.km.about;

  const p1 = about.paragraphs[0] ? paragraphText(about.paragraphs[0]) : "";

  return (
    <section
      id="about"
      aria-labelledby={headingId("about")}
      className={tokens.overrides["about-japan-section"]}
    >
      <div className={tokens.overrides["about-japan-stage"]}>
        <Image
          src="/images/about-japan-pagoda-4k.jpg"
          alt="Chureito Pagoda overlooking snow-capped Mount Fuji at dusk"
          fill
          sizes="100vw"
          unoptimized
          priority={false}
          className={tokens.overrides["about-japan-bg"]}
        />
        <div
          aria-hidden="true"
          className={tokens.overrides["about-japan-scrim"]}
        />

        <Container className="relative z-20">
          <div className="flex items-stretch gap-8 xl:gap-10">
            {/* Far-left vertical accent line matching reference editorial rail */}
            <div
              aria-hidden="true"
              className={tokens.overrides["about-japan-rail"]}
            >
              <span className={tokens.overrides["about-japan-rail-line"]} />
              <span className={tokens.overrides["about-japan-rail-tag"]}>
                ITC · KH
              </span>
              <span className={tokens.overrides["about-japan-rail-line"]} />
            </div>

            <div className="grid flex-1 grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Hero Editorial Column */}
              <div className="flex flex-col items-start gap-4 lg:col-span-5">
                <div className={tokens.overrides["about-japan-profile-row"]}>
                  <div className={tokens.overrides["about-japan-avatar"]}>
                    <Image
                      src={about.photo.src}
                      alt={about.photo.alt}
                      sizes="48px"
                      placeholder="blur"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className={tokens.overrides["about-japan-eyebrow-meta"]}>
                    <span
                      className={tokens.overrides["about-japan-eyebrow-name"]}
                    >
                      <Trans en="Chea Rotha" km="ជា រដ្ឋា" />
                    </span>
                    <span
                      className={tokens.overrides["about-japan-eyebrow-loc"]}
                    >
                      <Trans
                        en="Data Scientist · Phnom Penh"
                        km="វិទ្យាសាស្ត្រទិន្នន័យ · ភ្នំពេញ"
                      />
                    </span>
                  </div>
                </div>

                <h2
                  id={headingId("about")}
                  className={tokens.overrides["about-japan-title"]}
                >
                  <Trans en={about.header.eyebrow} km={km.eyebrow} />
                </h2>

                <p className={tokens.overrides["about-japan-subhead"]}>
                  <Trans en={about.header.heading} km={km.heading} />
                </p>

                <p className={tokens.overrides["about-japan-body"]}>
                  <Trans en={p1} km={km.paragraph1} />
                </p>

                <div className={tokens.overrides["about-japan-actions"]}>
                  <a
                    href="#experience"
                    className={cn(
                      tokens.overrides["about-japan-pill-btn"],
                      tokens.overrides["focus-ring-dark"],
                    )}
                  >
                    <Trans en="Explore" km="ស្វែងយល់បន្ថែម" />
                  </a>
                  <NextLink
                    href="/projects"
                    className={cn(
                      tokens.overrides["about-japan-link"],
                      tokens.overrides["focus-ring-dark"],
                    )}
                  >
                    <Trans en="View projects" km="មើលគម្រោង" />
                  </NextLink>
                </div>
              </div>

              {/* Right 3 Frosted Translucent Glass Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                {/* Card 1: Current BESS Systems Engineering Role */}
                <article className={tokens.overrides["about-japan-glass-card"]}>
                  <div className="flex flex-col gap-2">
                    <span
                      className={tokens.overrides["about-japan-glass-kicker"]}
                    >
                      01 · SchniecTech
                    </span>
                    <h3 className={tokens.overrides["about-japan-glass-title"]}>
                      <Trans en="BESS & SCADA" km="ប្រព័ន្ធ BESS & SCADA" />
                    </h3>
                    <p className={tokens.overrides["about-japan-glass-body"]}>
                      <Trans
                        en="Analyzing high-frequency telemetry (SOC, Power, Frequency, Voltage) and building real-time SCADA monitoring dashboards."
                        km="វិភាគទិន្នន័យ BESS ប្រេកង់ខ្ពស់ និងបង្កើតផ្ទាំងតាមដាន SCADA ពេលវេលាជាក់ស្តែង។"
                      />
                    </p>
                  </div>
                </article>

                {/* Card 2: Forecasting & Research Background */}
                <article className={tokens.overrides["about-japan-glass-card"]}>
                  <div className="flex flex-col gap-2">
                    <span
                      className={tokens.overrides["about-japan-glass-kicker"]}
                    >
                      02 · Forecasting
                    </span>
                    <h3 className={tokens.overrides["about-japan-glass-title"]}>
                      <Trans en="Hybrid ML & Ops" km="ម៉ូដែល ML & សេដ្ឋកិច្ច" />
                    </h3>
                    <p className={tokens.overrides["about-japan-glass-body"]}>
                      <Trans
                        en="Built XGBoost + LSTM + SARIMAX inflation forecasting at the Ministry of Planning and mentored Python/ML cohorts."
                        km="អភិវឌ្ឍម៉ូដែល XGBoost + LSTM + SARIMAX នៅក្រសួងផែនការ និងបង្រៀន Python & ML។"
                      />
                    </p>
                  </div>
                </article>

                {/* Card 3: Quick Credentials & Samurai Discipline */}
                <article className={tokens.overrides["about-japan-glass-card"]}>
                  <div className="flex flex-col gap-2">
                    <span
                      className={tokens.overrides["about-japan-glass-kicker"]}
                    >
                      03 · Credentials
                    </span>
                    <h3 className={tokens.overrides["about-japan-glass-title"]}>
                      <Trans en="Quick Bits" km="ព័ត៌មានសង្ខេប" />
                    </h3>

                    <ul
                      role="list"
                      className={cn(
                        tokens.overrides["about-japan-glass-list"],
                        "lang-en",
                      )}
                    >
                      {about.quickBits.slice(0, 2).map((bit) => (
                        <li
                          key={bit}
                          className={tokens.overrides["about-japan-glass-item"]}
                        >
                          <span
                            aria-hidden="true"
                            className={tokens.overrides["about-japan-glass-dot"]}
                          />
                          <span>{bit}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      role="list"
                      className={cn(
                        tokens.overrides["about-japan-glass-list"],
                        "lang-km",
                      )}
                    >
                      {km.quickBits.slice(0, 2).map((bit) => (
                        <li
                          key={bit}
                          className={tokens.overrides["about-japan-glass-item"]}
                        >
                          <span
                            aria-hidden="true"
                            className={tokens.overrides["about-japan-glass-dot"]}
                          />
                          <span>{bit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p lang="ja" className={tokens.overrides["about-japan-quote-foot"]}>
                    千日の稽古を鍛とし・万日の稽古を練とす
                  </p>
                </article>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className={tokens.overrides["about-japan-lower"]}>
        <Container>
          <AboutVibeSketch />
        </Container>
      </div>
    </section>
  );
}
