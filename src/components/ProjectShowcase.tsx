"use client";

import Link from "next/link";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import ProjectCard from "./ProjectCard";

/** The homes with real photos, next to a short introduction. */
export default function ProjectShowcase() {
  const { t } = useLanguage();
  return (
    <section id="projects" className="bg-cream-soft">
      <div className="wrap grid gap-x-8 gap-y-12 py-20 sm:grid-cols-2 md:py-32 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="font-display text-3xl leading-tight md:text-5xl">{t("projectsTitle")}</h2>
          <p className="mt-5 max-w-sm text-lg text-ink/75">{t("projectsText")}</p>
          <Link href="/projects" className="link mt-4 inline-block py-3">
            {t("projectsAll")}
          </Link>
        </div>
        {projects
          .filter((p) => p.image)
          .map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
      </div>
    </section>
  );
}
