"use client";

import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/dictionary";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <SegmentedControl label="Language" size="sm" value={lang} onChange={(v) => setLang(v as Lang)}>
      <SegmentedControlItem value="en" label="English" />
      <SegmentedControlItem value="ta" label="தமிழ்" />
    </SegmentedControl>
  );
}
