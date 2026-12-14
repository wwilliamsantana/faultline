import { defineConfig } from "@playwright/test";

export default defineConfig({
  workers: 1,
  timeout: 60000,
  testDir: "./tests/e2e",
  testMatch: "**/*.pw.ts",
  use: { baseURL: "http://localhost:3000", channel: process.platform === "win32" ? "msedge" : undefined },
  webServer: process.env.FAULTLINE_USE_LOCAL === "1" ? undefined : [
    { command: "node scripts/runner.mjs", url: "http://127.0.0.1:4317" },
    { command: "node node_modules/next/dist/bin/next start -H localhost", url: "http://localhost:3000" },
  ],
});
