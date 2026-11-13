import { join } from "node:path";

import { expect, test, type Page } from "@playwright/test";

import { loginAs } from "./fixtures/helpers";

// Playwright runs specs from the project root; axe-core is a devDependency.
const AXE = join(process.cwd(), "node_modules/axe-core/axe.min.js");

type AxeResult = { violations: { id: string; impact: string; nodes: { target: string[] }[] }[] };

async function axe(page: Page) {
  await page.addScriptTag({ path: AXE });
  const result = await page.evaluate<AxeResult>(async () => {
    const injected = window as unknown as { axe: { run: (ctx: Document, opts: object) => Promise<AxeResult> } };
    return injected.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } });
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

test("the login page has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/admin/login");
  expect(await axe(page)).toEqual([]);
});

test("core admin screens have no WCAG A/AA violations", async ({ page }) => {
  await loginAs(page, "admin");
  for (const path of ["/admin", "/admin/projects", "/admin/projects/new", "/admin/media", "/admin/profile", "/admin/users"]) {
    await page.goto(path);
    expect(await axe(page), path).toEqual([]);
  }
});

test("the public page is still clean", async ({ page }) => {
  await page.goto("/");
  expect(await axe(page)).toEqual([]);
});
