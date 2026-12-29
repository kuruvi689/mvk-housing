import { test, expect, type APIRequestContext } from "@playwright/test";

const site = "http://localhost:3100";
const buyer = { type: "buyer", name: "Test", phone: "9876543210" };

/** Each test plays a different visitor, so one test's requests never use up another's limit. */
let visitor = 0;
const send = (request: APIRequestContext, data: unknown, headers: Record<string, string> = {}, path = "/api/enquiry") =>
  request.post(path, {
    data: typeof data === "string" ? data : JSON.stringify(data),
    headers: { origin: site, "content-type": "application/json", "x-forwarded-for": `test-${test.info().project.name}-${visitor}`, ...headers },
  });

test.beforeEach(() => {
  visitor = Math.floor(Math.random() * 1e9);
});

test("every page tells the browser to refuse outside scripts and frames", async ({ request }) => {
  for (const path of ["/", "/sell", "/projects/subam-house"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("connect-src 'self'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  }
});

test("the enquiry door refuses other sites, junk and oversized messages", async ({ request }) => {
  for (const path of ["/api/enquiry", "/api/track"]) {
    expect((await send(request, buyer, { origin: "https://evil.example" }, path)).status()).toBe(403);
    expect((await send(request, buyer, { origin: "null" }, path)).status()).toBe(403);
    expect((await send(request, buyer, { "content-type": "text/plain" }, path)).status()).toBe(415);
    expect((await send(request, "{not json", {}, path)).status()).toBe(400);
    expect((await send(request, "[1]", {}, path)).status()).toBe(400);
    expect((await send(request, { ...buyer, name: "x".repeat(9000) }, {}, path)).status()).toBe(413);
  }
});

test("the enquiry door checks the fields itself", async ({ request }) => {
  expect((await send(request, { ...buyer, phone: "call me" })).status()).toBe(400);
  expect((await send(request, { ...buyer, name: " " })).status()).toBe(400);
  expect((await send(request, { ...buyer, type: "seller" })).status()).toBe(400);
  expect((await send(request, { ...buyer, type: "admin" })).status()).toBe(400);
  // A filled hidden field means a bot: told "ok", never saved.
  expect(await (await send(request, { ...buyer, website: "spam" })).json()).toEqual({ ok: true, logged: false });
});

test("one visitor cannot flood it", async ({ request }) => {
  const codes: number[] = [];
  for (let i = 0; i < 12; i++) codes.push((await send(request, { type: "none" })).status());
  expect(codes.slice(0, 10)).toEqual(Array(10).fill(400));
  expect(codes.slice(10)).toEqual([429, 429]);
});
