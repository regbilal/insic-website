import { Reveal } from "./Reveal";

const stats = [
  { value: "15+", label: "Années d'expertise" },
  { value: "65+", label: "Entreprises partenaires" },
  { value: "18", label: "Modules Master Coach" },
  { value: "5", label: "Entités du groupe" },
];

export function StatsBar() {
  return (
    <section
      aria-label="Chiffres clés"
      className="relative z-20 -mt-10 mx-auto max-w-6xl px-5 lg:-mt-14 lg:px-8"
    >
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-primary/10 bg-primary/10 shadow-2xl shadow-primary/15 backdrop-blur-md lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center bg-white/95 px-4 py-8 text-center sm:px-6"
            >
              <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}