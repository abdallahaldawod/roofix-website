import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import ServiceArt from "@/components/ServiceArt";

export default function NotFound() {
  return (
    <PageHero
      title="This page has slipped off"
      intro="It doesn't exist or has moved. Head back to the homepage, or get in touch for a quote."
      picture={<ServiceArt kind="repairs" />}
    >
      <CTAButton href="/home" label="Go to homepage" variant="ink" />
      <CTAButton href="/contact" label="Get a free quote" variant="line" trackQuoteLocation="not_found" />
    </PageHero>
  );
}
