import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("the first screen offers the two deals: buy and sell", async ({ page }) => {
    await page.goto("/");
    const first = page.getByTestId("walk-caption-0");
    await expect(first.getByRole("heading", { name: "Buy or sell a home in Chennai" })).toBeVisible();
    await expect(first.getByRole("link", { name: "I want to sell" })).toHaveAttribute("href", "/sell");
    await first.getByRole("link", { name: "I want to buy" }).click();
    await expect(page).toHaveURL(/\/buy$/);
  });

  test("after the walk the screen splits into a buyer door and a seller door", async ({ page }) => {
    await page.goto("/");
    const fork = page.locator("#start");
    await expect(fork.getByRole("link")).toHaveCount(2);
    await fork.getByRole("link", { name: /Buy a home/ }).click();
    await expect(page).toHaveURL(/\/buy$/);
    await page.goBack();
    await fork.getByRole("link", { name: /Sell your property/ }).click();
    await expect(page).toHaveURL(/\/sell$/);
  });

  test("a service opens the form with its answer already chosen", async ({ page }) => {
    await page.goto("/");
    await page.locator("#services").getByRole("link", { name: /Construction & Development/ }).click();
    await expect(page).toHaveURL(/\/buy\?need=/);
    await expect(page.locator("#needType")).toContainText("Construction on my own land");
  });

  test("shows the three confirmed totals and nothing invented", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("stat-projects")).toContainText("10+");
    await expect(page.getByTestId("stat-units-built")).toContainText("30+");
    await expect(page.getByTestId("stat-districts-served")).toContainText("4");
  });

  test("CTA banner WhatsApp button has a valid wa.me link", async ({ page }) => {
    await page.goto("/");
    const cta = page.locator('a[data-wa-label="bottom-banner"]');
    await expect(cta).toHaveAttribute("href", /^https:\/\/wa\.me\/919840055269\?text=/);
    await expect(cta).toHaveAttribute("target", "_blank");
  });
});
