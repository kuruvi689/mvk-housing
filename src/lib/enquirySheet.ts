import { Composio } from "@composio/core";

const ENQUIRY_SPREADSHEET_ID = "15QQpETCD23j7YFS6Kxeng1ErE8hc1fATUACN6AMVN10";

let composio: Composio | null = null;

function getComposio(): Composio {
  if (!process.env.MVK_COMPOSIO_API_KEY) {
    throw new Error("MVK_COMPOSIO_API_KEY is not set — see .env.example");
  }
  if (!composio) {
    composio = new Composio({ apiKey: process.env.MVK_COMPOSIO_API_KEY });
  }
  return composio;
}

// Visitor text is stored as plain text: stop "=..." from running as a formula.
function safeCell(value: string | number): string | number {
  if (typeof value !== "string") return value;
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function istNow(): string {
  return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
}

async function appendRow(range: string, row: (string | number)[]): Promise<void> {
  await getComposio().tools.execute("GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND", {
    userId: "default",
    dangerouslySkipVersionCheck: true,
    arguments: {
      spreadsheetId: ENQUIRY_SPREADSHEET_ID,
      range,
      valueInputOption: "USER_ENTERED",
      values: [row.map(safeCell)],
    },
  });
}

export interface BuyerEnquiry {
  name: string;
  phone: string;
  location: string;
  budget: string;
  needType: string;
  expectations: string;
}

export interface SellerEnquiry {
  name: string;
  address: string;
  phone: string;
  location: string;
  configuration: string;
  area: string;
  furnishing: string;
  propertyType: string;
  price: string;
  docsReady: string;
}

export async function appendBuyerEnquiry(enquiry: BuyerEnquiry): Promise<void> {
  await appendRow("Buyer Enquiries!A:G", [
    istNow(),
    enquiry.name,
    enquiry.phone,
    enquiry.location,
    enquiry.budget,
    enquiry.needType,
    enquiry.expectations,
  ]);
}

export async function appendSellerEnquiry(enquiry: SellerEnquiry): Promise<void> {
  await appendRow("Seller Enquiries!A:K", [
    istNow(),
    enquiry.name,
    enquiry.address,
    enquiry.phone,
    enquiry.location,
    enquiry.configuration,
    enquiry.area,
    enquiry.furnishing,
    enquiry.propertyType,
    enquiry.price,
    enquiry.docsReady,
  ]);
}

export interface WhatsAppClick {
  page: string;
  button: string;
  message: string;
  lang: string;
  referrer: string;
}

export async function appendWhatsAppClick(click: WhatsAppClick): Promise<void> {
  await appendRow("WhatsApp Clicks!A:F", [
    istNow(),
    click.page,
    click.button,
    click.message,
    click.lang,
    click.referrer,
  ]);
}
