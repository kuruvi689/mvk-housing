import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export default function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: { name: string; path: string }[];
  tone?: "dark" | "light";
}) {
  const muted = tone === "dark" ? "text-cream/50" : "text-ink/50";
  const current = tone === "dark" ? "text-cream/80" : "text-ink/80";
  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <JsonLd data={breadcrumbSchema(items)} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={current}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className={`${muted} hover:text-gold`}>
                    {item.name}
                  </Link>
                  <span className={muted} aria-hidden>
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
