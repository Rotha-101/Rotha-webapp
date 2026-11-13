import { expect, test } from "@playwright/test";

import { loginAs } from "./fixtures/helpers";
import { E2E_USERS } from "./fixtures/users";

test.describe("authentication", () => {
  test("an anonymous visitor is sent to the login page, then back where they were going", async ({ page }) => {
    await page.goto("/admin/projects");
    await expect(page).toHaveURL(/\/admin\/login\?next=%2Fadmin%2Fprojects/);

    await page.getByLabel("Email").fill(E2E_USERS.admin.email);
    await page.getByLabel("Password").fill("wrong-password-123");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("do not match an active account");

    await page.getByLabel("Password").fill(E2E_USERS.admin.password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/admin\/projects$/);
    await expect(page.getByRole("heading", { level: 1, name: "Projects" })).toBeVisible();
  });

  test("the session cookie is httpOnly and scoped to /admin", async ({ page, context }) => {
    await loginAs(page, "admin");
    const cookie = (await context.cookies()).find((c) => c.name === "admin_session");
    expect(cookie).toBeDefined();
    expect(cookie?.httpOnly).toBe(true);
    expect(cookie?.path).toBe("/admin");
    expect(cookie?.sameSite).toBe("Lax");
    // Public pages never receive it, so they stay cacheable.
    const forPublic = await context.cookies("http://localhost:3003/");
    expect(forPublic.some((c) => c.name === "admin_session")).toBe(false);
  });

  test("admin pages are never indexed", async ({ page }) => {
    const response = await page.goto("/admin/login");
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const robots = await (await page.request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /admin");
  });

  test("signing out ends the session", async ({ page }) => {
    await loginAs(page, "admin");
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/admin\/login/);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("five failed attempts lock the account, even for the right password", async ({ page }) => {
    await page.goto("/admin/login");
    for (let i = 0; i < 5; i++) {
      await page.getByLabel("Email").fill(E2E_USERS.locked.email);
      await page.getByLabel("Password").fill(`wrong-${i}-password`);
      await page.getByRole("button", { name: "Sign in" }).click();
      await expect(page.locator("form [role=alert]")).toContainText("do not match");
    }
    await page.getByLabel("Password").fill(E2E_USERS.locked.password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.locator("form [role=alert]")).toContainText("Too many failed sign-in attempts");
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
