import Image from "next/image";
import { clients } from "@/data/content";
import { Reveal } from "./Reveal";

export function ClientsBand() {
  const row = [...clients, ...clients];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-primary py-16 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgb(196 160 82 / 15%), transparent)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
        <Reveal>
          <h3 className="font-display text-3xl font-bold sm:text-4xl">
            65+ Entreprises nous font confiance
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/65 sm:text-base">
            Pour développer leur capital humain et accompagner leur
            transformation stratégique.
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask relative mt-12 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-20 px-8">
          {row.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="relative h-14 w-36 shrink-0 opacity-70 brightness-200 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              aria-hidden={i >= clients.length}
            >
              <Image
                src={client.logo}
                alt=""
                fill
                className="object-contain"
                sizes="144px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}