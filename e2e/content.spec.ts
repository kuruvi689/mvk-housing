import { test, expect } from "@playwright/test";

const pages = ["/", "/buy", "/sell", "/projects", "/projects/subam-house", "/projects/vk-maruthi", "/projects/kundrathur-villa", "/contact"];

test.describe("Business site, not a portfolio", () => {
  for (const path of [...pages, "/about"]) {
    test(`${path} makes no approval, age, price or availability claim`, async ({ page }) => {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      for (const claim of [/RERA/i, /CMDA/i, /\bGST\b/, /since\s+20\d\d/i, /₹\s?(96|88|1\.32)/, /sold out/i, /open for enquiry/i, /open now/i, /\bone left\b/i]) {
        expect(text).not.toMatch(claim);
      }
      expect(await page.locator('script[type="application/ld+json"]').allInnerTexts().then((t) => t.join())).not.toMatch(/"Offer"|InStock|SoldOut/);
    });
  }

  for (const path of pages) {
    test(`${path} speaks as the company, not as one person`, async ({ page }) => {
      await page.goto(path);
      expect(await page.locator("body").innerText()).not.toMatch(/Mahendran|founder/i);
    });
  }

  test("the founder is named once, on the About page", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText("Mahendran M.A")).toHaveCount(1);
  });
});

test("projects page is a showcase of the three real projects", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByTestId(/^project-card-/)).toHaveCount(3);
  await page.getByTestId("project-card-subam-house").click();
  await expect(page).toHaveURL(/\/projects\/subam-house$/);
  await expect(page.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute("href", /similar%20home/);
});

test("every page can be read in Tamil", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mvk-housing-lang", "ta"));
  for (const path of [...pages, "/about"]) {
    await page.goto(path);
    await expect(page.locator("html"), path).toHaveAttribute("lang", "ta");
    // English is left only in names, places and figures.
    const english = await page.locator("main").innerText().then((t) => t.match(/\b(the|your|and|we|with|for|of|you)\b/gi) ?? []);
    expect(english, path).toEqual([]);
  }
});
