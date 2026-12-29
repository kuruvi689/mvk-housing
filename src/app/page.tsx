"use client";

import WalkthroughHero from "@/components/WalkthroughHero";
import ReadingScroll from "@/components/ReadingScroll";
import Fork from "@/components/Fork";
import ProjectShowcase from "@/components/ProjectShowcase";
import FocusAreas from "@/components/FocusAreas";
import TrustSection from "@/components/TrustSection";
import CtaBanner from "@/components/CtaBanner";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div>
      <ReadingScroll />
      <WalkthroughHero />
      <Fork />

      <section id="projects" className="scroll-mt-16 bg-cream pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="mb-10 max-w-2xl font-display text-3xl font-medium leading-tight md:mb-12 md:text-5xl">
            {t("projectsTitle")}
          </h2>
          <ProjectShowcase />
        </div>
      </section>

      <FocusAreas />
      <TrustSection />
      <CtaBanner />
    </div>
  );
}
