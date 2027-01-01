import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import { getServices, getPageContent } from "@/lib/data";
import type { ContactContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Roofix - Roofing & Gutters",
  description:
    "Get a free quote for roofing and gutters in Sydney. Call 0497 777 755 or fill in the form. Licensed, insured, fast quotes.",
  keywords: ["contact Roofix", "roofing quote Sydney", "free quote gutters Sydney"],
  openGraph: {
    title: "Contact Roofix | Free Quote | Roofing & Gutters Sydney",
    description: "Get a free quote. Call or fill in the form. Licensed, insured. We've got you covered.",
    url: "https://roofix.com.au/contact",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://roofix.com.au/contact" },
};

export default async function ContactPage() {
  const [services, content] = await Promise.all([
    getServices(),
    getPageContent("contact").then((c) => c as ContactContent),
  ]);
  const serviceOptions = services.length > 0
    ? services.map((s) => s.title)
    : ["New Roof", "Re-Roof", "Roof Restoration", "Gutters", "Repairs", "Inspections", "Other"];

  const facts = [
    { label: "Hours", value: content.hours },
    { label: "Service area", value: content.serviceArea },
    {
      label: "NSW contractor licence",
      value: content.licenceNo,
      href: "https://verify.licence.nsw.gov.au/details/Contractor%20Licence/1-3ZYKA9Z",
    },
    { label: "ABN", value: content.abn, href: `https://abr.business.gov.au/ABN/View?abn=${content.abn.replace(/\s/g, "")}` },
  ];

  return (
    <section className="lg:grid lg:grid-cols-[5fr_6fr]">
      <div className="bg-accent px-[max(1.25rem,4vw)] py-12 lg:py-20 lg:pl-[max(4vw,calc((100vw-84rem)/2+4vw))] lg:pr-16">
        <h1 className="display text-[clamp(2.25rem,5.2vw,4.25rem)]">{content.heroTitle}</h1>
        <p className="mt-5 max-w-[30rem] text-lg leading-relaxed">{content.introParagraph}</p>
        <div className="mt-8 flex flex-col items-start gap-1">
          <TrackedPhoneLink
            href={`tel:${content.phone.replace(/\s/g, "")}`}
            location="contact_page"
            className="display py-1 text-[clamp(1.75rem,3.4vw,2.75rem)] underline-offset-8 hover:underline"
          >
            {content.phone}
          </TrackedPhoneLink>
          <a href={`mailto:${content.email}`} className="flex min-h-11 items-center text-lg font-bold underline-offset-4 hover:underline">
            {content.email}
          </a>
        </div>
        <dl className="mt-8 hidden border-t-2 border-ink lg:block">
          {facts.map((f) => <Fact key={f.label} {...f} />)}
        </dl>
      </div>

      <div className="px-[max(1.25rem,4vw)] py-12 lg:py-20 lg:pl-16 lg:pr-[max(4vw,calc((100vw-84rem)/2+4vw))]">
        <h2 className="display mb-6 text-3xl">Get a Free Quote</h2>
        <ContactForm serviceOptions={serviceOptions} />
        <dl className="mt-12 border-t-2 border-ink lg:hidden">
          {facts.map((f) => <Fact key={f.label} {...f} />)}
        </dl>
      </div>
    </section>
  );
}

function Fact({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 border-b border-ink/25 py-3">
      <dt>{label}</dt>
      <dd className="font-bold">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{value}</a>
        ) : value}
      </dd>
    </div>
  );
}
