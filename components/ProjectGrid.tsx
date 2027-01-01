import Link from "next/link";
import ServiceArt, { artForCategory } from "@/components/ServiceArt";
import type { ProjectFilterCategory } from "@/lib/data";

export type ProjectItem = {
  /** Missing for built-in sample projects, which have no page of their own. */
  id?: string;
  title: string;
  category: string;
  suburb?: string;
  /** First image URL for card thumbnail (e.g. from Firestore) */
  imageUrl?: string;
};

type ProjectGridProps = {
  projects: ProjectItem[];
  /** Show the first project at double size. */
  featureFirst?: boolean;
  filterCategories?: ProjectFilterCategory[];
};

const DEFAULT_LABELS: Record<string, string> = { roofing: "Roofing", gutters: "Gutters", repairs: "Repairs" };

export default function ProjectGrid({ projects, featureFirst = false, filterCategories }: ProjectGridProps) {
  const labels = filterCategories?.length
    ? Object.fromEntries(filterCategories.map((c) => [c.value, c.label]))
    : DEFAULT_LABELS;

  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => {
        const big = featureFirst && i === 0;
        const body = (
          <>
            <div className={`overflow-hidden rounded-[3px] bg-zinc ${big ? "aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[4/3]"}`}>
              {p.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : (
                <ServiceArt kind={artForCategory(p.category, Math.floor(i / 3))} className="h-full w-full" />
              )}
            </div>
            <h3 className={`mt-4 font-bold leading-snug ${big ? "text-2xl" : "text-xl"} ${p.id ? "decoration-accent decoration-[3px] underline-offset-4 group-hover:underline" : ""}`}>
              {p.title}
            </h3>
            <p className="mt-1 text-slate">{[p.suburb, labels[p.category] ?? p.category].filter(Boolean).join(", ")}</p>
          </>
        );
        const cls = `group flex flex-col ${big ? "sm:col-span-2 lg:row-span-2" : ""}`;
        return p.id ? (
          <Link key={p.id} href={`/projects/${p.id}`} className={cls}>{body}</Link>
        ) : (
          <div key={p.title} className={cls}>{body}</div>
        );
      })}
    </div>
  );
}
