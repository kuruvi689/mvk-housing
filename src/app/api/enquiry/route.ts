import { NextResponse } from "next/server";
import { appendBuyerEnquiry, appendSellerEnquiry } from "@/lib/enquirySheet";
import { clean, readGuarded } from "@/lib/guard";
import { isPhone } from "@/lib/phone";

export async function POST(request: Request) {
  const body = await readGuarded(request);
  if (body instanceof NextResponse) return body;

  // People never see this field, so only a bot fills it. It is told all went well.
  if (body.website) return NextResponse.json({ ok: true, logged: false });

  const text = (key: string) => clean(body[key], 300);
  const contact = { name: text("name"), phone: text("phone") };
  const address = text("address");
  if (body.type !== "buyer" && body.type !== "seller") {
    return NextResponse.json({ ok: false, error: "Invalid enquiry type" }, { status: 400 });
  }
  if (!contact.name || !isPhone(contact.phone) || (body.type === "seller" && !address)) {
    return NextResponse.json({ ok: false, error: "Missing or invalid field" }, { status: 400 });
  }

  // Optional backup log to a Google Sheet. Without the key the site still works:
  // every enquiry reaches the client on WhatsApp from the browser.
  if (!process.env.MVK_COMPOSIO_API_KEY) return NextResponse.json({ ok: true, logged: false });

  try {
    if (body.type === "buyer") {
      await appendBuyerEnquiry({
        ...contact,
        location: text("location"),
        budget: text("budget"),
        needType: text("needType"),
        expectations: clean(body.expectations, 500),
      });
    } else {
      await appendSellerEnquiry({
        ...contact,
        address,
        location: text("location"),
        configuration: text("configuration"),
        area: text("area"),
        furnishing: text("furnishing"),
        propertyType: text("propertyType"),
        price: text("price"),
        docsReady: text("docsReady"),
      });
    }
  } catch (error) {
    console.error("[enquiry] backup log failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ ok: false, error: "Backup log failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
