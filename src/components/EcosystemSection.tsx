import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ecosystem } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function EcosystemSection() {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Groupe INSIC"
            title={
              <>
                L&apos;écosystème{" "}
                <span className="italic text-accent">INSIC Groupe</span>
              </>
            }
            description="Cinq entités complémentaires au service du développement humain et organisationnel."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.map((item, index) => {
            const featured = index === 0;
            return (
              <Reveal
                key={item.name}
                delay={index * 0.05}
                className={featured ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/8 bg-cream/40 p-6 transition hover:border-accent/35 hover:bg-white hover:shadow-xl hover:shadow-primary/8 ${
                    featured ? "min-h-[260px] justify-between p-8" : ""
                  }`}
                >
                  <div
                    className={`relative ${featured ? "mb-8 h-16" : "mb-5 h-12"} w-full max-w-[200px]`}
                  >
                    <Image
                      src={item.logo}
                      alt={item.name}
                      fill
                      className="object-contain object-left"
                      sizes="200px"
                    />
                  </div>
                  <div>
                    <h3
                      className={`font-display font-semibold text-primary ${featured ? "text-2xl" : "text-xl"}`}
                    >
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{item.description}</p>
                  </div>
                  <ArrowUpRight
                    size={featured ? 22 : 18}
                    className="absolute right-5 top-5 text-primary/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}