import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import PageHero from "@/components/PageHero";
import QuoteBand from "@/components/QuoteBand";
import ServiceArt from "@/components/ServiceArt";
import { getServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Roofix - Roofing & Gutters",
  description:
    "New roof, re-roof, roof restoration, gutters, repairs and inspections across Sydney. Licensed and insured. Written warranty available.",
  keywords: [
    "roofing services Sydney",
    "gutter installation Sydney",
    "roof replacement Sydney",
    "roof repair Sydney",
    "roof restoration Sydney",
    "roof inspection Sydney",
  ],
  openGraph: {
    title: "Our Services | Roofix - Roofing & Gutters Sydney",
    description:
      "New roof, re-roof, roof restoration, gutters, repairs and inspections. Licensed, insured. Written warranty. Free quotes across Sydney.",
    url: "https://roofix.com.au/services",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://roofix.com.au/services" },
};

export const revalidate = 300;

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        title="Our Services"
        intro="New roof, re-roof, roof restoration, gutters, repairs and inspections across Sydney."
        picture={<ServiceArt kind="re-roof" />}
      />
      <section className="band pb-[clamp(7rem,14vw,13rem)]">
        <div className="wrap grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} title={s.title} description={s.description} slug={s.slug} icon={s.icon} />
          ))}
        </div>
      </section>
      <QuoteBand title="Not sure what your roof needs?" text="Tell us what you've noticed and we'll take a look." location="services" />
    </>
  );
}
