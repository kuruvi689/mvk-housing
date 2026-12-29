"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { contact } from "@/lib/schema";
import WhatsAppButton from "./WhatsAppButton";

export default function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="bg-obsidian py-20 text-cream md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] md:text-6xl">{t("ctaTitle")}</h2>
        <p className="mt-5 max-w-xl text-lg text-cream/80">{t("ctaText")}</p>
        <div className="mt-10 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center">
          <WhatsAppButton label={t("getInTouch")} track="bottom-banner" className="btn-large" />
          <a href={`tel:${contact.phoneE164}`} className="link py-3 text-center">
            {t("ctaCall")} {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
