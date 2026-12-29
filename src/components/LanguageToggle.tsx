"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center rounded-lg border border-ink/15 text-xs font-medium overflow-hidden">
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-3 py-2 transition-colors ${
          lang === "en" ? "bg-ink/10 text-ink" : "text-ink/70 hover:text-ink"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ta")}
        aria-pressed={lang === "ta"}
        className={`px-3 py-2 transition-colors ${
          lang === "ta" ? "bg-ink/10 text-ink" : "text-ink/70 hover:text-ink"
        }`}
      >
        {"தமிழ்"}
      </button>
    </div>
  );
}
