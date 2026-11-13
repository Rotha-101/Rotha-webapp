import { expect, test } from "@playwright/test";

import { expectToast, fixture, loginAs, publicHtml } from "./fixtures/helpers";

test.describe("editor permissions", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "editor");
  });

  test("admin-only sections are hidden from the navigation", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Admin" }).first();
    await expect(nav.getByRole("link", { name: "Projects" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Users" })).toHaveCount(0);
    await expect(nav.getByRole("link", { name: "SEO settings" })).toHaveCount(0);
  });

  test("admin-only pages refuse even when opened directly", async ({ page }) => {
    for (const path of ["/admin/users", "/admin/users/new", "/admin/settings"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: "Access denied" })).toBeVisible();
    }
  });

  test("no delete controls are offered", async ({ page }) => {
    await page.goto("/admin/projects");
    await expect(page.getByRole("button", { name: /^Delete/ })).toHaveCount(0);
    await page.getByRole("link", { name: "BESS & Solar Operations" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "BESS & Solar Operations" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Delete/ })).toHaveCount(0);
    await page.goto("/admin/media");
    await expect(page.getByRole("button", { name: /Delete .* unused/ })).toHaveCount(0);
  });

  test("an editor can edit content, and the public site updates", async ({ page, request }) => {
    await page.goto("/admin/faq");
    await page.getByRole("link", { name: "What kind of role are you looking for?" }).click();
    const answer = page.getByLabel(/^Answer/);
    const original = await answer.inputValue();
    await answer.fill(`${original} (editor e2e)`);
    await page.getByRole("button", { name: "Save entry" }).click();
    await expectToast(page, "FAQ entry saved");
    expect(await publicHtml(request)).toContain("(editor e2e)");

    await answer.fill(original);
    await page.getByRole("button", { name: "Save entry" }).click();
    await expectToast(page, "FAQ entry saved");
  });

  test("an editor can upload images", async ({ page }) => {
    await page.goto("/admin/media");
    await page.getByLabel("Image file").setInputFiles(fixture("logo.svg"));
    await page.getByRole("button", { name: "Upload", exact: true }).click();
    await expectToast(page, "Uploaded logo.svg");
  });
});
