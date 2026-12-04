"use client";

import Link from "next/link";
import { useRef } from "react";
import { galleryVideos, social } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

function GalleryTile({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <article
      className="group relative aspect-video w-[300px] shrink-0 overflow-hidden rounded-2xl bg-primary/10 sm:w-[360px]"
      onMouseEnter={() => ref.current?.play().catch(() => {})}
      onMouseLeave={() => {
        const v = ref.current;
        if (!v) return;
        v.pause();
        v.currentTime = 0;
      }}
    >
      <video
        ref={ref}
        src={src}
        title="Impact INSIC"
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
      />
      <div className="pointer-events-none absolute inset-0 bg-primary/20 opacity-0 transition group-hover:opacity-100" />
    </article>
  );
}

export function GallerySection() {
  return (
    <section className="overflow-hidden bg-primary py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Réalisations"
          title="L'impact en mouvement"
          description="Plongez au cœur de nos réalisations et découvrez à travers nos vidéos l'impact concret de notre expertise en mouvement."
        />
        <Link
          href={social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm font-semibold text-accent-soft hover:underline"
        >
          Voir plus sur Instagram — @insic.coaching
        </Link>
      </div>

      <div className="mt-12 flex gap-4 overflow-x-auto px-6 pb-2 lg:px-8">
        {galleryVideos.map((src) => (
          <GalleryTile key={src} src={src} />
        ))}
      </div>
    </section>
  );
}