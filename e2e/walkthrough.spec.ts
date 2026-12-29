import { test, expect, type Page } from "@playwright/test";

const caption = (page: Page, i: number) => page.getByTestId(`walk-caption-${i}`);

/** Rough fingerprint of what the canvas shows, plus whether it is all black or empty. */
const canvasState = (page: Page) =>
  page.locator("canvas").evaluate((el) => {
    const c = el as HTMLCanvasElement;
    const small = document.createElement("canvas");
    small.width = small.height = 16;
    const ctx = small.getContext("2d")!;
    ctx.drawImage(c, 0, 0, 16, 16);
    const d = Array.from(ctx.getImageData(0, 0, 16, 16).data);
    return { print: d.join(), max: Math.max(...d.filter((_, i) => i % 4 !== 3)) };
  });

test.describe("Home walkthrough", () => {
  test("each room button scrolls to its room, with one caption at a time", async ({ page }) => {
    await page.goto("/");
    const rooms = ["Exterior", "Living", "Kitchen", "Master Suite", "Whole House"];
    const seen = new Set<string>();
    for (const i of [1, 2, 3, 4, 0]) {
      const button = page.getByRole("button", { name: rooms[i], exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-current", "true", { timeout: 10_000 });
      await expect(caption(page, i)).toHaveCSS("opacity", "1", { timeout: 10_000 });
      for (const other of [0, 1, 2, 3, 4].filter((n) => n !== i)) {
        await expect(caption(page, other)).toBeHidden();
      }
      // The picture must settle on the room's own frame, not a leftover one.
      const wanted = Math.round([0, 0.33, 0.49, 0.81, 0.95][i] * 598);
      await expect
        .poll(async () => Math.abs(Number(await page.locator("canvas").getAttribute("data-frame")) - wanted), { timeout: 10_000 })
        .toBeLessThanOrEqual(1);
      const state = await canvasState(page);
      expect(state.max).toBeGreaterThan(40);
      seen.add(state.print);
    }
    expect(seen.size).toBe(5);
  });

  test("keeps the nearest loaded frame when later frames never arrive", async ({ page }) => {
    await page.route(/frame_0(0[2-9]|[1-5])\d+\.webp/, (route) => route.abort());
    await page.goto("/");
    await page.getByRole("button", { name: "Whole House" }).click();
    await expect(caption(page, 4)).toHaveCSS("opacity", "1", { timeout: 10_000 });
    expect((await canvasState(page)).max).toBeGreaterThan(40);
  });

  test("Skip the walk leaves the walkthrough", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Skip the walk" }).click();
    await expect(page.getByRole("heading", { name: "Are you buying or selling?" })).toBeInViewport({ timeout: 10_000 });
  });

  test("reduced motion: one still screen, no frame streaming, buttons swap the picture", async ({ page }) => {
    const frames = new Set<string>();
    page.on("request", (r) => r.url().includes("/frames/") && frames.add(r.url()));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(frames.size).toBe(1);
    const height = await page.locator("section").first().evaluate((el) => el.clientHeight);
    expect(height).toBe(page.viewportSize()!.height);
    await page.getByRole("button", { name: "Kitchen" }).click();
    await expect(caption(page, 2)).toHaveCSS("opacity", "1", { timeout: 10_000 });
    await expect.poll(() => frames.size).toBe(2);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("after the walkthrough the wheel moves the page at a medium pace, and both ends are reachable", async ({ page, isMobile }) => {
    test.skip(isMobile, "mouse wheel only");
    await page.goto("/");
    const heroEnd = await page.locator("#walkthrough").evaluate((el) => el.getBoundingClientRect().bottom + scrollY - innerHeight);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), heroEnd);
    const y = () => page.evaluate(() => window.scrollY);
    await page.mouse.move(400, 400);
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, 100);
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(1200);
    const moved = (await y()) - heroEnd;
    expect(moved).toBeGreaterThan(240);
    expect(moved).toBeLessThan(360);

    // Back up into the walkthrough, where normal scrolling takes over.
    for (let i = 0; i < 14; i++) {
      await page.mouse.wheel(0, -100);
      await page.waitForTimeout(120);
    }
    await expect.poll(y).toBeLessThan(heroEnd - 50);

    // The very bottom can still be reached.
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight - innerHeight - 200, behavior: "instant" }));
    for (let i = 0; i < 8; i++) {
      await page.mouse.wheel(0, 100);
      await page.waitForTimeout(120);
    }
    await expect.poll(() => page.evaluate(() => Math.abs(document.documentElement.scrollHeight - innerHeight - scrollY))).toBeLessThan(2);
  });
});
