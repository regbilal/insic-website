import Image from "next/image";
import Link from "next/link";
import { about } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="section-pad bg-cream pt-24 lg:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className="relative order-2 lg:order-1">
          <div
            className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-accent/30 lg:-left-6 lg:-top-6"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/15">
            <Image
              src={about.image}
              alt={about.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/50 via-transparent to-transparent" />
          </div>
          <blockquote className="absolute -bottom-6 -right-4 max-w-[18rem] rounded-2xl border border-primary/5 bg-white/95 p-6 shadow-xl backdrop-blur sm:-right-8">
            <p className="font-display text-xl italic leading-snug text-primary">
              &ldquo;{about.quote}&rdquo;
            </p>
            <footer className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              {about.quoteAuthor}
            </footer>
          </blockquote>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <SectionHeading eyebrow="À propos" title={about.title} />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <Link href="#formations" className="btn-primary mt-10 inline-flex">
            Explorer la formation
          </Link>
        </Reveal>
      </div>
    </section>
  );
}