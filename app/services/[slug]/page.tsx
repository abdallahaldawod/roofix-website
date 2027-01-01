import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import QuoteBand from "@/components/QuoteBand";
import ServiceArt, { artForService } from "@/components/ServiceArt";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import ServiceCard from "@/components/ServiceCard";
import { getServiceBySlug, getServices } from "@/lib/data";

const BASE_URL = "https://roofix.com.au";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  try {
    const services = await getServices();
    const slugs = services.map((s) => s.slug);
    return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [];
  } catch {
    return [];
  }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  try {
    const { slug } = await props.params;
    const service = await getServiceBySlug(slug);
    if (!service) return { title: "Roofix - Roofing & Gutters" };
    const title = typeof service.title === "string" ? service.title : "Service";
    const description = typeof service.description === "string" ? service.description : "";
    const url = `${BASE_URL}/services/${slug}`;
    return {
      title: "Roofix - Roofing & Gutters",
      description: description || undefined,
      keywords: [title, "Sydney", "Roofix", "roofing", "gutters"],
      openGraph: {
        title: `${title} | Roofix - Roofing & Gutters Sydney`,
        description: description || undefined,
        url,
        type: "website",
        locale: "en_AU",
      },
      twitter: { card: "summary_large_image", title, description: description || undefined },
      alternates: { canonical: url },
    };
  } catch {
    return { title: "Roofix - Roofing & Gutters" };
  }
}

/** Ensure content is always string[] (Firestore can return string or malformed data). */
function normalizeContent(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.filter((x): x is string => typeof x === "string");
  if (typeof raw === "string" && raw.trim()) return [raw.trim()];
  return [];
}

/** Resolved params only — avoids dev tools enumerating Promise route props. */
async function ServicePageContent({ slug }: { slug: string }) {
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const title = typeof service.title === "string" ? service.title : "Service";
  const description = typeof service.description === "string" ? service.description : "";
  const content = normalizeContent(service.content);

  let otherServices: Awaited<ReturnType<typeof getServices>> = [];
  try {
    const allServices = await getServices();
    otherServices = allServices.filter((s) => s.slug !== slug);
  } catch {
    otherServices = [];
  }

  const [lead, ...rest] = content;

  return (
    <>
      <PageHero title={title} intro={description} picture={<ServiceArt kind={artForService(slug, service.icon)} />}>
        <CTAButton href="/contact" label="Get a free quote" variant="ink" trackQuoteLocation="service_detail" />
        <TrackedPhoneLink href="tel:0497777755" location="service_detail" className="btn btn-line">
          Call 0497 777 755
        </TrackedPhoneLink>
      </PageHero>

      {lead && (
        <section className="band">
          <div className="wrap grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-20">
            <p className="text-2xl font-semibold leading-snug md:text-3xl">{lead}</p>
            <div className="space-y-5 text-lg leading-relaxed text-slate">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {otherServices.length > 0 && (
        <section className="band bg-zinc pb-[clamp(7rem,14vw,13rem)]">
          <div className="wrap">
            <h2 className="display text-[clamp(2rem,4.2vw,3.5rem)]">Other Services</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.slice(0, 3).map((s) => (
                <ServiceCard key={s.slug} title={s.title} description={s.description ?? ""} slug={s.slug} icon={s.icon} />
              ))}
            </div>
            <Link href="/services" className="link mt-12 inline-block">View all services</Link>
          </div>
        </section>
      )}

      <QuoteBand title="Ready for a Free Quote?" text="No obligation. We inspect, then quote in writing." location="service_detail_cta" />
    </>
  );
}

/* @next-codemod-ignore params awaited immediately; enumeration may come from dev tooling. */
export default async function ServicePage(props: Props) {
  const { slug } = await props.params;
  return <ServicePageContent slug={slug} />;
}
