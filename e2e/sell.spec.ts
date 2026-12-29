import { test, expect } from "@playwright/test";

test("sell page shows the seller fields only, and no project cards", async ({ page }) => {
  await page.goto("/sell");
  await expect(page.getByLabel("Exact address of the property")).toBeVisible();
  await expect(page.getByLabel("Your budget")).toHaveCount(0);
  await expect(page.getByTestId(/project-card-/)).toHaveCount(0);
});
