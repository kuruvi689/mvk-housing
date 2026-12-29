"use client";

import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";
import { dictionary } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageProvider";
import JsonLd from "./JsonLd";

/** `name` is a dictionary key, or a plain name such as a project's. */
export type Crumb = { name: string; path: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useLanguage();
  const all = [{ name: "navHome", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <JsonLd data={breadcrumbSchema(all.map((c) => ({ ...c, name: dictionary.en[c.name] ?? c.name })))} />
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((item, i) =>
          i === all.length - 1 ? (
            <li key={item.path} aria-current="page">
              {t(item.name) ?? item.name}
            </li>
          ) : (
            <li key={item.path} className="flex items-center gap-2 opacity-80">
              <Link href={item.path} className="-my-3 py-3 hover:underline">
                {t(item.name) ?? item.name}
              </Link>
              <span aria-hidden>/</span>
            </li>
          )
        )}
      </ol>
    </nav>
  );
}
