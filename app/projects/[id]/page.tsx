import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById, getProjects } from "@/lib/data";
import ProjectGallery from "@/components/ProjectGallery";
import QuoteBand from "@/components/QuoteBand";
import ServiceArt, { artForCategory } from "@/components/ServiceArt";
import QuoteLink from "@/components/QuoteLink";

const BASE_URL = "https://roofix.com.au";
const PHONE = "0497 777 755";

const CATEGORY_LABELS: Record<string, string> = {
  roofing: "Roofing",
  gutters: "Gutters",
  repairs: "Repairs",
};

type Props = {
  params: Promise<{ id: string }>;
};

export const revalidate = 300;
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    return projects
      .map((p) => (p as { id?: string }).id)
      .filter(Boolean)
      .map((id) => ({ id: id! }));
  } catch {
    return [];
  }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  try {
    const { id } = await props.params;
    const project = await getProjectById(id);
    if (!project) return { title: "Project | Roofix - Roofing & Gutters" };
    const url = `${BASE_URL}/projects/${id}`;
    return {
      title: `${project.title} | Roofix - Roofing & Gutters`,
      description:
        project.description ||
        `Roofing and gutter project: ${project.title}. ${project.suburb ? project.suburb + "." : ""}`,
      openGraph: {
        title: `${project.title} | Roofix Projects`,
        description: project.description,
        url,
        type: "website",
        images: project.imageUrls?.[0]
          ? [{ url: project.imageUrls[0], alt: project.title }]
          : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: project.title,
        description: project.description,
      },
      alternates: { canonical: url },
    };
  } catch {
    return { title: "Project | Roofix - Roofing & Gutters" };
  }
}

/** Resolved params only — avoids dev tools enumerating Promise route props. */
async function ProjectDetailContent({ id }: { id: string }) {
  let project: Awaited<ReturnType<typeof getProjectById>> = null;
  try {
    project = await getProjectById(id);
    if (!project) notFound();
  } catch {
    notFound();
  }
  if (!project) notFound();

  const categoryLabel =
    CATEGORY_LABELS[typeof project.category === "string" ? project.category : ""] ??
    (typeof project.category === "string" ? project.category : undefined) ??
    "Project";
  const images = Array.isArray(project.imageUrls)
    ? project.imageUrls.filter((u): u is string => typeof u === "string")
    : [];
  const tags = Array.isArray(project.tags)
    ? project.tags.filter((t): t is string => typeof t === "string")
    : [];
  const materials = project.materials?.length ? project.materials : tags;
  const location = project.suburb ? `${project.suburb}, NSW` : "Sydney";
  const facts = [
    { label: "Location", value: location },
    { label: project.roofType ? "Roof type" : "Type of work", value: project.roofType ?? categoryLabel },
    { label: "Roof size", value: project.roofSizeM2 != null ? `${project.roofSizeM2} m²` : "" },
    { label: "Time on site", value: project.durationDays != null ? `${project.durationDays} ${project.durationDays === 1 ? "day" : "days"}` : "" },
    { label: "Materials", value: materials.join(", ") },
  ].filter((f) => f.value);
  const story = [
    { title: "The problem", text: project.problem?.trim() },
    { title: "What we did", text: project.solution?.trim() },
    { title: "The result", text: project.result?.trim() },
  ].filter((s) => s.text);
  const hasText = Boolean(project.description?.trim()) || story.length > 0;
  const quote = project.testimonialQuote?.trim();

  return (
    <>
      <section className="bg-accent">
        <div className="wrap pb-10 pt-8">
          <Link href="/projects" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            All projects
          </Link>
          <h1 className="display mt-3 max-w-[20ch] break-words text-[clamp(2.25rem,5.2vw,4.25rem)]">{project.title}</h1>
          <p className="mt-4 text-xl">{location}</p>
        </div>
      </section>
      <div className="h-[clamp(18rem,62vh,42rem)] bg-zinc">
        {images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={images[0]} alt={`${project.title}, ${location}`} className="h-full w-full object-cover" />
        ) : (
          <ServiceArt kind={artForCategory(project.category)} className="h-full w-full" />
        )}
      </div>

      <section className="band">
        <div className={`wrap grid gap-12 lg:gap-20 ${hasText ? "lg:grid-cols-[1fr_22rem]" : "max-w-3xl"}`}>
          {hasText && <div>
            {project.description?.trim() && (
              <p className="max-w-[44rem] text-2xl font-semibold leading-snug">{project.description.trim()}</p>
            )}
            {story.map((s) => (
              <div key={s.title} className="mt-10 first:mt-0">
                <h2 className="display text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-3 max-w-[42rem] text-lg leading-relaxed text-slate">{s.text}</p>
              </div>
            ))}
          </div>}
          <aside className="self-start lg:sticky lg:top-28">
            <dl className="border-t-2 border-ink">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-line py-3">
                  <dt className="text-slate">{f.label}</dt>
                  <dd className="text-lg font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <QuoteLink href="/contact" location="project_sidebar" className="btn btn-accent mt-6 w-full">
              Request a quote
            </QuoteLink>
          </aside>
        </div>
      </section>

      {images.length > 1 && (
        <section className="band bg-zinc">
          <div className="wrap">
            <h2 className="display mb-8 text-[clamp(2rem,4.2vw,3.5rem)]">Project Gallery</h2>
            <ProjectGallery images={images} title={project.title} />
          </div>
        </section>
      )}

      {quote && (
        <section className="band bg-ink text-white">
          <figure className="wrap">
            <blockquote className="max-w-[28ch] text-3xl font-semibold leading-snug md:text-5xl">&ldquo;{quote}&rdquo;</blockquote>
            {project.testimonialAuthor && (
              <figcaption className="mt-6 text-lg text-neutral-300">
                {project.testimonialAuthor}
                {project.suburb ? `, ${project.suburb}` : ""}
              </figcaption>
            )}
          </figure>
        </section>
      )}

      <div className={quote ? "bg-ink pb-[clamp(2rem,5vw,5rem)]" : images.length > 1 ? "bg-zinc pb-[clamp(2rem,5vw,5rem)]" : "pb-[clamp(2rem,5vw,5rem)]"} />
      <QuoteBand title="Need similar work done?" text="Get a fast, no-obligation quote." phone={PHONE} location="project_cta" />
    </>
  );
}

/* @next-codemod-ignore params awaited immediately; enumeration may come from dev tooling. */
export default async function ProjectDetailPage(props: Props) {
  const { id } = await props.params;
  return <ProjectDetailContent id={id} />;
}
