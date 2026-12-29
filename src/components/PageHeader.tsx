import Breadcrumbs from "./Breadcrumbs";

export default function PageHeader({
  crumbs,
  title,
  lead,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  lead: string;
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, ...crumbs]} />
      <h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.1] md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-ink/75">{lead}</p>
    </header>
  );
}
