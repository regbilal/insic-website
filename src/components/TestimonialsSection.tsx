"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { social, testimonials } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

function TestimonialCard({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
    setPlaying(true);
  };

  const pause = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };

  return (
    <article
      className="group relative aspect-[9/16] w-[280px] shrink-0 overflow-hidden rounded-[2rem] border border-primary/8 bg-primary/5 shadow-lg sm:w-[320px]"
      onMouseEnter={play}
      onMouseLeave={pause}
    >
      <video
        ref={videoRef}
        src={src}
        title="Témoignage certifié INSIC"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        loop
        muted
        playsInline
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80 transition group-hover:opacity-50" />
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition ${playing ? "opacity-0" : "opacity-100"}`}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur">
          <Play size={24} fill="currentColor" />
        </span>
      </div>
      <div className="absolute bottom-8 left-6 right-6 text-white">
        <p className="text-sm font-semibold">@insic.coaching</p>
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
          Témoignage certifié
        </p>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section className="overflow-hidden bg-cream py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Parcours inspirants"
          title="Ils ont transformé leur vie"
          description="Découvrez les retours de nos lauréats en vidéo."
        />
        <Link
          href={social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Voir tous nos témoignages
        </Link>
      </div>

      <div className="mt-12 flex gap-5 overflow-x-auto px-6 pb-4 lg:px-8 [scrollbar-width:thin]">
        {testimonials.map((src) => (
          <TestimonialCard key={src} src={src} />
        ))}
      </div>
    </section>
  );
}