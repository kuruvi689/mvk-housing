import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { whatsappHref } from "@/lib/whatsapp";
import { projectSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ProjectCard from "@/components/ProjectCard";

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
      images: [{ url: project.image, alt: project.name }],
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
    : `Hi MVK Housing, I'm interested in ${project.name} (${project.bhk}, ${project.price}).`;
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <div>
      <JsonLd data={projectSchema(project)} />

      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-5xl px-5 md:px-8 pt-10 pb-12 md:pt-14">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Projects", path: "/buy" },
              { name: project.name, path: `/projects/${project.slug}` },
            ]}
          />
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">
            {isCompleted ? "Completed Project" : "Now Enquiring"}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold">{project.name}</h1>
          <p className="mt-2 text-cream/60">{project.location}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 md:px-8 py-12 md:py-16 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10">
            <Image
              src={project.image}
              alt={`${project.name}, ${project.bhk} home at ${project.location}`}
              fill
              priority
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-6 text-ink/70 leading-relaxed">{project.description}</p>
        </div>

        <aside className="md:col-span-2">
          <div className="rounded-2xl border border-ink/10 bg-cream-card p-6 md:sticky md:top-24">
            <p className="font-display text-3xl text-gold-dark">{project.price}</p>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-ink/10 py-5 text-sm">
              <div>
                <dt className="text-ink/40">Configuration</dt>
                <dd className="mt-1 font-medium">{project.bhk}</dd>
              </div>
              <div>
                <dt className="text-ink/40">Area</dt>
                <dd className="mt-1 font-medium">{project.areaSqft.toLocaleString("en-IN")} sq.ft</dd>
              </div>
              <div>
                <dt className="text-ink/40">Units</dt>
                <dd className="mt-1 font-medium">{project.units}</dd>
              </div>
              <div>
                <dt className="text-ink/40">Status</dt>
                <dd className="mt-1 font-medium">{project.statusLabel}</dd>
              </div>
            </dl>
            <a
              href={whatsappHref(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-label={`project:${project.slug}`}
              className="mt-6 block w-full rounded-full bg-gold py-3 text-center font-medium text-ink hover:bg-gold-light transition-colors"
            >
              {isCompleted ? "Ask about a similar home" : `Enquire about ${project.name}`}
            </a>
            <p className="mt-3 text-center text-xs text-ink/40">
              Mahendran replies personally, the same day.
            </p>
          </div>
        </aside>
      </section>

      <section className="border-t border-ink/10 bg-cream-soft py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <h2 className="font-display text-2xl md:text-3xl font-semibold">More MVK Housing projects</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link href="/buy" className="rounded-full border border-ink/15 px-5 py-2.5 hover:border-gold">
              See all projects &rarr;
            </Link>
            <Link href="/sell" className="rounded-full border border-ink/15 px-5 py-2.5 hover:border-gold">
              Selling a property? &rarr;
            </Link>
            <Link href="/contact" className="rounded-full border border-ink/15 px-5 py-2.5 hover:border-gold">
              Contact us &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
