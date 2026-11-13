import { expect, test } from "@playwright/test";

import { expectToast, loginAs, publicHtml } from "./fixtures/helpers";

test.describe.serial("site settings", () => {
  test("SEO title and description reach the page head", async ({ page, request }) => {
    await loginAs(page, "admin", "/admin/settings");
    await page.getByLabel("Page title").fill("E2E Title — Sagar Shah");
    await page.getByLabel("Meta description").fill("E2E description for the meta tag.");
    await page.getByRole("button", { name: "Save SEO settings" }).click();
    await expectToast(page, "SEO settings saved");
    const html = await publicHtml(request);
    expect(html).toContain("<title>E2E Title — Sagar Shah</title>");
    expect(html).toContain('<meta name="description" content="E2E description for the meta tag."/>');
  });

  test("a terminal line over 32 characters is refused with an inline error", async ({ page }) => {
    await loginAs(page, "admin", "/admin/profile");
    const line = page.locator("#hero-terminal-lines-0-text");
    await line.fill("x".repeat(33));
    await expect(page.locator("#hero form").getByText("33/32")).toBeVisible();
    await page.getByRole("button", { name: "Save hero" }).click();
    await expect(page.locator("#hero-terminal-lines-0-text-error")).toContainText("limited to 32 characters");
  });

  test("turning availability off updates the hero and flags stale copy on the dashboard", async ({ page, request }) => {
    await loginAs(page, "admin", "/admin/profile");
    await page.getByLabel(/Available for new projects/).uncheck();
    await page.getByLabel("Status text").fill("Booked until March");
    await page.getByRole("button", { name: "Save profile" }).click();
    await expectToast(page, "Profile saved");

    const html = await publicHtml(request);
    expect(html).toContain("Booked until March");
    expect(html).not.toContain("animate-ping");

    await page.goto("/admin");
    await expect(page.getByText("Availability is off, but this copy still says you are available")).toBeVisible();
    await expect(page.getByText(/Hero terminal: "Open to BESS & solar O&M roles"/)).toBeVisible();
  });

  test("section headings are editable", async ({ page, request }) => {
    await loginAs(page, "editor", "/admin/faq");
    await page.locator("#section-header-heading").fill("Questions, answered by e2e.");
    await page.getByRole("button", { name: "Save heading" }).click();
    await expectToast(page, "Section heading saved");
    expect(await publicHtml(request)).toContain("Questions, answered by e2e.");
  });
});
