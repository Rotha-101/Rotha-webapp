import { expect, test } from "@playwright/test";

import { expectToast, loginAs } from "./fixtures/helpers";
import { E2E_USERS } from "./fixtures/users";

const NEW_USER = { name: "Nina New", email: "nina@e2e.test", password: "nina-initial-password" };

test.describe.serial("user management", () => {
  test("create an editor; a duplicate email is refused inline", async ({ page }) => {
    await loginAs(page, "admin", "/admin/users/new");
    await page.getByLabel("Name").fill(NEW_USER.name);
    await page.getByLabel("Email").fill(NEW_USER.email);
    await page.getByLabel("Initial password").fill(NEW_USER.password);
    await page.getByRole("button", { name: "Create user" }).click();
    await expect(page).toHaveURL(/\/admin\/users\/[0-9a-f-]{36}/);

    await page.goto("/admin/users/new");
    await page.getByLabel("Name").fill("Duplicate");
    await page.getByLabel("Email").fill(E2E_USERS.editor.email);
    await page.getByLabel("Initial password").fill("another-long-password");
    await page.getByRole("button", { name: "Create user" }).click();
    await expect(page.locator("#new-user-email-error")).toHaveText("An account with this email already exists.");
  });

  test("deactivating a user ends their open session", async ({ page, browser }) => {
    const theirs = await browser.newContext();
    const theirPage = await theirs.newPage();
    await theirPage.goto("/admin/login");
    await theirPage.getByLabel("Email").fill(NEW_USER.email);
    await theirPage.getByLabel("Password").fill(NEW_USER.password);
    await theirPage.getByRole("button", { name: "Sign in" }).click();
    await theirPage.waitForURL("**/admin");

    await loginAs(page, "admin", "/admin/users");
    await page.getByRole("link", { name: NEW_USER.name }).click();
    await page.getByLabel(/Active/).uncheck();
    await page.getByRole("button", { name: "Save user" }).click();
    await expectToast(page, "signed out everywhere");

    await theirPage.goto("/admin/projects");
    await expect(theirPage).toHaveURL(/\/admin\/login/);
    await theirs.close();
  });

  test("an admin cannot demote themselves", async ({ page }) => {
    await loginAs(page, "admin", "/admin/users");
    await page.getByRole("link", { name: E2E_USERS.admin.name }).click();
    await expect(page.getByLabel("Role")).toBeDisabled();
    await expect(page.getByRole("button", { name: /Delete user/ })).toHaveCount(0);
  });

  test("changing my password requires the current one", async ({ page }) => {
    await loginAs(page, "editor", "/admin/account");
    await page.getByLabel("Current password").fill("not-my-password");
    await page.getByLabel(/^New password/).fill("editor-new-password-2");
    await page.getByLabel("Repeat new password").fill("editor-new-password-2");
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(page.locator("#password-currentPassword-error")).toHaveText("This is not your current password.");

    await page.getByLabel("Current password").fill(E2E_USERS.editor.password);
    await page.getByRole("button", { name: "Change password" }).click();
    await expectToast(page, "Password changed");

    // Put it back so later specs can still sign in as the editor.
    await page.getByLabel("Current password").fill("editor-new-password-2");
    await page.getByLabel(/^New password/).fill(E2E_USERS.editor.password);
    await page.getByLabel("Repeat new password").fill(E2E_USERS.editor.password);
    await page.getByRole("button", { name: "Change password" }).click();
    await expectToast(page, "Password changed");
  });
});
