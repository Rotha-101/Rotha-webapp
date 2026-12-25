import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { DEFAULT_HUB_HEADERS, resolveAppearance } from "@/lib/cms/appearance";
import { appearanceSchema } from "@/lib/cms/schemas";
import { MediaValidationError, sniffPdf, validatePdf } from "@/lib/media/process";

describe("PDF validation (Phase 3)", () => {
  it("accepts a buffer starting with %PDF- magic bytes", () => {
    const valid = Buffer.from("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n");
    assert.equal(sniffPdf(valid), true);
    assert.equal(validatePdf(valid), valid);
  });

  it("rejects empty or spoofed non-PDF files", () => {
    assert.equal(sniffPdf(Buffer.from("not a pdf")), false);
    assert.throws(() => validatePdf(Buffer.alloc(0)), MediaValidationError);
    assert.throws(() => validatePdf(Buffer.from("<html><script>alert(1)</script></html>")), MediaValidationError);
  });
});

describe("Bilingual hub headers (Phase 4)", () => {
  it("merges partial hub headers with defaults cleanly", () => {
    const resolved = resolveAppearance({
      hubHeaders: {
        ...DEFAULT_HUB_HEADERS,
        articles: {
          eyebrow: "Field Notes",
          eyebrowKm: "កំណត់ត្រា",
          title: "Custom Articles",
          summary: "Custom summary text.",
        },
      },
    });
    assert.equal(resolved.hubHeaders.articles.eyebrow, "Field Notes");
    assert.equal(resolved.hubHeaders.articles.eyebrowKm, "កំណត់ត្រា");
    assert.equal(resolved.hubHeaders.tutorials.title, DEFAULT_HUB_HEADERS.tutorials.title);
  });

  it("validates hubHeaders inside appearanceSchema", () => {
    const result = appearanceSchema.safeParse({
      heroFirstNameEn: "Chea",
      heroLastNameEn: "Rotha",
      heroFirstNameKm: "ជា",
      heroLastNameKm: "រដ្ឋា",
      cvLabel: "CV",
      cvHref: "/files/chea-rotha-cv.pdf",
      ctaLabel: "Talk",
      ctaHref: "#contact",
      sectionVisibility: {
        work: true,
        services: true,
        about: true,
        stack: true,
        experience: true,
        testimonials: true,
        contact: true,
      },
      heroSlides: [{ src: "/hero.jpg", alt: "Hero" }],
      pageBackdrops: {
        cta: "/a.jpg",
        articles: "/a.jpg",
        tutorials: "/a.jpg",
        news: "/a.jpg",
        resources: "/a.jpg",
        projects: "/a.jpg",
        research: "/a.jpg",
      },
      hubHeaders: DEFAULT_HUB_HEADERS,
    });
    assert.equal(result.success, true);
  });
});
