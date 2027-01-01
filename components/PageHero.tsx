import type { ReactNode } from "react";

/** Yellow title band for inner pages, with a picture on a raked edge. */
export default function PageHero({ title, intro, picture, children }: { title: string; intro?: string; picture?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-accent">
      <div className="wrap relative z-10">
        <div className={`flex flex-col justify-center py-12 md:min-h-[24rem] md:py-16 ${picture ? "md:max-w-[52%]" : "max-w-3xl"}`}>
          <h1 className="display text-[clamp(2.25rem,5.2vw,4.25rem)] break-words">{title}</h1>
          {intro && <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      {picture && (
        <div className="h-56 md:rake md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[46%] [&>*]:h-full [&>*]:w-full [&>*]:object-cover">
          {picture}
        </div>
      )}
    </section>
  );
}
