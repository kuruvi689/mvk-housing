"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

// Client-confirmed totals (2026-09-29): higher than what the site shows, because
// not every project has photos ready.
const stats = [
  { id: "units-built", label: "statUnits", value: "30+" },
  { id: "projects", label: "statProjects", value: "10+" },
  { id: "districts-served", label: "statDistricts", value: "4" },
];

export default function Stats() {
  const { t } = useLanguage();
  return (
    <dl className="grid grid-cols-3 gap-x-4 border-t border-cream/20 pt-8 md:gap-x-10">
      {stats.map((s) => (
        <div key={s.id} data-testid={`stat-${s.id}`} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm opacity-80 md:text-base">{t(s.label)}</dt>
          <dd className="figures font-display text-4xl md:text-6xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
