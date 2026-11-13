import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/lib/db/schema.d1.ts",
  out: "./drizzle/d1",
  strict: true,
  verbose: false,
});

