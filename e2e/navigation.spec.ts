import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("header links go to the right pages", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav only — mobile nav covered separately");
    await page.goto("/");
    const header = page.locator("header");
    await header.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);

    await page.locator("header").getByRole("link", { name: "Services" }).click();
    await expect(page.getByRole("heading", { name: "More than buying and selling" })).toBeInViewport({ timeout: 10_000 });

    await page.locator("header").getByRole("link", { name: "Sell" }).click();
    await expect(page).toHaveURL(/\/sell$/);

    await page.locator("header").getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
  });

  test("language toggle switches nav text and persists across reload", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop nav only — mobile nav covered separately");
    await page.goto("/");
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: "Projects" })).toBeVisible();

    await header.getByRole("radio", { name: "தமிழ்" }).click();
    await expect(
      header.getByRole("link", { name: "திட்டங்கள்" })
    ).toBeVisible();

    await page.reload();
    await expect(
      page.locator("header").getByRole("link", { name: "திட்டங்கள்" })
    ).toBeVisible();
  });

  test("mobile menu opens and links work", async ({ page, isMobile }) => {
    test.skip(!isMobile, "desktop nav already covered above");
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Sell" }).click();
    await expect(page).toHaveURL(/\/sell$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("footer social and contact links point to real destinations", async ({ page }) => {
    await page.goto("/");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator('#contact a[href*="instagram.com/vmk_housing"]')).toBeVisible();
    await expect(page.locator('#contact a[href*="facebook.com"]')).toBeVisible();
    await expect(page.locator('#contact a[href="tel:+919840055269"]')).toBeVisible();
    await expect(page.locator('#contact a[href="mailto:jawmahaae@gmail.com"]')).toBeVisible();
  });
});
