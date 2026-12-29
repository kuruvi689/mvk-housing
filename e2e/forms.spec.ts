import { test, expect, type Page } from "@playwright/test";

/** Nothing leaves the test: the enquiry log and WhatsApp are both faked. */
async function fake(page: Page) {
  await page.route("**/api/enquiry", (r) => r.fulfill({ json: { ok: true } }));
  await page.route("https://wa.me/**", (r) => r.fulfill({ contentType: "text/html", body: "whatsapp" }));
}
const sent = (page: Page) => new URL(page.url()).searchParams.get("text") ?? "";

test("buyer form: three fields are enough, and WhatsApp gets the message", async ({ page }) => {
  await fake(page);
  await page.goto("/buy");
  await page.getByLabel("Your name").fill("Test Buyer");
  await page.getByLabel("Phone number").fill("+91 98765 43210");
  await page.getByLabel("What you need").selectOption("Land");
  await page.getByTestId("intake-submit").click();
  await page.waitForURL(/wa\.me\/919840055269/);
  expect(sent(page)).toContain("New buyer enquiry");
  expect(sent(page)).toContain("Phone: +91 98765 43210");
  expect(sent(page)).toContain("Looking for: Land");
});

test("seller form: optional details are folded away but still sent", async ({ page }) => {
  await fake(page);
  await page.goto("/sell");
  await expect(page.getByLabel("Expected price")).toBeHidden();
  await page.getByLabel("Your name").fill("Test Seller");
  await page.getByLabel("Phone number").fill("9876543210");
  await page.getByLabel("Property type").selectOption("Villa");
  await page.getByLabel("Exact address of the property").fill("1 Test Street");
  await page.getByText("Add more details (optional)").click();
  await page.getByLabel("Expected price").fill("₹85 Lakhs");
  await page.getByTestId("intake-submit").click();
  await page.waitForURL(/wa\.me\/919840055269/);
  expect(sent(page)).toContain("Property address: 1 Test Street");
  expect(sent(page)).toContain("Expected price: ₹85 Lakhs");
});

test("mistakes are explained next to the field, focus goes to the first one, and nothing is sent", async ({ page }) => {
  await fake(page);
  await page.goto("/sell");
  await page.getByTestId("intake-submit").click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await expect(page.locator("form [role=alert]")).toHaveCount(4);
  await page.getByLabel("Your name").fill("Test Seller");
  await expect(page.locator("form [role=alert]")).toHaveCount(3);
  await expect(page).toHaveURL(/\/sell$/);
});

test("phone field refuses letters and short numbers, accepts common formats", async ({ page }) => {
  await page.goto("/sell");
  const phone = page.getByLabel("Phone number");
  for (const [value, ok] of [["abc", false], ["98765", false], ["9876543210", true], ["+91 98765-43210", true], ["(044) 2345 6789", true]] as const) {
    await phone.fill(value);
    await phone.blur();
    await expect(phone, value).toHaveAttribute("aria-invalid", String(!ok));
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a submit never puts personal details in the page address", async ({ page }) => {
    await page.goto("/sell");
    await page.getByLabel("Your name").fill("Test Seller");
    await page.getByLabel("Phone number").fill("9876543210");
    await page.getByTestId("intake-submit").click();
    expect(page.url()).not.toMatch(/Test|9876543210/);
  });
});
