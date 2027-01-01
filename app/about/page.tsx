import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import QuoteBand from "@/components/QuoteBand";
import { getPageContent } from "@/lib/data";
import type { AboutContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Roofix - Roofing & Gutters",
  description:
    "Learn about Roofix – licensed, insured roofing and gutter specialists in Sydney. Quality work and customer focus since day one. We've got you covered.",
  keywords: ["Roofix about", "roofing company Sydney", "gutter specialists Sydney"],
  openGraph: {
    title: "About Roofix | Roofing & Gutters Sydney",
    description:
      "Licensed, insured roofing and gutter specialists. Quality work and customer focus across Sydney.",
    url: "https://roofix.com.au/about",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://roofix.com.au/about" },
};

const H2 = "display text-[clamp(2rem,4.2vw,3.5rem)]";

export default async function AboutPage() {
  const content = (await getPageContent("about")) as AboutContent;
  const [lead, ...rest] = content.whoWeAreParagraphs;
  return (
    <>
      <PageHero
        title={content.heroTitle}
        intro={content.heroSubline}
        picture={<Image src="/hero-house.png" alt="" width={2000} height={1335} sizes="(min-width: 768px) 46vw, 100vw" priority className="object-[30%_60%]" />}
      />

      <section className="band">
        <div className="wrap">
          <h2 className={H2}>{content.whoWeAreTitle}</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-20">
            <p className="text-2xl font-semibold leading-snug md:text-3xl">{lead}</p>
            <div className="space-y-5 text-lg leading-relaxed text-slate">
              {rest.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-ink pb-[clamp(7rem,14vw,13rem)] text-white">
        <div className="wrap">
          <h2 className={H2}>{content.valuesTitle}</h2>
          <dl className="mt-10">
            {content.values.map((v) => (
              <div key={v.title} className="grid gap-2 border-t border-neutral-600 py-7 md:grid-cols-[2fr_3fr] md:items-baseline">
                <dt className="display text-3xl text-accent md:text-4xl">{v.title}</dt>
                <dd className="max-w-[36rem] text-lg leading-relaxed text-neutral-200">{v.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <QuoteBand title={content.ctaTitle} text={content.ctaSubline} phone={content.phone} location="about" />
    </>
  );
}
