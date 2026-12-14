import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const incident = "/challenges/the-missing-discount";
test("check accessibility on all three routes", async ({ page }) => {
  test.setTimeout(90000);
  for (const path of ["/", "/challenges", incident]) {
    await page.goto(path);
    if (path === incident) await page.locator(".monaco-editor").first().waitFor();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map(v => [path, v.id, v.nodes.slice(0, 2).map(n => n.target)])).toEqual([]);
  }
});

test("timeout leaves the UI usable and edits cancel pending runs", async ({ page }) => {
  await page.goto(incident);
  const editor = page.locator(".monaco-editor").first();
  await editor.click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("while(true){}");
  const run = page.getByRole("button", { name: "Run tests" });
  await run.click();
  await expect(page.getByText(/Time limit reached/)).toBeVisible();
  await run.click();
  await editor.click();
  await page.keyboard.insertText(" ");
  await expect(page.getByText("Ready to test")).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(run).toBeEnabled();
});
