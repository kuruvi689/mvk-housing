import type { Metadata } from "next";
import IntakeFlow from "@/components/IntakeFlow";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Sell Your Property",
  description:
    "Selling a house, flat or land in Chennai? Share your property details with MVK Housing in confidence and get a same-day WhatsApp reply.",
  alternates: { canonical: "/sell" },
  openGraph: { title: "Sell Your Property | MVK Housing", url: "/sell" },
};

export default function SellPage() {
  return (
    <div>
      <PageHeader
        crumbs={[{ name: "Sell", path: "/sell" }]}
        title="Sell your property in confidence"
        lead="Four details are enough to start. They go straight to Mahendran, with no public listing."
      />

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:pb-28 md:pt-16">
        <IntakeFlow
          type="seller"
          title="About your property"
          blurb="Fill in the four fields and WhatsApp opens with your message ready to send."
          ctaLabel="Send on WhatsApp"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true },
            { name: "phone", label: "Phone number", type: "tel", required: true },
            {
              name: "propertyType",
              label: "Property type",
              type: "select",
              required: true,
              options: ["Independent house", "Villa", "Apartment / flat", "Land / plot", "Commercial"],
            },
            { name: "address", label: "Exact address of the property", type: "text", required: true },
            { name: "location", label: "General location / locality", type: "text" },
            { name: "configuration", label: "Rooms, e.g. 2BHK or 3BHK", type: "text" },
            { name: "area", label: "Area in sq.ft", type: "text" },
            {
              name: "furnishing",
              label: "Furnishing",
              type: "select",
              options: ["Furnished", "Semi-furnished", "Unfurnished", "Not applicable (land)"],
            },
            { name: "price", label: "Expected price", type: "text", placeholder: "e.g. ₹85 Lakhs" },
            {
              name: "docsReady",
              label: "Are the property documents ready?",
              type: "select",
              options: ["Yes, all ready", "Partly", "Not yet"],
            },
          ]}
        />
      </section>
    </div>
  );
}
