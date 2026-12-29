"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/** `title` and `lead` are dictionary keys, or plain text such as a project's name. */
export default function PageHeader({ crumbs, title, lead }: { crumbs: Crumb[]; title: string; lead: string }) {
  const { t } = useLanguage();
  return (
    <header className="night">
      <div className="wrap pb-14 pt-8 md:pb-20 md:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-10 max-w-4xl font-display text-4xl leading-[1.1] md:mt-16 md:text-6xl">{t(title) ?? title}</h1>
        <p className="mt-5 max-w-xl text-lg text-cream/80">{t(lead) ?? lead}</p>
      </div>
    </header>
  );
}
