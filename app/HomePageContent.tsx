import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import TestimonialCard from "@/components/TestimonialCard";
import FAQAccordion from "@/components/FAQAccordion";
import ProjectGrid from "@/components/ProjectGrid";
import QuoteBand from "@/components/QuoteBand";
import ServiceCard from "@/components/ServiceCard";
import { getProjects, getProjectFilterCategories, getTestimonials, getServices, getPageContent } from "@/lib/data";
import { toProjectItems } from "@/lib/default-projects";
import { DEFAULT_TESTIMONIALS } from "@/lib/default-testimonials";
import type { HomeContent } from "@/lib/page-content";

export const PHONE = "0497 777 755";
export const BASE_URL = "https://roofix.com.au";

export function getLocalBusinessJsonLd(canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: "Roofix - Roofing & Gutters",
    description:
      "Licensed, insured roofing and gutters across Sydney. New roof, re-roof, roof restoration, gutters, repairs and inspections. Free quotes. We've got you covered.",
    url: canonicalUrl,
    telephone: "0497777755",
    email: "info@roofix.com.au",
    areaServed: { "@type": "City", name: "Sydney", "@id": "https://www.wikidata.org/wiki/Q3130" },
    priceRange: "$$",
    address: { "@type": "PostalAddress", addressRegion: "NSW", addressCountry: "AU" },
    sameAs: [],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
  };
}

const H2 = "display text-[clamp(2rem,4.2vw,3.5rem)]";

export default async function HomePageContent() {
  const [projects, filterCategories, testimonials, services, content] = await Promise.all([
    getProjects(),
    getProjectFilterCategories(),
    getTestimonials(),
    getServices(),
    getPageContent("home").then((c) => c as HomeContent),
  ]);
  const recentProjects = toProjectItems(projects).slice(0, 6);
  const testimonialList = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  return (
    <>
      {/* Hero: the headline sits in the open sky above the roofline. */}
      <section className="relative isolate overflow-hidden bg-slate text-white">
        <Image
          src="/hero-house.png"
          alt="Single-storey Sydney home with a new light grey metal roof at sunset"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[46%_100%] md:object-[50%_0%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#16181b]/85 via-[#16181b]/35 to-transparent md:bg-gradient-to-r md:from-[#16181b]/85 md:via-[#16181b]/35" />
        <div className="wrap flex min-h-[30rem] flex-col justify-between gap-10 py-10 md:min-h-[min(46rem,calc(100svh-9rem))] md:justify-start md:gap-8 md:pb-16 md:pt-12">
          <div>
            <h1 className="display max-w-[11ch] text-[clamp(2.75rem,7.4vw,6.25rem)]">{content.heroHeadline}</h1>
            <p className="mt-5 max-w-[26rem] text-lg leading-relaxed md:text-xl">
              Roofing and gutters across Sydney, from a small leak to a whole new roof.
            </p>
          </div>
          <div className="on-dark hidden gap-3 md:flex">
            <CTAButton href="/contact" label={content.ctaButtonLabel} trackQuoteLocation="hero" />
            <TrackedPhoneLink href={`tel:${PHONE.replace(/\s/g, "")}`} location="hero" className="btn bg-white text-ink hover:bg-zinc">
              Call {PHONE}
            </TrackedPhoneLink>
          </div>
        </div>
      </section>

      <section className="bg-accent" aria-label="Why choose Roofix">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-3 py-6 font-bold md:flex md:justify-between lg:text-lg">
          {content.heroTrustBadges.map((badge) => (
            <li key={badge} className="flex items-center gap-2.5">
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth={4} aria-hidden>
                <path d="M2 8l5.5 5.5L18 2" />
              </svg>
              {badge}
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className={`${H2} max-w-[16ch]`}>Everything Above Your Ceiling</h2>
            <CTAButton href="/services" label="View all services" variant="line" />
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} title={s.title} description={s.description} slug={s.slug} icon={s.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-zinc">
        <div className="wrap">
          <h2 className={H2}>How It Works</h2>
          <p className="mt-4 text-lg text-slate">{content.howItWorksSubline}</p>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {content.howItWorks.map((item) => (
              <li key={item.step} className="grid grid-cols-[4.5rem_1fr] gap-x-5 md:block">
                <span className="display flex h-16 items-end justify-center bg-accent pb-1.5 text-2xl [clip-path:polygon(50%_0,100%_45%,100%_100%,0_100%,0_45%)] md:h-20 md:w-24 md:pb-2 md:text-3xl">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xl font-bold md:mt-6 md:text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-[24rem] leading-relaxed text-slate">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2 className={H2}>{content.recentProjectsHeadline}</h2>
              <p className="mt-4 text-lg text-slate">{content.recentProjectsSubline}</p>
            </div>
            <CTAButton href="/projects" label="View all projects" variant="line" />
          </div>
          <div className="mt-12">
            <ProjectGrid projects={recentProjects} featureFirst filterCategories={filterCategories} />
          </div>
        </div>
      </section>

      <section className="band bg-ink text-white">
        <div className="wrap">
          <h2 className={H2}>{content.testimonialsHeadline}</h2>
          <p className="mt-4 text-lg text-neutral-300">{content.testimonialsSubline}</p>
          <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {testimonialList.map((t, i) => (
              <TestimonialCard key={`${t.author}-${i}`} quote={t.quote} author={t.author} location={t.location} rating={t.rating ?? 5} />
            ))}
          </div>
        </div>
      </section>

      <section className="band pb-[clamp(7rem,14vw,13rem)]">
        <div className="wrap grid gap-10 lg:grid-cols-[2fr_3fr]">
          <h2 className={H2}>{content.faqHeadline}</h2>
          <FAQAccordion items={content.faqItems} />
        </div>
      </section>

      <QuoteBand title={content.ctaHeadline} text={content.ctaSubline} buttonLabel={content.ctaButtonLabel} phone={PHONE} location="home_cta" />
    </>
  );
}
