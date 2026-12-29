import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import Nameplate from "./Nameplate";

export default function ProjectCard({ project }: { project: Project }) {
  const open = project.status === "enquire";
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-testid={`project-card-${project.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-colors ${
        open ? "border-obsidian bg-obsidian text-cream" : "border-ink/10 bg-cream-card hover:border-ink/30"
      }`}
    >
      {project.image ? (
        <div className="relative aspect-[4/3]">
          <Image
            src={project.image}
            alt={`${project.name}, ${project.bhk} at ${project.location}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <Nameplate name={project.name} place={project.location} className="absolute bottom-3 left-3 right-3" />
        </div>
      ) : (
        <div className="p-3">
          <Nameplate name={project.name} place={project.location} className="w-full" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className={`text-sm ${open ? "mt-auto pt-4 text-cream/75" : "text-ink/70"}`}>{open ? "Open for enquiry" : "Delivered"}</p>
        <p className={`figures mt-2 font-display font-medium ${open ? "text-4xl" : "text-xl"}`}>{project.price}</p>
        <p className={`figures mt-2 text-sm ${open ? "text-cream/80" : "text-ink/75"}`}>
          {project.bhk}, {project.areaSqft.toLocaleString("en-IN")} sq.ft, {project.highlight}
        </p>
        {open ? (
          <span className="btn btn-light mt-6 w-full">See this villa</span>
        ) : (
          <span className="link mt-auto self-start pt-5">See the project</span>
        )}
      </div>
    </Link>
  );
}
