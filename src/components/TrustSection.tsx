"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import Stats from "./Stats";

/** The company in one sentence and three confirmed numbers. */
export default function TrustSection() {
  const { t, lang } = useLanguage();
  return (
    <section className="night">
      <div className="wrap py-20 md:py-32">
        <h2 className={`mb-14 max-w-5xl font-display leading-[1.2] md:mb-20 ${lang === "ta" ? "text-2xl md:text-4xl" : "text-3xl md:text-5xl lg:text-6xl lg:leading-[1.15]"}`}>
          {t("quote")}
        </h2>
        <Stats />
      </div>
    </section>
  );
}
