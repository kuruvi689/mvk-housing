"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

/** What people ask for besides buying and selling. Each row opens the form with that answer already chosen. */
const services = [
  { id: 1, need: "Construction on my own land" },
  { id: 2, need: "Land" },
  { id: 3, need: "Renovation of my house" },
  { id: 4, need: "Consulting" },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="wrap grid gap-10 py-20 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="font-display text-3xl leading-tight md:text-5xl">{t("servicesTitle")}</h2>
        <p className="mt-5 max-w-sm text-lg text-ink/75">{t("servicesText")}</p>
      </div>
      <ul className="border-t border-ink/15 lg:col-span-7">
        {services.map(({ id, need }) => (
          <li key={id} className="border-b border-ink/15">
            <Link
              href={`/buy?need=${encodeURIComponent(need)}`}
              className="flex items-center justify-between gap-6 py-6 transition-colors hover:bg-cream-soft md:px-5"
            >
              <span>
                <span className="block font-display text-2xl">{t(`service${id}`)}</span>
                <span className="mt-1 block text-ink/75">{t(`service${id}Text`)}</span>
              </span>
              <span className="link hidden shrink-0 text-sm sm:block">{t("serviceAsk")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
