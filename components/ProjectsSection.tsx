"use client";

import { useState } from "react";
import ProjectGrid, { type ProjectItem } from "@/components/ProjectGrid";
import type { ProjectFilterCategory } from "@/lib/data";

type Props = {
  projects: ProjectItem[];
  /** From Firestore config; used for filter tab labels and order. */
  filterCategories: ProjectFilterCategory[];
};

/** Filterable project gallery for /projects. */
export default function ProjectsSection({ projects, filterCategories }: Props) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {[{ value: "all", label: "All work" }, ...filterCategories].map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={active === c.value}
            onClick={() => setActive(c.value)}
            className={`min-h-11 rounded-[3px] px-5 font-semibold ${active === c.value ? "bg-ink text-white" : "bg-zinc hover:bg-line"}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      {shown.length > 0 ? (
        <ProjectGrid projects={shown} filterCategories={filterCategories} />
      ) : (
        <p className="text-lg text-slate">No projects here yet. Choose another type of work.</p>
      )}
    </>
  );
}
