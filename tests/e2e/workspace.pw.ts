import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("investigate the discount incident", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Open incident", { exact: false }).click();
  await expect(page.getByText(/checkout #814/)).toBeVisible();
  const divider = page.getByRole("separator", { name: "Ticket width" });
  await divider.press("ArrowRight");
  await expect(divider).toHaveAttribute("aria-valuenow", "41");
  await divider.hover();
  await expect(divider).toHaveCSS("cursor", "col-resize");
  const width = await page.locator(".split").evaluate(el => el.clientWidth);
  await page.mouse.down();
  await page.mouse.move(width * 0.6, 240, { steps: 6 });
  await page.mouse.up();
  await expect(divider).toHaveAttribute("aria-valuenow", "60");
  await divider.dblclick();
  await expect(divider).toHaveAttribute("aria-valuenow", "40");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByRole("status")).toContainText("3 / 7 passed");
  await expect(page.getByRole("button", { name: "Submit solution" })).toBeDisabled();
  await expect(page.getByText(/Received 149.9/)).toBeVisible();
  await page.locator(".monaco-editor").first().click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("function applyDiscount(x){return 0;}");
  await expect(page.getByText("Ready to test")).toBeVisible();
  await expect(page.getByText(/Modified/)).toBeVisible();
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.locator(".split [role=status]").last()).toContainText("1 / 7 passed");
  await page.locator(".monaco-editor").first().click();
  await page.keyboard.press("Control+a");
  const reference = await readFile("tests/fixtures/bug-001.js.txt", "utf8");
  await page.keyboard.insertText(reference.replace(/\s+/g, " "));
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("7 / 7 passed")).toBeVisible();
  await expect(page.getByText("Root cause", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Submit solution" }).click();
  await expect(page.getByText("Root cause", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Next bug/ })).toHaveAttribute("href", "/challenges/the-invisible-user");
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByText("Reset code").click();
  await expect(page.getByText(/Modified/)).toBeVisible();
  page.once("dialog", dialog => dialog.accept());
  await page.getByText("Reset code").click();
  await expect(page.getByText(/Modified/)).toHaveCount(0);
  await expect(page.getByText("Root cause", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByText("3 / 7 passed")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(divider).toBeHidden();
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.getByText("checkout.js")).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByRole("button", { name: "Ticket" }).click();
  for (let i = 1; i <= 3; i++) {
    await page.getByText("Show next hint").click();
    await expect(page.locator("article li")).toHaveCount(i);
  }
  await expect(page.getByText("All hints shown")).toBeDisabled();
  await expect(page.getByText(/checkout #814/)).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
});

for (const [id, slug, destination] of [
  ["001", "the-missing-discount", /the-invisible-user$/],
  ["010", "the-slow-search", /the-unwanted-retry$/],
  ["020", "the-wasted-tokens", /challenges$/],
] as const) {
  test("advance after submitting BUG-" + id, async ({ page }) => {
    await page.goto("/challenges/" + slug);
    await page.getByRole("button", { name: "Português do Brasil" }).click();
    const editor = page.locator(".monaco-editor").first();
    const submit = page.getByRole("button", { name: "Enviar solução" });
    const run = page.getByRole("button", { name: "Executar testes" });
    const advance = page.getByRole("link", { name: /Próximo bug|Voltar ao catálogo/ });
    await editor.click();
    await page.keyboard.press("Control+a");
    const code = await readFile("tests/fixtures/bug-" + id + ".js.txt", "utf8");
    await page.keyboard.insertText(code.replace(/\s+/g, " "));
    await run.click();
    await expect(submit).toBeEnabled();
    await expect(advance).toHaveCount(0);
    await submit.click();
    await expect(page.getByText(/Solução aprovada/)).toBeVisible();
    if (id === "001") {
      await editor.click();
      await page.keyboard.press("Control+End");
      await page.keyboard.insertText(" ");
      await expect(advance).toHaveCount(0);
      await expect(submit).toBeDisabled();
      await run.click();
      await submit.click();
      await expect(advance).toContainText("BUG-002");
      await page.setViewportSize({ width: 320, height: 700 });
      await page.getByRole("button", { name: "Código", exact: true }).click();
      expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
    }
    await advance.click();
    await expect(page).toHaveURL(destination);
    if (id === "001") await expect(page.getByRole("heading", { name: "O usuário invisível" })).toBeVisible();
  });
}
