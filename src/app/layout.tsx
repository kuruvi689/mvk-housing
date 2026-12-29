import type { Metadata, Viewport } from "next";
import { Figtree, Marcellus, Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import SkipLink from "@/components/SkipLink";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import WhatsAppTracker from "@/components/WhatsAppTracker";
import { organizationSchema } from "@/lib/schema";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });
// Only downloaded when Tamil text is on the page.
const displayTamil = Noto_Serif_Tamil({ subsets: ["tamil"], weight: "500", variable: "--font-display-ta", preload: false });
const sansTamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-sans-ta", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MVK Housing | Buy or Sell a Home in Chennai",
    template: "%s | MVK Housing",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName,
    title: "MVK Housing | Buy or Sell a Home in Chennai",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "MVK Housing | Buy or Sell a Home in Chennai",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0906",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${display.variable} ${sans.variable} ${displayTamil.variable} ${sansTamil.variable}`}
    >
      <body className="font-sans antialiased">
        <JsonLd data={organizationSchema()} />
        <WhatsAppTracker />
        <Providers>
          <SkipLink />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
