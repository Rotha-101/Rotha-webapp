import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  appearanceSchema,
  capabilitySchema,
  learningResourceSchema,
  researchPaperSchema,
  techNewsSchema,
} from "@/lib/cms/schemas";
import { sanitizeBookHtml } from "@/lib/tutorials/sanitize-html";

describe("sanitizeBookHtml", () => {
  it("strips script, iframe, object, embed, form, and style tags", () => {
    const dirty =
      '<div>ok<script>alert(1)</script><iframe src="https://evil.test"></iframe>' +
      '<object data="x"></object><embed src="x"><style>body{display:none}</style>' +
      '<form action="https://evil.test"><input name="x"><button>Go</button></form></div>';
    const clean = sanitizeBookHtml(dirty);
    assert.equal(clean, "<div>ok</div>");
  });

  it("strips event handlers and javascript/vbscript/svg-data URLs", () => {
    const dirty =
      '<img src="https://example.com/a.png" onerror="alert(1)" onload=alert(2)>' +
      '<a href="javascript:alert(3)">bad</a>' +
      '<a href="&#106;avascript:alert(4)">encoded</a>' +
      '<img src="data:image/svg+xml;base64,PHN2Zz4=">' +
      '<a href="vbscript:msgbox(1)">vb</a>' +
      '<div style="background:url(https://evil.test/x.png)">styled</div>';
    const clean = sanitizeBookHtml(dirty);
    assert.ok(!/onerror/i.test(clean));
    assert.ok(!/onload/i.test(clean));
    assert.ok(!/javascript:/i.test(clean));
    assert.ok(!/vbscript:/i.test(clean));
    assert.ok(!/data:image\/svg/i.test(clean));
    assert.ok(!/evil\.test/i.test(clean));
    assert.ok(clean.includes('src="https://example.com/a.png"'));
  });

  it("preserves Skitch SVG with foreignObject labels, KaTeX, and Mermaid", () => {
    const safe =
      '<svg viewBox="0 0 100 50"><defs><linearGradient id="g1"></linearGradient></defs>' +
      '<rect fill="url(#g1)" width="100" height="50"></rect>' +
      '<foreignObject x="10" y="10" width="80" height="30">' +
      '<div xmlns="http://www.w3.org/1999/xhtml" class="sk-t" style="font-size:16px;color:#212529">Safe</div>' +
      '</foreignObject></svg>' +
      '<span class="katex"><math><mi>x</mi></math></span>' +
      '<pre class="mermaid">flowchart LR\nA-->B</pre>';
    const clean = sanitizeBookHtml(safe);
    assert.equal(clean, safe);
  });

  it("sanitizes malicious markup nested inside foreignObject", () => {
    const dirty =
      '<svg><foreignObject><div onclick="alert(1)"><script>evil()</script>Label</div></foreignObject></svg>';
    const clean = sanitizeBookHtml(dirty);
    assert.equal(clean, "<svg><foreignObject><div>Label</div></foreignObject></svg>");
  });
});

describe("hardened URL schemas", () => {
  it("blocks javascript: and data: URLs on techNewsSchema.sourceUrl and learningResourceSchema.url", () => {
    const newsBad = techNewsSchema.safeParse({
      title: "Test",
      slug: "test",
      summary: "Summary",
      content: "Body",
      category: "AI",
      sourceUrl: "javascript:alert(1)",
      isCuratedSummary: true,
      featured: false,
      status: "published",
    });
    assert.equal(newsBad.success, false);

    const resBad = learningResourceSchema.safeParse({
      title: "Test",
      description: "Desc",
      category: "book",
      url: "data:text/html,<script>alert(1)</script>",
      isFree: true,
    });
    assert.equal(resBad.success, false);

    const resGood = learningResourceSchema.safeParse({
      title: "Test",
      description: "Desc",
      category: "book",
      url: "https://example.com/book",
      isFree: true,
    });
    assert.equal(resGood.success, true);
  });

  it("blocks unsafe hrefs on researchPaperSchema.pdfUrl, capabilitySchema.href, and appearanceSchema", () => {
    const paperBad = researchPaperSchema.safeParse({
      title: "Paper",
      slug: "paper",
      category: "ML",
      authors: ["A"],
      affiliations: [],
      abstract: "A valid abstract text.",
      content: "Valid research body text.",
      pdfUrl: "javascript:alert(1)",
      keywords: [],
      readingTimeMinutes: 10,
      featured: false,
      status: "published",
    });
    assert.equal(paperBad.success, false);

    const capBad = capabilitySchema.safeParse({
      slug: "ml",
      title: "ML",
      body: "Body",
      icon: "cpu",
      href: "//evil.example",
      isVisible: true,
      sortOrder: 0,
    });
    assert.equal(capBad.success, false);

    const appBad = appearanceSchema.safeParse({
      heroFirstNameEn: "Chea",
      heroLastNameEn: "Rotha",
      heroFirstNameKm: "ជា",
      heroLastNameKm: "រដ្ឋា",
      cvLabel: "CV",
      cvHref: "javascript:alert(1)",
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
      heroSlides: [{ src: "/img.jpg", alt: "Alt" }],
      pageBackdrops: {
        cta: "/a.jpg",
        articles: "/a.jpg",
        tutorials: "/a.jpg",
        news: "/a.jpg",
        resources: "/a.jpg",
        projects: "/a.jpg",
        research: "/a.jpg",
      },
    });
    assert.equal(appBad.success, false);
  });
});
