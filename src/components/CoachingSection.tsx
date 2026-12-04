"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { coachingServices, contact } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function CoachingSection() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState(0);
  const service = coachingServices[active];

  return (
    <section id="coaching" className="section-pad bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Nos spécialités"
            title={
              <>
                L&apos;accompagnement{" "}
                <span className="italic text-accent">sur mesure</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 hidden overflow-hidden rounded-[2rem] border border-primary/10 bg-white shadow-xl shadow-primary/5 lg:grid lg:grid-cols-[minmax(0,340px)_1fr]">
          <nav className="flex flex-col border-r border-primary/8 bg-primary-deep p-3">
            {coachingServices.map((item, index) => {
              const selected = active === index;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-2xl px-5 py-4 text-left transition ${
                    selected
                      ? "bg-white/10 text-white shadow-inner"
                      : "text-white/55 hover:bg-white/5 hover:text-white/80"
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-[0.3em] text-accent/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1 font-display text-xl font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-white/45">{item.subtitle}</p>
                </button>
              );
            })}
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col p-8 lg:p-10"
            >
              <h3 className="font-display text-3xl font-bold text-primary">
                {service.title}
              </h3>
              <p className="mt-2 max-w-lg text-muted">{service.subtitle}</p>
              <ul className="mt-8 grid flex-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-sm leading-snug text-muted"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-accent"
                      strokeWidth={2.5}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="#contact" className="btn-primary">
                  Réserver une session
                </Link>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-primary/15 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary transition hover:border-accent"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 space-y-3 lg:hidden">
          {coachingServices.map((item, index) => {
            const open = openMobile === index;
            return (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl border border-primary/10 bg-white"
              >
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenMobile(open ? -1 : index)}
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
                  </div>
                  <ChevronDown
                    className={`shrink-0 text-primary transition ${open ? "rotate-180" : ""}`}
                    size={22}
                  />
                </button>
                {open ? (
                  <ul className="grid gap-2 border-t border-primary/8 px-5 py-5">
                    {item.features.map((f) => (
                      <li
                        key={f}
                        className="flex gap-2 text-sm text-muted before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-accent"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}