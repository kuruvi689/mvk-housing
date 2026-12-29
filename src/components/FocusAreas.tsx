"use client";

import { brandCopy } from "@/data/config";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function FocusAreas() {
  const { t, lang } = useLanguage();

  return (
    <section className="bg-cream pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 border-t border-ink/10 pt-20 md:pt-28 lg:grid-cols-5">
        <h2 className="font-display text-3xl font-medium leading-tight md:text-4xl lg:col-span-2">{t("servicesTitle")}</h2>
        <dl className="lg:col-span-3">
          {brandCopy.focus.map((name, i) => (
            <div key={name} className="border-b border-ink/10 py-5 first:pt-0 last:border-0">
              <dt className="font-display text-xl font-medium">{lang === "en" ? name : t(`service${i + 1}`)}</dt>
              <dd className="mt-1 text-ink/75">{t(`service${i + 1}Text`)}</dd>
            </div>
          ))}
        </dl>
        </div>
      </div>
    </section>
  );
}
