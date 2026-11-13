import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatRichText, parseRichText } from "@/lib/cms/rich-text";
import {
  aboutSchema,
  hrefSchema,
  isHref,
  projectSchema,
  roleSchema,
  terminalLineSchema,
  terminalSchema,
  testimonialSchema,
  userCreateSchema,
} from "@/lib/cms/schemas";

const UUID = "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed";

const firstError = (result: { success: boolean; error?: { issues: { message: string }[] } }) =>
  result.success ? null : result.error?.issues[0]?.message;

describe("hrefSchema / isHref", () => {
  it("accepts every real section hash and rejects unknown ones", () => {
    assert.equal(isHref("#work"), true);
    assert.equal(isHref("#contact"), true);
    assert.equal(isHref("#nope"), false);
  });

  it("rejects protocol-relative and non-https links", () => {
    assert.equal(isHref("/files/cv.pdf"), true);
    assert.equal(isHref("//evil.example"), false);
    assert.equal(isHref("http://example.com"), false);
    assert.equal(isHref("javascript:alert(1)"), false);
    assert.equal(isHref("https://example.com/x"), true);
  });

  it("validates mailto and tel shapes", () => {
    assert.equal(isHref("mailto:a@b.co"), true);
    assert.equal(isHref("mailto:nope"), false);
    assert.equal(isHref("tel:+918980500565"), true);
    assert.equal(isHref("tel:8980500565"), false);
  });

  it("explains the allowed forms in its error", () => {
    assert.match(firstError(hrefSchema.safeParse("#nope")) ?? "", /#section/);
  });
});

describe("terminal lines", () => {
  const line = (text: string) => terminalLineSchema.safeParse({ kind: "prompt", text });

  it("allows exactly 32 code points and rejects 33", () => {
    assert.equal(line("x".repeat(32)).success, true);
    assert.match(firstError(line("x".repeat(33))) ?? "", /32 characters/);
  });

  it("counts code points, not UTF-16 units", () => {
    // "·" and "—" are single code points used by the shipped copy.
    assert.equal(line("10+ yrs · React · Node · TS").success, true);
  });

  it("rejects emoji and wide characters", () => {
    assert.match(firstError(line("ship it 🚀")) ?? "", /emoji/);
    assert.match(firstError(line("日本語")) ?? "", /emoji or wide/);
  });

  it("allows at most one cursor line", () => {
    const result = terminalSchema.safeParse({
      title: "sagar@dev",
      lines: [
        { kind: "prompt", text: "a", cursor: "on" },
        { kind: "prompt", text: "b", cursor: "on" },
      ],
    });
    assert.match(firstError(result) ?? "", /one line/);
  });
});

describe("projectSchema", () => {
  const base = {
    name: "Acme",
    domain: "acme.com",
    href: "https://acme.com",
    description: "d",
    role: "r",
    stack: ["React"],
    screenshotMediaId: UUID,
    screenshotAlt: "A dashboard with charts",
    linkLabel: "Visit acme.com",
  };

  it("accepts a valid project", () => {
    assert.equal(projectSchema.safeParse(base).success, true);
  });

  it("requires https", () => {
    assert.match(firstError(projectSchema.safeParse({ ...base, href: "http://acme.com" })) ?? "", /https/);
  });

  it("rejects alt text that repeats the project name", () => {
    const result = projectSchema.safeParse({ ...base, screenshotAlt: "The Acme dashboard" });
    assert.equal(result.success, false);
    assert.deepEqual(result.error?.issues[0]?.path, ["screenshotAlt"]);
  });

  it("rejects duplicate stack entries", () => {
    assert.match(firstError(projectSchema.safeParse({ ...base, stack: ["React", "react"] })) ?? "", /unique/);
  });
});

describe("roleSchema", () => {
  const base = {
    company: "Acme",
    position: "Lead",
    logoMediaId: UUID,
    startMonth: "2021-11",
    endMonth: "present",
    bullets: ["Did things"],
  };

  it("accepts present and a later end month", () => {
    assert.equal(roleSchema.safeParse(base).success, true);
    assert.equal(roleSchema.safeParse({ ...base, endMonth: "2022-01" }).success, true);
  });

  it("rejects malformed months and ends before starts", () => {
    assert.equal(roleSchema.safeParse({ ...base, startMonth: "2021-13" }).success, false);
    assert.equal(roleSchema.safeParse({ ...base, startMonth: "21-11" }).success, false);
    assert.match(firstError(roleSchema.safeParse({ ...base, endMonth: "2020-01" })) ?? "", /before/);
  });
});

describe("testimonialSchema", () => {
  it("keeps quotes verbatim apart from trimming the ends", () => {
    const quote = "He is very very good at what he does:) COMPLEX";
    const result = testimonialSchema.safeParse({
      avatarKind: "initials",
      name: "J",
      title: "T",
      quote: `  ${quote}  `,
      initials: "JM",
      tone: "violet",
    });
    assert.equal(result.success && result.data.quote, quote);
  });

  it("requires capital initials", () => {
    const result = testimonialSchema.safeParse({
      avatarKind: "initials",
      name: "J",
      title: "T",
      quote: "q",
      initials: "jm",
      tone: "violet",
    });
    assert.equal(result.success, false);
  });
});

describe("about rich text", () => {
  it("round-trips segments through the link syntax", () => {
    const paragraph = ["find me on ", { text: "GitHub", href: "https://github.com/x" as const }, "."];
    assert.deepEqual(parseRichText(formatRichText(paragraph)), paragraph);
  });

  it("rejects a paragraph link to an unknown section", () => {
    const result = aboutSchema.safeParse({
      photoMediaId: UUID,
      photoAlt: "alt",
      paragraphs: ["see [here](#nowhere)"],
      quickBitsLead: "Bits",
      quickBits: [],
      closing: "bye",
    });
    assert.match(firstError(result) ?? "", /#nowhere/);
  });
});

describe("userCreateSchema", () => {
  it("enforces the 12-character minimum and lower-cases the email", () => {
    const short = userCreateSchema.safeParse({ name: "A", email: "a@b.co", role: "editor", password: "short" });
    assert.match(firstError(short) ?? "", /12/);
    const ok = userCreateSchema.safeParse({ name: "A", email: "Mixed@Case.CO", role: "editor", password: "long-enough-password" });
    assert.equal(ok.success && ok.data.email, "mixed@case.co");
  });
});
