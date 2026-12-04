import Image from "next/image";
import { director } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function DirectorSection() {
  return (
    <section className="section-pad bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-primary/5 shadow-xl">
            <Image
              src={director.image}
              alt={director.name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <p className="absolute -bottom-4 -right-2 rotate-3 rounded-full bg-accent px-5 py-4 text-center text-[10px] font-bold uppercase leading-tight tracking-widest text-primary shadow-lg sm:-right-6">
            {director.badge}
          </p>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Visionnaire & Leader"
            title={director.name}
            description={director.role}
          />

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {director.credentials.map((c) => (
              <li
                key={c}
                className="flex gap-3 rounded-xl border border-primary/8 bg-white px-4 py-3 text-sm text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {c}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.35em] text-primary/35">
            Président de l&apos;écosystème
          </p>
          <p className="mt-3 flex flex-wrap gap-2">
            {director.entities.map((name) => (
              <span
                key={name}
                className="rounded-full border border-primary/10 bg-white px-3 py-1 text-xs text-primary/70"
              >
                {name}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}