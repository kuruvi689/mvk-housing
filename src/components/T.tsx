"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

/** One dictionary text in the visitor's language, for pages rendered on the server. */
export default function T({ k }: { k: string }) {
  return useLanguage().t(k);
}
