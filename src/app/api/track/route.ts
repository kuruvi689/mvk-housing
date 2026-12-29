import { NextResponse } from "next/server";
import { appendWhatsAppClick } from "@/lib/enquirySheet";

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  if (!process.env.MVK_COMPOSIO_API_KEY) {
    return NextResponse.json({ ok: true, logged: false });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const page = clean(body.page, 120);
  if (!page.startsWith("/")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    await appendWhatsAppClick({
      page,
      button: clean(body.button, 80),
      message: clean(body.message, 300),
      lang: clean(body.lang, 5),
      referrer: clean(request.headers.get("referer"), 200),
    });
  } catch (error) {
    console.error("[track] sheet log failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
