import { expect, test } from "@playwright/test";

import { expectToast, fixture, imgSrc, loginAs, publicHtml } from "./fixtures/helpers";

test.describe.serial("media library", () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, "admin", "/admin/media");
  });

  test("rejects files that are not safe images, with a specific reason", async ({ page }) => {
    const upload = async (file: string) => {
      await page.getByLabel("Image file").setInputFiles(fixture(file));
      await page.getByRole("button", { name: "Upload", exact: true }).click();
    };
    await upload("evil.svg");
    await expect(page.locator("#field-file-error")).toContainText("script elements");
    await upload("fake.png");
    await expect(page.locator("#field-file-error")).toContainText("Unsupported file");
  });

  test("an oversized file is stopped before upload", async ({ page }) => {
    await page.getByLabel("Image file").setInputFiles({
      name: "huge.png",
      mimeType: "image/png",
      buffer: Buffer.alloc(5 * 1024 * 1024, 1),
    });
    await expect(page.locator("#field-file-error")).toHaveText("This file is over 4 MB. Choose a smaller image.");
  });

  test("upload, use, and replace — the site follows the replacement", async ({ page, request }) => {
    await page.getByLabel("Image file").setInputFiles(fixture("screenshot.png"));
    await page.getByLabel("Default alt text").fill("E2E upload");
    await page.getByRole("button", { name: "Upload", exact: true }).click();
    await expectToast(page, "Uploaded screenshot.png");

    // Use it somewhere public: a client logo pointing at the upload.
    await page.goto("/admin/trust/new");
    await page.getByLabel("Client name").fill("E2E Client");
    await page.getByRole("button", { name: /^Choose image/ }).click();
    await page.getByRole("dialog").locator("label").filter({ hasText: "screenshot.png" }).first().click();
    await page.getByRole("button", { name: "Create client logo" }).click();
    await expect(page).toHaveURL(/\/admin\/trust\/[0-9a-f-]{36}/);

    const before = imgSrc(await publicHtml(request), "E2E Client");
    expect(before).toMatch(/\/uploads\/media\/.+\.png/);

    await page.goto("/admin/media");
    await page.getByRole("link", { name: /screenshot\.png/ }).first().click();
    await expect(page.getByRole("link", { name: "Client logo: E2E Client" })).toBeVisible();
    await page.getByLabel("New image file").setInputFiles(fixture("screenshot-2.jpg"));
    await page.getByRole("button", { name: "Replace image" }).click();
    await expectToast(page, "Image replaced everywhere");
    await expect(page.getByText("1200 × 675")).toBeVisible();

    const after = imgSrc(await publicHtml(request), "E2E Client");
    expect(after).toMatch(/\/uploads\/media\/.+\.jpg/);
  });

  test("an image in use cannot be deleted; the dialog says where it is used", async ({ page }) => {
    // Replacing renamed the library entry after the new file.
    await page.getByRole("link", { name: /screenshot-2\.jpg/ }).first().click();
    await page.getByRole("button", { name: "Delete image" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Delete image" }).click();
    await expect(dialog.getByRole("alert")).toContainText("used in 1 place");
    await expect(dialog.getByRole("link", { name: "Client logo: E2E Client" })).toBeVisible();
  });

  test("an unused image can be deleted", async ({ page }) => {
    await page.getByLabel("Image file").setInputFiles(fixture("logo.svg"));
    await page.getByRole("button", { name: "Upload", exact: true }).click();
    await expectToast(page, "Uploaded logo.svg");
    await page.goto("/admin/media?filter=unused");
    await page.getByRole("link", { name: /logo\.svg/ }).first().click();
    await page.getByRole("button", { name: "Delete image" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Delete image" }).click();
    await expect(page).toHaveURL(/\/admin\/media$/);
    await expectToast(page, "Deleted");
  });
});
