import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import ProjectCard, { NoPhoto } from "@/components/ProjectCard";
import T from "@/components/T";
import WhatsAppButton from "@/components/WhatsAppButton";
import { locality, projects } from "@/data/projects";
import { dictionary } from "@/i18n/dictionary";
import { projectSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}, ${locality(project)}`;
  const description = `${project.name} by MVK Housing. ${dictionary.en[project.about]}`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${title} | MVK Housing`,
      description,
      url: `/projects/${slug}`,
      // Without its own photo the project uses the general share image.
      images: [{ url: project.image ?? "/opengraph-image.png", alt: project.name }],
    },
    twitter: { title: `${title} | MVK Housing`, description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const facts = [
    { label: "factRooms", value: project.rooms },
    { label: "factHomes", value: project.units },
    { label: "factPlace", value: project.location },
  ];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <PageHeader
        crumbs={[
          { name: "navProjects", path: "/projects" },
          { name: project.name, path: `/projects/${slug}` },
        ]}
        title={project.name}
        lead={project.about}
      />

      <section className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="night relative aspect-[4/5] overflow-hidden rounded-lg">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.name}, ${locality(project)}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <NoPhoto />
          )}
        </div>

        <div className="flex flex-col justify-center">
          <dl className="border-t border-ink/15">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-5">
                <dt className="text-ink/75">
                  <T k={f.label} />
                </dt>
                <dd className="figures text-right text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-12 font-display text-3xl md:text-4xl">
            <T k="projectAskTitle" />
          </h2>
          <WhatsAppButton
            label="projectAsk"
            track={`project:${slug}`}
            message={`Hi MVK Housing, I saw ${project.name} on your website and would like a similar home.`}
            className="mt-6 self-start"
          />
        </div>
      </section>

      <section className="bg-cream-soft">
        <div className="wrap py-16 md:py-24">
          <h2 className="font-display text-3xl md:text-4xl">
            <T k="projectsOther" />
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p !== project)
              .map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
