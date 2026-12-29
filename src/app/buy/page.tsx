import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import IntakeFlow from "@/components/IntakeFlow";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { projectListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse MVK Housing projects in Moovarasampet and Kundrathur: 2BHK, 3BHK and 4BHK homes, filtered by budget, with direct WhatsApp enquiry.",
  alternates: { canonical: "/buy" },
  openGraph: { title: "Projects | MVK Housing", url: "/buy" },
};

export default function BuyPage() {
  return (
    <div>
      <JsonLd data={projectListSchema()} />
      <PageHeader
        crumbs={[{ name: "Projects", path: "/buy" }]}
        title="Homes by MVK Housing"
        lead="One villa is open for enquiry now. The other two are delivered, so you can see how we build."
      />

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-12">
        <ProjectGrid />
      </section>

      <section id="tell-us" className="scroll-mt-16 bg-cream-soft py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
        <IntakeFlow
          type="buyer"
          title="Looking for something else?"
          blurb="Tell Mahendran what you want: a ready home, land, a house on your own plot, or just advice."
          ctaLabel="Send on WhatsApp"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true },
            { name: "phone", label: "Phone number", type: "tel", required: true },
            {
              name: "needType",
              label: "What you need",
              type: "select",
              required: true,
              options: ["A house", "Land", "Construction on my own land", "Consulting"],
            },
            { name: "location", label: "Preferred location", type: "text" },
            { name: "budget", label: "Your budget", type: "text", placeholder: "e.g. ₹50L to ₹75L" },
            { name: "expectations", label: "Size and rooms, e.g. 1,200 sq.ft, 3BHK", type: "textarea" },
          ]}
        />
        </div>
      </section>
    </div>
  );
}
