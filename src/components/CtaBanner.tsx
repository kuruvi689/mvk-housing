"use client";

import { contact } from "@/lib/schema";
import { useLanguage } from "@/i18n/LanguageProvider";
import WhatsAppButton from "./WhatsAppButton";

export default function CtaBanner() {
  const { t } = useLanguage();
  return (
    <section className="wrap py-20 md:py-32">
      <h2 className="max-w-3xl font-display text-4xl leading-[1.1] md:text-6xl">{t("ctaTitle")}</h2>
      <p className="mt-5 max-w-xl text-lg text-ink/75">{t("ctaText")}</p>
      <div className="mt-10 flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:items-center">
        <WhatsAppButton track="bottom-banner" />
        <a href={`tel:${contact.phoneE164}`} className="link figures py-3 text-center">
          {t("orCall")} {contact.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
