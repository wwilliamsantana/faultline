import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("investigate the discount incident", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Open incident", { exact: false }).click();
  await expect(page.getByText(/checkout #814/)).toBeVisible();
  await page.getByLabel("Ticket width").press("ArrowRight");
  await expect(page.getByLabel("Ticket width")).toHaveValue("41");
  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByRole("status")).toContainText("3 / 7 passed");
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
  await page.setViewportSize({ width: 320, height: 700 });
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
