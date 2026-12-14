import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile("src/app/globals.css", "utf8");
function luminance(name) {
  const hex = css.match(new RegExp("--" + name + ": #([0-9a-f]{6})"))[1];
  const [r, g, b] = hex.match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}
for (const bg of ["bg", "surface"]) {
  for (const fg of ["text", "muted", "accent", "success", "error", "control"]) {
    const ratio = (luminance(fg) + .05) / (luminance(bg) + .05);
    console.log(fg, bg, ratio.toFixed(2));
    assert.ok(ratio >= (fg === "control" ? 3 : 4.5));
  }
}
const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.setContent(`<style>${css}</style><main class="panel">
    <button class="action primary">Run tests</button>
    <button class="action" disabled>Submit solution</button>
    <button class="action">Reset code</button>
    <p>${"LongContent".repeat(100)}</p></main>`);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "Run tests");
    assert.equal(await page.locator(":focus").evaluate(el => getComputedStyle(el).outlineWidth), "3px");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "Reset code");
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
    await page.locator(":focus").evaluate(el => el.blur());
    await page.setContent(await page.content());
  }
} finally {
  await browser.close();
}
