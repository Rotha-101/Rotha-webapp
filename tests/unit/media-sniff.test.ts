import assert from "node:assert/strict";
import { describe, it } from "node:test";

import sharp from "sharp";

import {
  MediaValidationError,
  processImage,
  sniffFormat,
  svgProblems,
} from "@/lib/media/process";

const png = () =>
  sharp({ create: { width: 40, height: 20, channels: 3, background: { r: 10, g: 20, b: 30 } } })
    .png()
    .toBuffer();

describe("sniffFormat", () => {
  it("detects formats by magic bytes, not by name", async () => {
    assert.equal(sniffFormat(await png()), "png");
    assert.equal(sniffFormat(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), "jpeg");
    assert.equal(sniffFormat(Buffer.from("RIFF\0\0\0\0WEBPVP8 ")), "webp");
    assert.equal(sniffFormat(Buffer.from('<?xml version="1.0"?>\n<svg xmlns="x"/>')), "svg");
  });

  it("rejects text pretending to be a PNG", () => {
    assert.equal(sniffFormat(Buffer.from("definitely not an image")), null);
  });
});

describe("svgProblems", () => {
  const cases: [string, RegExp][] = [
    ['<svg><script>alert(1)</script></svg>', /script/],
    ['<svg onload="alert(1)"/>', /event-handler/],
    ['<svg><a href="javascript:alert(1)"/></svg>', /javascript/],
    ["<svg><foreignObject/></svg>", /foreignObject/],
    ['<svg><image href="https://evil.example/x.png"/></svg>', /external/],
    ['<!DOCTYPE svg [<!ENTITY x "y">]><svg/>', /DOCTYPE/],
  ];
  for (const [source, expected] of cases) {
    it(`flags ${expected.source}`, () => {
      assert.match(svgProblems(source).join(", "), expected);
    });
  }

  it("accepts a plain logo", () => {
    assert.deepEqual(svgProblems('<svg viewBox="0 0 10 10"><path d="M0 0h10v10z"/></svg>'), []);
  });
});

describe("processImage", () => {
  it("measures a PNG and produces a blur placeholder", async () => {
    const image = await processImage(await png());
    assert.equal(image.mime, "image/png");
    assert.equal(image.width, 40);
    assert.equal(image.height, 20);
    assert.match(image.blurDataUrl ?? "", /^data:image\/webp;base64,/);
  });

  it("rejects fake and dangerous files with a readable message", async () => {
    await assert.rejects(processImage(Buffer.from("not an image")), MediaValidationError);
    await assert.rejects(
      processImage(Buffer.from('<svg width="10" height="10"><script/></svg>')),
      /script/,
    );
    await assert.rejects(processImage(Buffer.alloc(0)), /empty/);
  });

  it("rejects an SVG with no measurable size", async () => {
    await assert.rejects(processImage(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/></svg>')), /size/);
  });
});
