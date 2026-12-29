import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectSchema } from "@/lib/schema";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import ProjectCard from "@/components/ProjectCard";
import WhatsAppButton from "@/components/WhatsAppButton";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  const title = `${project.name}, ${project.location.split(",").pop()?.trim()} | ${project.bhk}`;
  const description = `${project.name} by MVK Housing: ${project.bhk}, ${project.areaSqft.toLocaleString(
    "en-IN"
  )} sq.ft at ${project.location}, ${project.price}. Enquire on WhatsApp for a same-day reply.`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} | MVK Housing`,
      description,
      url: `/projects/${project.slug}`,
      // Without its own photo the project uses the general share image.
      images: [{ url: project.image ?? "/opengraph-image.png", alt: project.name }],
    },
    twitter: { title: `${project.name} | MVK Housing`, description },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const isCompleted = project.status === "completed";
  const waMessage = isCompleted
    ? `Hi MVK Housing, I saw ${project.name} on your website and would like a similar home.`
    : `Hi MVK Housing, I'm interested in ${project.name} (${project.bhk}, ${project.price}). Can you send me photos?`;
  const others = projects.filter((p) => p.slug !== project.slug);

  const facts = [
    { label: "Rooms", value: project.bhk },
    { label: "Area", value: `${project.areaSqft.toLocaleString("en-IN")} sq.ft` },
    { label: "Homes", value: project.units },
    { label: "Status", value: project.statusLabel },
  ];

  return (
    <div>
      <JsonLd data={projectSchema(project)} />
      <PageHeader
        crumbs={[
          { name: "Projects", path: "/buy" },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
        title={project.name}
        lead={project.description}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:px-8 md:py-14 lg:grid-cols-5">
        {project.image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-3 lg:aspect-auto lg:min-h-[32rem]">
            <Image
              src={project.image}
              alt={`${project.name}, ${project.bhk} home at ${project.location}`}
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div
          className={`rounded-2xl p-6 md:p-10 ${project.image ? "lg:col-span-2" : "lg:col-span-5"} ${
            isCompleted ? "border border-ink/10 bg-cream-card" : "bg-obsidian text-cream"
          }`}
        >
          <p className="opacity-80">{project.location}</p>
          <p className={`figures mt-3 font-display font-medium ${isCompleted ? "text-3xl" : "text-5xl md:text-6xl"}`}>
            {project.price}
          </p>
          <dl className={`mt-8 grid grid-cols-2 gap-6 ${project.image ? "" : "md:grid-cols-4"}`}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm opacity-75">{f.label}</dt>
                <dd className="figures mt-1 text-lg font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <WhatsAppButton
            label={isCompleted ? "Ask for a similar home" : "Ask for photos on WhatsApp"}
            track={`project:${project.slug}`}
            message={waMessage}
            className={`btn-large mt-10 w-full ${project.image ? "" : "md:w-auto"}`}
          />
          <p className="mt-4 text-sm opacity-80">Mahendran replies himself, the same day.</p>
        </div>
      </section>

      <section className="bg-cream-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-medium">Other homes by MVK</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="mt-10 text-lg">
            Selling a property?{" "}
            <Link href="/sell" className="link">
              Share the details
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
