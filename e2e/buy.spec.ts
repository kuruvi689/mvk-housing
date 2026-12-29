import { test, expect } from "@playwright/test";

const card = (slug: string) => `project-card-${slug}`;

test.describe("Projects page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/buy");
  });

  test("shows all 3 real projects, the open one first", async ({ page }) => {
    const cards = page.getByTestId(/^project-card-/);
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toHaveAttribute("data-testid", card("kundrathur-villa"));
  });

  test("filters narrow the list, and All brings everything back", async ({ page }) => {
    await page.getByRole("button", { name: "3BHK", exact: true }).click();
    await expect(page.getByTestId(/^project-card-/)).toHaveCount(1);
    await expect(page.getByTestId(card("subam-house"))).toBeVisible();
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.getByTestId(/^project-card-/)).toHaveCount(3);
  });

  test("an empty result offers WhatsApp", async ({ page }) => {
    await page.getByRole("button", { name: "3BHK", exact: true }).click();
    await page.getByRole("button", { name: "₹1 Cr & above" }).click();
    await expect(page.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/919840055269\?text=/
    );
  });

  test("a delivered project asks for a similar home and shows no approval claim", async ({ page }) => {
    await page.getByTestId(card("subam-house")).click();
    await expect(page).toHaveURL(/\/projects\/subam-house$/);
    await expect(page.getByRole("link", { name: "Ask for a similar home" })).toHaveAttribute("href", /similar%20home/);
    const text = await page.locator("body").innerText();
    for (const claim of ["RERA", "CMDA", "GST"]) expect(text).not.toContain(claim);
  });

  test("the open villa asks for photos by name", async ({ page }) => {
    await page.getByTestId(card("kundrathur-villa")).click();
    await expect(page).toHaveURL(/\/projects\/kundrathur-villa$/);
    await expect(page.getByRole("link", { name: "Ask for photos on WhatsApp" })).toHaveAttribute(
      "href",
      /Kundrathur%20Villa/
    );
  });
});
