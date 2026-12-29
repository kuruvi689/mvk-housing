import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { projectListSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "A look at homes from MVK Housing in Moovarasampet and Kundrathur, Chennai.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Our Projects | MVK Housing", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectListSchema()} />
      <PageHeader crumbs={[{ name: "navProjects", path: "/projects" }]} title="projectsTitle" lead="projectsText" />
      <div className="wrap grid gap-x-8 gap-y-12 pt-14 sm:grid-cols-2 md:pt-20 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <CtaBanner />
    </>
  );
}
