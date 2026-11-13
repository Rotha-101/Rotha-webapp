import { loadEnvConfig } from "@next/env";
import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against a PRODUCTION build (`next build && next start`)
// so caching and tag revalidation behave as they do on Vercel. The server uses
// its own database (E2E_DATABASE_URL), wiped and reseeded by e2e:prepare, and
// its own upload directory. Port 3003 so it can run beside `npm run dev`.
loadEnvConfig(process.cwd());

const PORT = 3003;

export default defineConfig({
  testDir: "./e2e",
  // One shared database: tests run one at a time, in file order.
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run e2e:prepare && npx next build && npx next start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    timeout: 600_000,
    // E2E_REUSE=1 runs against an already-started e2e server (debugging).
    reuseExistingServer: Boolean(process.env.E2E_REUSE),
    stdout: "pipe",
    env: {
      DATABASE_URL: process.env.E2E_DATABASE_URL ?? "",
      UPLOADS_DIR: ".uploads-e2e",
      BLOB_READ_WRITE_TOKEN: "",
    },
  },
});
