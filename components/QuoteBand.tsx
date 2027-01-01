import CTAButton from "@/components/CTAButton";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

/** Closing call to action. Its gable top edge sits over the section before it. */
export default function QuoteBand({ title, text, buttonLabel = "Get a free quote", phone = "0497 777 755", location }: { title: string; text?: string; buttonLabel?: string; phone?: string; location: string }) {
  return (
    <section className="gable -mt-[clamp(2rem,5vw,5rem)] bg-accent pb-16 pt-[clamp(6rem,12vw,11rem)]">
      <div className="wrap flex flex-col items-center text-center">
        <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)]">{title}</h2>
        {text && <p className="mt-4 text-lg">{text}</p>}
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CTAButton href="/contact" label={buttonLabel} variant="ink" trackQuoteLocation={location} />
          <TrackedPhoneLink href={`tel:${phone.replace(/\s/g, "")}`} location={location} className="btn btn-line">
            Call {phone}
          </TrackedPhoneLink>
        </div>
      </div>
    </section>
  );
}
