import Image from "next/image";
import { getProjects, getProjectFilterCategories } from "@/lib/data";
import PageHero from "@/components/PageHero";
import ProjectsSection from "@/components/ProjectsSection";
import QuoteBand from "@/components/QuoteBand";
import { toProjectItems } from "@/lib/default-projects";

export const revalidate = 300;

export default async function ProjectsPage() {
  const [list, filterCategories] = await Promise.all([getProjects(), getProjectFilterCategories()]);

  return (
    <>
      <PageHero
        title="Our Projects"
        intro="A selection of our roofing and gutter work across Sydney and surrounds."
        picture={<Image src="/hero-house.png" alt="" width={2000} height={1335} sizes="(min-width: 768px) 46vw, 100vw" priority className="object-[70%_60%]" />}
      />
      <section className="band pb-[clamp(7rem,14vw,13rem)]">
        <div className="wrap">
          <ProjectsSection projects={toProjectItems(list)} filterCategories={filterCategories} />
        </div>
      </section>
      <QuoteBand title="Planning something similar?" text="Get a clear written quote for your roof." location="projects" />
    </>
  );
}
