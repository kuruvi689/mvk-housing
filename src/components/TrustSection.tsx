"use client";

import Image from "next/image";
import { brandCopy } from "@/data/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import Stats from "./Stats";

export default function TrustSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="bg-cream-soft py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="relative aspect-square overflow-hidden rounded-2xl">
          <Image
            src="/images/founder/mahendran.webp"
            alt="Mahendran M.A, founder of MVK Housing"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl font-medium leading-tight md:text-5xl">{t("founderTitle")}</h2>
          <blockquote className="mt-6 text-lg text-ink/80 md:text-xl">
            &ldquo;{lang === "en" ? brandCopy.quote : t("founderQuote")}&rdquo;
          </blockquote>
          <p className="mb-10 mt-3 text-sm text-ink/75">{t("founderName")}</p>
          <Stats />
        </div>
      </div>
    </section>
  );
}
