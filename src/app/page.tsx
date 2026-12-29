import CtaBanner from "@/components/CtaBanner";
import Fork from "@/components/Fork";
import ProjectShowcase from "@/components/ProjectShowcase";
import ReadingScroll from "@/components/ReadingScroll";
import Services from "@/components/Services";
import TrustSection from "@/components/TrustSection";
import WalkthroughHero from "@/components/WalkthroughHero";

export default function HomePage() {
  return (
    <>
      <ReadingScroll />
      <WalkthroughHero />
      <Fork />
      <Services />
      <ProjectShowcase />
      <TrustSection />
      <CtaBanner />
    </>
  );
}
