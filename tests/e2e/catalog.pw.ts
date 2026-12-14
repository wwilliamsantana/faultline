import { test, expect } from "@playwright/test";

test("combine filters, clear and open an incident", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByText(/Incident queue/).click();
  await page.getByLabel("Category").selectOption("Arithmetic");
  await page.getByLabel("Difficulty").selectOption("hard");
  await expect(page.getByText(/No matching/)).toBeVisible();
  await page.getByText("Clear filters").click();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByText("The Missing Discount").click();
  await expect(page).toHaveURL(/the-missing-discount$/);
});
