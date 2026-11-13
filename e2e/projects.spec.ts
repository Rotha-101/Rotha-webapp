import { expect, test, type Page } from "@playwright/test";

import { expectToast, fixture, loginAs, publicHtml } from "./fixtures/helpers";

const DESCRIPTION = "Created by the e2e suite to prove the full CRUD loop.";

async function fillProject(page: Page) {
  await page.getByLabel(/^Name/).fill("E2E Project");
  await page.getByLabel("Domain shown in the browser frame").fill("e2e-project.dev");
  await page.getByLabel("Live URL").fill("https://e2e-project.dev");
  await page.getByLabel("Link text").fill("Visit e2e-project.dev");
  await page.getByLabel("Description").fill(DESCRIPTION);
  await page.getByLabel("My role").fill("Everything, end to end.");
  await page.getByLabel("Screenshot alt text").fill("A blue placeholder rectangle");
  await page.getByRole("textbox", { name: "Technology 1" }).fill("Next.js");
}

test.describe.serial("projects", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "admin", "/admin/projects");
  });

  test("validation errors appear inline, and the summary takes focus", async ({ page }) => {
    await page.getByRole("link", { name: "New project" }).click();
    await page.getByLabel("Live URL").fill("http://insecure.example");
    await page.getByRole("button", { name: "Create project" }).click();
    const summary = page.locator("form [role=alert]");
    await expect(summary).toBeFocused();
    await expect(page.locator("#field-href-error")).toHaveText("Project URL must be an https:// URL.");
    await expect(page.locator("#field-name-error")).toHaveText("Name is required.");
    await expect(page.locator("#field-screenshotMediaId-error")).toBeVisible();
    await expect(page.getByLabel("Live URL")).toHaveAttribute("aria-invalid", "true");
  });

  test("create with an uploaded screenshot → live on the page and in llms.txt", async ({ page, request }) => {
    await page.getByRole("link", { name: "New project" }).click();
    await fillProject(page);
    await page.getByRole("button", { name: /^Choose image/ }).click();
    await page.getByLabel("Upload a new image").setInputFiles(fixture("screenshot.png"));
    await page.getByRole("button", { name: "Upload and use" }).click();
    await expect(page.getByText("screenshot.png · 1600×900")).toBeVisible();
    await page.getByRole("button", { name: "Create project" }).click();

    await expect(page).toHaveURL(/\/admin\/projects\/[0-9a-f-]{36}/);
    await expectToast(page, "Created");

    const html = await publicHtml(request);
    expect(html).toContain(DESCRIPTION);
    expect(await publicHtml(request, "/llms.txt")).toContain("**E2E Project** (https://e2e-project.dev)");

    // The uploaded screenshot actually loads on the public page.
    await page.goto("/#work");
    const img = page.getByRole("img", { name: "A blue placeholder rectangle" });
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });

  test("edit → the public page updates on the next request", async ({ page, request }) => {
    await page.getByRole("link", { name: "E2E Project" }).click();
    await page.getByLabel("Description").fill(`${DESCRIPTION} Edited.`);
    await page.getByRole("button", { name: "Save project" }).click();
    await expectToast(page, "Project saved");
    expect(await publicHtml(request)).toContain(`${DESCRIPTION} Edited.`);
  });

  test("reorder → the public order changes", async ({ page, request }) => {
    const before = await publicHtml(request);
    expect(before.indexOf("Final-year thesis at the Institute")).toBeLessThan(before.indexOf(DESCRIPTION));
    await page.getByRole("button", { name: "Move E2E Project up" }).click();
    await expect(page.getByRole("status").filter({ hasText: "position 3 of 4" })).toHaveCount(1);
    const after = await publicHtml(request);
    expect(after.indexOf(DESCRIPTION)).toBeLessThan(after.indexOf("Final-year thesis at the Institute"));
  });

  test("featuring swaps the full-width project; the featured one cannot be deleted", async ({ page, request }) => {
    const featureE2E = page.getByRole("button", { name: "Make E2E Project the featured project" });
    await featureE2E.click();
    // The row re-renders as featured only once the server confirmed.
    await expect(featureE2E).toHaveCount(0);
    let html = await publicHtml(request);
    const work = html.indexOf('id="work"');
    expect(html.indexOf(DESCRIPTION, work)).toBeLessThan(html.indexOf("Day-to-day operation of battery energy storage", work));
    // No delete button for the featured row.
    await expect(page.getByRole("button", { name: "Delete E2E Project" })).toHaveCount(0);

    const featureBess = page.getByRole("button", { name: "Make BESS & Solar Operations the featured project" });
    await featureBess.click();
    // Not the toast: the first one may still be on screen.
    await expect(featureBess).toHaveCount(0);
    html = await publicHtml(request);
    expect(html.indexOf("Day-to-day operation of battery energy storage", html.indexOf('id="work"'))).toBeLessThan(html.indexOf(DESCRIPTION));
  });

  test("delete asks first: cancel keeps it, confirm removes it from the site", async ({ page, request }) => {
    await page.getByRole("button", { name: "Delete E2E Project" }).click();
    const dialog = page.getByRole("dialog", { name: "Delete E2E Project?" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
    await dialog.getByRole("button", { name: "Cancel" }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("link", { name: "E2E Project" })).toBeVisible();

    await page.getByRole("button", { name: "Delete E2E Project" }).click();
    await dialog.getByRole("button", { name: "Delete project" }).click();
    await expectToast(page, "Deleted");
    await expect(page.getByRole("link", { name: "E2E Project" })).toHaveCount(0);
    expect(await publicHtml(request)).not.toContain(DESCRIPTION);
  });
});
