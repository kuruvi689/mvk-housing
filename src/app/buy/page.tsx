import type { Metadata } from "next";
import IntakeFlow from "@/components/IntakeFlow";
import ProjectShowcase from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Buy a Home in Chennai",
  description:
    "Looking for a house or land in Chennai, Kanchipuram, Chengalpattu or Thiruvallur? Tell MVK Housing your area and budget and get a same-day WhatsApp reply.",
  alternates: { canonical: "/buy" },
  openGraph: { title: "Buy a Home in Chennai | MVK Housing", url: "/buy" },
};

export default function BuyPage() {
  return (
    <>
      <IntakeFlow type="buyer" />
      <ProjectShowcase />
    </>
  );
}
