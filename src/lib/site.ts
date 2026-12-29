// Public base URL used for canonical links, the sitemap and social previews.
// Set NEXT_PUBLIC_SITE_URL in Vercel once the client's own domain is connected.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://mvk-housing.vercel.app").replace(/\/$/, "");

export const siteName = "MVK Housing";
export const siteDescription =
  "Buy or sell a home in Chennai with MVK Housing. Ready homes, resale, land, construction and renovation across Chennai, Kanchipuram, Chengalpattu and Thiruvallur.";
