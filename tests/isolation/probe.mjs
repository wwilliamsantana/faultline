import { chromium } from "@playwright/test";
import { build } from "esbuild";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

const runner = await build({
  entryPoints: ["src/features/execution/worker.ts"], bundle: true,
  write: false, format: "esm", platform: "browser",
});
const client = await build({
  entryPoints: ["src/features/execution/run.ts"], bundle: true,
  write: false, globalName: "client", platform: "browser",
});

const bundle = await build({
  entryPoints: ["tests/isolation/worker.mjs"],
  bundle: true, write: false, format: "esm", platform: "browser",
});
const browser = await chromium.launch({
  channel: process.platform === "win32" ? "msedge" : undefined,
});
try {
  console.log("Browser", browser.version());
  const page = await browser.newPage();
  const requests = [];
  page.on("pageerror", error => console.error(error.message));
  await page.route("**/*", route => {
    const url = route.request().url();
    if (url === "https://runner.test/run.js") return route.fulfill({
      contentType: "text/javascript", body: runner.outputFiles[0].text,
      headers: { "Content-Security-Policy": "default-src 'none'; script-src 'wasm-unsafe-eval'" },
    });
    if (url === "https://runner.test/worker.js") return route.fulfill({
      contentType: "text/javascript", body: bundle.outputFiles[0].text,
      headers: { "Content-Security-Policy": "default-src 'none'; script-src 'wasm-unsafe-eval'; connect-src 'none'" },
    });
    if (url === "https://runner.test/") return route.fulfill({
      contentType: "text/html", body: "<main></main>",
      headers: { "Content-Security-Policy": "default-src 'none'; worker-src 'self'" },
    });
    requests.push(url);
    return route.abort();
  });
  await page.goto("https://runner.test/");
  async function probe(source, expected, cancel = false, count = 1) {
    const start = Date.now();
    const result = await page.evaluate(({ source, cancel, count }) => new Promise(resolve => {
      if (source.length > 16384 || count > 32) return resolve("oversize");
      const worker = new Worker("/worker.js", { type: "module" });
      const finish = value => {
        clearTimeout(timer);
        worker.terminate();
        resolve(value);
      };
      const timer = setTimeout(() => finish("watchdog"), 3000);
      worker.onerror = event => finish("worker error: " + event.message);
      worker.onmessage = event => {
        if (event.data !== "ready") return finish(event.data);
        worker.onmessage = message => {
          if (typeof message.data !== "string") return finish("invalid");
          document.querySelector("main").textContent = message.data;
          finish(message.data);
        };
        worker.postMessage(source);
        if (cancel) setTimeout(() => finish("cancelled"), 10);
      };
    }), { source, cancel, count });
    console.log(expected, Date.now() - start, "ms");
    assert.equal(result, expected);
  }
  await probe("'ready again'", "ready again");
  await probe("while(true){}", "timeout");
  await probe("while(true){}", "cancelled", true);
  await probe("new ArrayBuffer(16 * 1024 * 1024)", "error");
  await probe("'x'.repeat(4097)", "overflow");
  await probe(" ".repeat(16385), "oversize");
  await probe("''", "oversize", false, 33);
  await probe("'<b>literal</b>'", "<b>literal</b>");
  assert.equal(await page.locator("main b").count(), 0);
  await probe("String([fetch, document])", "error");
  await probe("String(['fetch','XMLHttpRequest','WebSocket','document','localStorage','postMessage','process','require','importScripts'].every(k => !(k in globalThis)))", "true");
  await probe("import data from 'https://example.invalid/module.js'", "error");
  await probe("'recovered'", "recovered");
  await page.evaluate(client.outputFiles[0].text + "\nglobalThis.client = client; void 0;");
  const item = JSON.parse(await readFile("src/content/challenges/bug-001.json", "utf8"));
  const reference = await readFile("tests/fixtures/bug-001.js.txt", "utf8");
  for (const [code, status] of [
    [item.files[0].content, "failed"], ["while(true){}", "timeout"],
    [reference, "passed"],
  ]) {
    const result = await page.evaluate(({ code, tests }) =>
      globalThis.client.runChallenge(code, tests, 1,
        () => new Worker("/run.js", { type: "module" }), new AbortController().signal),
      { code, tests: item.tests });
    console.log(result.status, result.cases?.length);
    assert.equal(result.status, status);
    if (status === "failed") assert.equal(result.cases[0].actual, 149.9);
  }
  for (const file of (await readdir("src/content/challenges")).sort()) {
    if (!/^bug-\d{3}\.json$/.test(file) || file === "bug-001.json") continue;
    const slug = file.slice(0, -5);
    const fixture = JSON.parse(await readFile("src/content/challenges/" + slug + ".json", "utf8"));
    const solution = await readFile("tests/fixtures/" + slug + ".js.txt", "utf8");
    for (const [code, expected] of [[fixture.files[0].content, "failed"], [solution, "passed"]]) {
      const result = await page.evaluate(({ code, tests, target }) =>
        globalThis.client.runChallenge(code, tests, 1,
          () => new Worker("/run.js", { type: "module" }), new AbortController().signal, target),
        { code, tests: fixture.tests, target: fixture.target });
      console.log(slug, result.status, result.cases?.length);
      assert.equal(result.status, expected);
      assert.ok(result.cases.every(c => c.actual !== null));
    }
  }
  assert.deepEqual(requests, []);
} finally {
  await browser.close();
}
