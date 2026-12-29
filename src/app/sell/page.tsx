import type { Metadata } from "next";
import IntakeFlow from "@/components/IntakeFlow";

export const metadata: Metadata = {
  title: "Sell Your Property in Chennai",
  description:
    "Selling a house, flat or land in Chennai? Share your property details with MVK Housing in confidence and get a same-day WhatsApp reply.",
  alternates: { canonical: "/sell" },
  openGraph: { title: "Sell Your Property in Chennai | MVK Housing", url: "/sell" },
};

export default function SellPage() {
  return <IntakeFlow type="seller" />;
}
