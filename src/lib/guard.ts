import { NextResponse } from "next/server";

const MAX_BYTES = 8_000;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;

// shortcut: counted per running server, so a large attack spread over many servers gets past it.
// Add a Vercel Firewall rate limit rule for /api if the sheet ever fills with junk.
const hits = new Map<string, number[]>();

function tooMany(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  if (hits.size > 5_000) hits.clear();
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

const refuse = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

/**
 * The door for every public API route: only this site's own pages, only small JSON objects,
 * and only a few a minute from one visitor. Returns the body, or the refusal to send back.
 */
export async function readGuarded(request: Request): Promise<Record<string, unknown> | NextResponse> {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) {
    return refuse(403, "Not allowed");
  }
  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(`${new URL(request.url).pathname} ${visitor}`)) return refuse(429, "Too many requests");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return refuse(415, "Send JSON");
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return refuse(413, "Too large");

  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) return refuse(413, "Too large");
    const body: unknown = JSON.parse(text);
    if (typeof body === "object" && body !== null && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // falls through to the refusal below
  }
  return refuse(400, "Invalid JSON body");
}

/** Visitor text as one clean line: no control characters, and never longer than `max`. */
export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f\s]+/g, " ").trim().slice(0, max) : "";
}
