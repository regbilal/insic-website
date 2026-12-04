import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={`mb-4 text-[10px] font-bold uppercase tracking-[0.45em] ${light ? "text-accent" : "text-accent"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl ${light ? "text-white" : "text-primary"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-muted"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}