"use client";

import { useMemo, useState } from "react";
import { delivered, openProject, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import WhatsAppButton from "./WhatsAppButton";
import { budgetRangeLabel } from "@/data/config";

const bhkFilters = ["All", "2BHK", "3BHK", "4BHK"] as const;
const budgetFilters = ["All Budgets", "Under ₹1 Cr", "₹1 Cr & above"] as const;

export default function ProjectGrid() {
  const [bhk, setBhk] = useState<(typeof bhkFilters)[number]>("All");
  const [budget, setBudget] = useState<(typeof budgetFilters)[number]>("All Budgets");

  const priceLakhs = (p: Project) => {
    const match = p.price.match(/[\d.]+/);
    if (!match) return 0;
    const value = parseFloat(match[0]);
    return p.price.includes("Crore") ? value * 100 : value;
  };

  const filtered = useMemo(() => {
    // The home that is still open comes first.
    return [openProject, ...delivered].filter((p) => {
      const bhkMatch = bhk === "All" || p.bhk === bhk;
      const budgetMatch =
        budget === "All Budgets" ||
        (budget === "Under ₹1 Cr" && priceLakhs(p) < 100) ||
        (budget === "₹1 Cr & above" && priceLakhs(p) >= 100);
      return bhkMatch && budgetMatch;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bhk, budget]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        {[
          { label: "Rooms", options: bhkFilters, value: bhk, set: setBhk },
          { label: "Budget", options: budgetFilters, value: budget, set: setBudget },
        ].map((group) => (
          <div key={group.label} role="group" aria-label={group.label} className="flex flex-wrap rounded-[10px] border border-ink/15 p-1">
            {group.options.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={group.value === f}
                onClick={() => (group.set as (v: string) => void)(f)}
                className={`min-h-11 rounded-md px-3 text-sm transition-colors ${
                  group.value === f ? "bg-ink text-cream" : "text-ink/75 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink/75">Budgets are usually {budgetRangeLabel}. Bigger requirements are welcome too.</p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-ink/10 bg-cream-card p-8">
          <p className="max-w-xl text-lg">
            No {bhk !== "All" ? `${bhk} ` : ""}home in this range right now. Ask us on WhatsApp and we&rsquo;ll help you find
            one.
          </p>
          <WhatsAppButton
            label="Ask on WhatsApp"
            track="no-matching-listing"
            message="Hi MVK Housing, I couldn't find a matching home on your site. Can you help?"
            className="mt-6"
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}

    </div>
  );
}
