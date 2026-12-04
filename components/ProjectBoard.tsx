"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectFilter } from "@/lib/types";

export interface BoardEntry {
  slug: string;
  category: ProjectCategory;
  featured: boolean;
  /** Rendered on the server, so card content stays out of the client bundle. */
  card: React.ReactNode;
}

interface ProjectBoardProps {
  entries: BoardEntry[];
  filters: ProjectFilter[];
}

export default function ProjectBoard({ entries, filters }: ProjectBoardProps) {
  const [active, setActive] = useState<ProjectFilter["id"]>("all");

  const visible = entries.filter(
    (entry) => active === "all" || entry.category === active
  );
  const starters = visible.filter((entry) => entry.featured);
  const squad = visible.filter((entry) => !entry.featured);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-12 flex flex-wrap gap-2.5"
      >
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
            className={cn(
              "min-h-11 cursor-pointer border-2 border-ink px-4 text-base font-semibold",
              active === filter.id ? "bg-ink text-chalk" : "hover:bg-card"
            )}
          >
            {filter.label} ({filter.count})
          </button>
        ))}
      </div>

      {starters.length > 0 && (
        <>
          <h3 className="sr-only">Featured projects</h3>
          <ul className="grid gap-x-9 gap-y-14 min-[900px]:grid-cols-2">
            {starters.map((entry) => (
              <li key={entry.slug}>{entry.card}</li>
            ))}
          </ul>
        </>
      )}

      {squad.length > 0 && (
        <div className={starters.length > 0 ? "mt-20" : undefined}>
          <h3 className="display mb-6 text-5xl">Also in the squad</h3>
          <ul className="border-b-2 border-ink">
            {squad.map((entry) => (
              <li key={entry.slug}>{entry.card}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
