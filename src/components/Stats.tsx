"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

// Client-confirmed totals (2026-09-29): higher than what the site shows, because
// not every project has photos ready.
const stats = [
  { id: "projects", label: "statProjects", value: "10+" },
  { id: "units-built", label: "statUnits", value: "30+" },
  { id: "districts-served", label: "statDistricts", value: "4" },
];

export default function Stats() {
  const { t } = useLanguage();
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-4">
      {stats.map((s) => (
        <div key={s.id} data-testid={`stat-${s.id}`} className="flex flex-col-reverse">
          <dt className="text-sm text-ink/75">{t(s.label)}</dt>
          <dd className="figures font-display text-4xl font-medium">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
