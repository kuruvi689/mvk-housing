"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main" className="night fixed left-4 top-2 z-[60] -translate-y-20 rounded-md px-5 py-3 focus:translate-y-0">
      {t("skipContent")}
    </a>
  );
}
