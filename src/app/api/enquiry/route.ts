import { NextResponse } from "next/server";
import { appendBuyerEnquiry, appendSellerEnquiry } from "@/lib/enquirySheet";

function requireString(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Missing required field: ${key}`);
  }
  return value.trim().slice(0, 300);
}

function optional(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, 500) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  // Optional backup log to a Google Sheet. Without the key the site still works:
  // every enquiry reaches the client on WhatsApp from the browser.
  if (!process.env.MVK_COMPOSIO_API_KEY) {
    return NextResponse.json({ ok: true, logged: false });
  }

  try {
    if (body.type === "buyer") {
      await appendBuyerEnquiry({
        name: requireString(body, "name"),
        phone: requireString(body, "phone"),
        location: optional(body, "location"),
        budget: optional(body, "budget"),
        needType: optional(body, "needType"),
        expectations: optional(body, "expectations"),
      });
    } else if (body.type === "seller") {
      await appendSellerEnquiry({
        name: requireString(body, "name"),
        address: requireString(body, "address"),
        phone: requireString(body, "phone"),
        location: optional(body, "location"),
        configuration: optional(body, "configuration"),
        area: optional(body, "area"),
        furnishing: optional(body, "furnishing"),
        propertyType: optional(body, "propertyType"),
        price: optional(body, "price"),
        docsReady: optional(body, "docsReady"),
      });
    } else {
      return NextResponse.json({ ok: false, error: "Invalid enquiry type" }, { status: 400 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[enquiry] backup log failed:", message);
    return NextResponse.json({ ok: false, error: "Backup log failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
