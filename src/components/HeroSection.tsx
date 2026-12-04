"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { hero } from "@/data/content";
import { SocialRail } from "./SocialRail";
import { VideoModal } from "./VideoModal";

export function HeroSection() {
  const [filmOpen, setFilmOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <>
      <section
        id="top"
        className="relative min-h-[100svh] overflow-hidden bg-primary-deep text-white"
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 scale-105"
            animate={reduce ? undefined : { scale: [1.05, 1.12, 1.05] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <Image
              src={hero.background}
              alt=""
              fill
              priority
              className="object-cover opacity-35"
              sizes="100vw"
            />
          </motion.div>
          <div className="hero-vignette absolute inset-0" />
          <div className="hero-grid absolute inset-0 opacity-[0.07]" />
        </div>

        <SocialRail className="absolute left-4 top-[38%] z-10 hidden xl:flex" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-28 pt-28 lg:px-8 lg:pb-32 lg:pt-32">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl lg:max-w-4xl"
          >
            <p className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.45em] text-accent">
              <span className="h-px w-10 bg-accent/60" />
              Institut INSIC — Tanger, Maroc
            </p>
            <h1 className="font-display text-[2.65rem] font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-[5.25rem]">
              <span className="block">Institut</span>
              <span className="block bg-gradient-to-r from-accent-soft via-accent to-accent-soft bg-clip-text font-medium italic text-transparent">
                de Neurosciences
              </span>
              <span className="block">et de Coaching</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/72 sm:text-lg">
              {hero.tagline}
            </p>

            <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="#contact" className="btn-primary group">
                Prendre RDV
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-0.5"
                />
              </Link>
              <button
                type="button"
                onClick={() => setFilmOpen(true)}
                className="btn-ghost group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 transition group-hover:bg-white group-hover:text-primary">
                  <Play size={16} fill="currentColor" />
                </span>
                Voir le film
              </button>
              <Link
                href="#formations"
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50 transition hover:text-accent sm:ml-2"
              >
                Formation Master Coach →
              </Link>
            </div>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/35 md:flex"
            aria-hidden
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.4em]">
              Défiler
            </span>
            <span className="scroll-hint h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
          </motion.p>
        </div>
      </section>

      <VideoModal
        open={filmOpen}
        onClose={() => setFilmOpen(false)}
        src={hero.filmVideo}
        title="INSIC — Présentation"
      />
    </>
  );
}