"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ASSETS, nav } from "@/data/content";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onHero = !scrolled;
  const linkColor = scrolled ? "text-primary/75 hover:text-primary" : "text-white/80 hover:text-white";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 lg:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl border px-5 py-3 transition-all duration-500 lg:px-6 ${
          scrolled
            ? "border-primary/8 bg-cream/92 shadow-lg shadow-primary/5 backdrop-blur-xl"
            : "border-white/10 bg-white/5 backdrop-blur-md"
        }`}
      >
        <Link href="#top" className="relative h-9 w-24 shrink-0 sm:h-10 sm:w-28">
          <Image
            src={`${ASSETS}/pics/logo.png`}
            alt="INSIC"
            fill
            className={`object-contain object-left transition-[filter] duration-500 ${onHero ? "brightness-0 invert" : ""}`}
            sizes="112px"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[10px] font-bold uppercase tracking-[0.24em] transition-colors ${linkColor}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className={`hidden rounded-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition sm:block ${
            onHero
              ? "bg-accent text-primary-deep hover:brightness-105"
              : "bg-primary text-white hover:bg-primary-deep"
          }`}
        >
          Prendre RDV
        </Link>

        <button
          type="button"
          className={onHero ? "text-white lg:hidden" : "text-primary lg:hidden"}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-primary/10 bg-cream px-5 py-8 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-[0.2em] text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 inline-flex w-fit"
            >
              Prendre RDV
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}