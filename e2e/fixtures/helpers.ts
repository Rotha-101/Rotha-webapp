import { expect, type APIRequestContext, type Page } from "@playwright/test";

import { E2E_USERS } from "./users";

export const fixture = (name: string) => `e2e/fixtures/${name}`;

export async function loginAs(page: Page, role: keyof typeof E2E_USERS, next = "/admin") {
  const user = E2E_USERS[role];
  await page.goto(`/admin/login?next=${encodeURIComponent(next)}`);
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL((url) => url.pathname === next);
}

/** The public home page as a fresh visitor gets it (no admin cookie). */
export async function publicHtml(request: APIRequestContext, path = "/"): Promise<string> {
  const response = await request.get(path, { headers: { cookie: "" } });
  expect(response.ok()).toBeTruthy();
  return response.text();
}

/** Waits for the success toast an admin action shows. */
export async function expectToast(page: Page, text: string | RegExp) {
  await expect(page.getByRole("status").filter({ hasText: text }).first()).toBeVisible();
}

/** The decoded src of the first <img> with this alt (next/image encodes the
 *  original path inside /_next/image?url=…). */
export function imgSrc(html: string, alt: string): string | null {
  const tag = html.match(new RegExp(`<img[^>]*alt="${alt}"[^>]*>`))?.[0];
  const src = tag?.match(/ src="([^"]+)"/)?.[1];
  return src ? decodeURIComponent(src.replace(/&amp;/g, "&")) : null;
}
