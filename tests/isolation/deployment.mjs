import { chromium } from "@playwright/test";
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { deploymentOrigins } from "../../src/features/execution/origins.ts";

const app = "https://app.test";
const runner = "https://runner.test";
for (const invalid of [undefined, app, "http://runner.test", runner + "/", runner + "/path", "https://*.test"]) {
  assert.throws(() => deploymentOrigins(app, invalid));
}
const output = await mkdtemp(join(tmpdir(), "faultline-"));
const env = { NEXT_PUBLIC_APP_ORIGIN: app, NEXT_PUBLIC_RUNNER_ORIGIN: runner };
try {
  execFileSync(process.execPath, ["scripts/build-runner.mjs"], {
    env: { ...process.env, ...env, FAULTLINE_TEST_OUTPUT: output },
  });
  const config = JSON.parse(await readFile(join(output, "config.json"), "utf8"));
  assert.equal(config.version, 3);
  const client = await build({
    stdin: {
      contents: 'export { createRunner } from "./src/features/execution/runner"; export { runChallenge } from "./src/features/execution/run";',
      resolveDir: process.cwd(),
    },
    bundle: true, write: false, globalName: "client",
    define: Object.fromEntries(Object.entries(env).map(([key, value]) => ["process.env." + key, JSON.stringify(value)])),
  });
  const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined });
  try {
    const page = await browser.newPage();
    const unexpected = [];
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if ([app, "https://other.test"].includes(url.origin)) {
        return route.fulfill({ contentType: "text/html", body: "<body></body>" });
      }
      if (url.origin !== runner || !["/", "/worker.js", "/bridge.js"].includes(url.pathname)) {
        unexpected.push(url.href);
        return route.abort();
      }
      const rule = config.routes.find(r => r.src && new RegExp(r.src).test(url.pathname));
      const file = rule.dest ?? url.pathname;
      return route.fulfill({
        headers: rule.headers, contentType: file.endsWith(".js") ? "text/javascript" : "text/html",
        body: await readFile(join(output, "static", file)),
      });
    });
    const fixture = JSON.parse(await readFile("src/content/challenges/bug-001.json", "utf8"));
    const ref = await readFile("tests/fixtures/bug-001.js.txt", "utf8");
    for (const origin of [app, "https://other.test"]) {
      await page.goto(origin);
      await page.addScriptTag({ content: client.outputFiles[0].text });
      const run = code => page.evaluate(({ code, tests }) => globalThis.client.runChallenge(
        code, tests, 1, globalThis.client.createRunner, new AbortController().signal,
      ), { code, tests: fixture.tests });
      if (origin === app) {
        assert.equal((await run(fixture.files[0].content)).status, "failed");
        assert.equal((await run(ref)).status, "passed");
        assert.equal((await run("while(true){}")).status, "timeout");
        assert.equal((await run(ref)).status, "passed");
      } else {
        assert.equal((await run(ref)).status, "execution-error");
        const blocked = page.waitForEvent("console", msg => msg.text().includes("frame-ancestors"), { timeout: 5000 });
        await page.evaluate(src => {
          const frame = document.createElement("iframe");
          frame.src = src;
          document.body.append(frame);
        }, runner);
        await blocked;
      }
    }
    assert.deepEqual(unexpected, []);
    console.log("Deployment origins, static runner, timeout recovery and frame restrictions passed.");
  } finally {
    await browser.close();
  }
} finally {
  await rm(output, { recursive: true, force: true });
}