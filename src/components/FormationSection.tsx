import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { masterCoach } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function FormationSection() {
  const paragraphs = masterCoach.description.trim().split("\n\n");

  return (
    <section id="formations" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Formation certifiante"
          title={
            <>
              {masterCoach.headline}
              <span className="mt-2 block font-medium italic text-accent">
                {masterCoach.title}
              </span>
            </>
          }
          description={masterCoach.intro}
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {masterCoach.stats.map((stat) => (
            <span
              key={stat}
              className="rounded-full border border-primary/10 bg-cream px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary"
            >
              {stat}
            </span>
          ))}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary/5 shadow-xl">
            <video
              src={masterCoach.video}
              title="Formation Master Coach INSIC"
              className="aspect-video w-full object-cover"
              controls
              playsInline
              poster={masterCoach.image}
            />
          </div>

          <div className="space-y-6 leading-relaxed text-muted">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}

            <div className="grid gap-4 sm:grid-cols-3">
              {masterCoach.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl border border-primary/8 bg-cream p-4"
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
                    {h.label}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-primary">
                    {h.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-primary-deep"
              >
                S&apos;inscrire à la session
                <ArrowRight size={16} />
              </Link>
              <a
                href={masterCoach.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/15 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-primary transition hover:border-accent"
              >
                <Download size={16} />
                Télécharger la brochure complète
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="max-w-2xl font-display text-2xl font-bold text-primary sm:text-4xl">
            8 engagements pour garantir votre{" "}
            <span className="italic text-accent">réussite</span> en tant que
            Master Coach
          </h3>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {masterCoach.commitments.map((item, i) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-primary/8 bg-cream/80 p-5 transition hover:border-accent/30 hover:bg-white"
              >
                <span className="font-display text-3xl font-bold text-accent/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-3 font-display text-lg font-semibold text-primary">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem]">
          <Image
            src={masterCoach.image}
            alt="Formation Master Coach"
            width={1400}
            height={600}
            className="h-56 w-full object-cover sm:h-72 lg:h-96"
          />
        </div>
      </div>
    </section>
  );
}