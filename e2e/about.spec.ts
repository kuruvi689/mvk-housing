import { test, expect } from "@playwright/test";

test("about page shows the real founder, his quote and services, and no founding year", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "Mahendran M.A" })).toBeVisible();
  await expect(page.getByText(/We don’t just sell properties/)).toBeVisible();
  for (const item of ["Plots & Properties", "Construction & Development", "Homes & Apartments", "Real Estate Consultancy"]) {
    await expect(page.getByText(item)).toBeVisible();
  }
  expect(await page.locator("body").innerText()).not.toMatch(/since\s+20\d\d/i);
});
