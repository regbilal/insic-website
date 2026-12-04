"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Demande INSIC")}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] bg-primary-deep text-white shadow-2xl shadow-primary/20">
          <div className="grid lg:grid-cols-2">
            <Reveal className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r lg:p-12">
              <SectionHeading
                light
                eyebrow="Contact"
                title={
                  <>
                    Parlons de votre{" "}
                    <span className="italic text-accent">futur</span>
                  </>
                }
                description="Chaque parcours est unique. Nous sommes là pour concevoir l'accompagnement qui vous correspond."
              />

              <ul className="mt-10 space-y-6">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-start gap-4 text-white/75 transition hover:text-white"
                  >
                    <Mail className="mt-0.5 text-accent" size={18} />
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phoneFix}`}
                    className="flex items-start gap-4 text-white/75 transition hover:text-white"
                  >
                    <Phone className="mt-0.5 text-accent" size={18} />
                    Fix: {contact.phoneFixDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phoneMob}`}
                    className="flex items-start gap-4 text-white/75 transition hover:text-white"
                  >
                    <Phone className="mt-0.5 text-accent" size={18} />
                    Mob: {contact.phoneMobDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 text-white/75 transition hover:text-white"
                  >
                    <MapPin className="mt-0.5 text-accent" size={18} />
                    {contact.address}
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="bg-white p-8 text-primary lg:p-12">
              <form onSubmit={onSubmit}>
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent">
                  Contactez-nous maintenant
                </p>
                <div className="mt-6 space-y-4">
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Votre nom
                    </span>
                    <input
                      required
                      name="name"
                      className="mt-2 w-full rounded-xl border border-primary/12 bg-cream/60 px-4 py-3 text-primary outline-none ring-accent/30 focus:ring-2"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Votre email
                    </span>
                    <input
                      required
                      type="email"
                      name="email"
                      className="mt-2 w-full rounded-xl border border-primary/12 bg-cream/60 px-4 py-3 text-primary outline-none ring-accent/30 focus:ring-2"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Votre message
                    </span>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      className="mt-2 w-full resize-y rounded-xl border border-primary/12 bg-cream/60 px-4 py-3 text-primary outline-none ring-accent/30 focus:ring-2"
                    />
                  </label>
                </div>
                <button type="submit" className="btn-primary mt-6 w-full justify-center">
                  Envoyer la demande
                </button>
                {sent ? (
                  <p className="mt-4 text-center text-sm text-muted">
                    Votre client mail va s&apos;ouvrir pour envoyer le message.
                  </p>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}