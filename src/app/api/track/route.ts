import { NextResponse } from "next/server";
import { appendWhatsAppClick } from "@/lib/enquirySheet";
import { clean, readGuarded } from "@/lib/guard";

export async function POST(request: Request) {
  const body = await readGuarded(request);
  if (body instanceof NextResponse) return body;

  const page = clean(body.page, 120);
  if (!page.startsWith("/")) return NextResponse.json({ ok: false }, { status: 400 });
  if (!process.env.MVK_COMPOSIO_API_KEY) return NextResponse.json({ ok: true, logged: false });

  try {
    await appendWhatsAppClick({
      page,
      button: clean(body.button, 80),
      message: clean(body.message, 300),
      lang: clean(body.lang, 5),
      referrer: clean(request.headers.get("referer"), 200),
    });
  } catch (error) {
    console.error("[track] sheet log failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
