"use client";

import Image from "next/image";
import Link from "next/link";
import { locality, type Project } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";

/** Until a real photo comes: the roof line of the MVK mark, never someone else's house. */
export function NoPhoto() {
  return (
    <svg viewBox="0 0 30 40" aria-hidden="true" className="absolute inset-0 h-full w-full fill-none stroke-gold" strokeWidth="0.15">
      <path d="M5 21 15 12l10 9M8 18.500V29h14V18.500M12.500 29v-5h5v5" />
    </svg>
  );
}

/** A finished home, shown large. It shows our work and sells nothing, so there is no price and no button. */
export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <Link href={`/projects/${project.slug}`} data-testid={`project-card-${project.slug}`} className="group block">
      <span className="night relative block aspect-[3/4] overflow-hidden rounded-lg">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name}, ${locality(project)}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <NoPhoto />
        )}
      </span>
      <span className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl decoration-gold decoration-1 underline-offset-[6px] group-hover:underline">{project.name}</span>
        <span className="figures shrink-0 text-ink/75">{project.rooms}</span>
      </span>
      <span className="mt-1 block text-ink/75">{t(project.about)}</span>
    </Link>
  );
}
