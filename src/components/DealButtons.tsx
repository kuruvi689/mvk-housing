"use client";

import { Button } from "@astryxdesign/core/Button";
import { useLanguage } from "@/i18n/LanguageProvider";

/** The two reasons people come here. Buying is gold and selling is ivory: two clear doors, never confused. */
export default function DealButtons() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" label={t("wantBuy")} href="/buy" className="main-action big" />
      <Button variant="secondary" label={t("wantSell")} href="/sell" className="big !border-cream !bg-cream !text-obsidian hover:!bg-white" />
    </div>
  );
}
