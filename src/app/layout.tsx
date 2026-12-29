import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import WhatsAppTracker from "@/components/WhatsAppTracker";
import { organizationSchema } from "@/lib/schema";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MVK Housing | Building Spaces Made for Living",
    template: "%s | MVK Housing",
  },
  description: siteDescription,
  keywords: [
    "MVK Housing",
    "Chennai builders",
    "houses for sale Chennai",
    "independent house Chennai",
    "villa Kundrathur",
    "Moovarasampet",
    "construction company Chennai",
    "sell property Chennai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName,
    title: "MVK Housing | Building Spaces Made for Living",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "MVK Housing | Building Spaces Made for Living",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1c1815",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased bg-cream text-ink min-h-screen flex flex-col">
        <JsonLd data={organizationSchema()} />
        <WhatsAppTracker />
        <LanguageProvider>
          <a href="#main" className="btn btn-dark fixed left-4 top-2 z-[60] -translate-y-20 focus:translate-y-0">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
