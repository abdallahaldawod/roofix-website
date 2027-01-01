import Link from "next/link";
import ServiceArt, { artForService } from "@/components/ServiceArt";

type ServiceCardProps = { title: string; description: string; slug: string; icon?: string };

export default function ServiceCard({ title, description, slug, icon }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} className="group grid grid-cols-[7.5rem_1fr] gap-x-5 sm:flex sm:flex-col">
      <div className="row-span-2 aspect-square self-start overflow-hidden sm:aspect-[4/3] sm:self-stretch rounded-[3px]">
        <ServiceArt kind={artForService(slug, icon)} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
      </div>
      <h3 className="display text-xl sm:mt-5 sm:text-2xl decoration-accent decoration-4 underline-offset-[6px] group-hover:underline">{title}</h3>
      <p className="mt-1.5 max-w-[26rem] leading-relaxed text-slate">{description}</p>
    </Link>
  );
}
