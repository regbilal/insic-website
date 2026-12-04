import Image from "next/image";
import Link from "next/link";
import { ASSETS, contact, social } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/10 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 sm:flex-row lg:px-8">
        <Link href="#top" className="relative h-10 w-28">
          <Image
            src={`${ASSETS}/pics/logo.png`}
            alt="INSIC"
            fill
            className="object-contain object-left"
            sizes="112px"
          />
        </Link>
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-muted">
          © 2026 Institut INSIC. Tous droits réservés.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs text-muted">
          <a href={social.instagram} className="hover:text-primary">
            Instagram
          </a>
          <a href={contact.whatsapp} className="hover:text-primary">
            WhatsApp
          </a>
          <a href="https://conceptify.pro" className="hover:text-primary">
            Conceptify
          </a>
        </div>
      </div>
    </footer>
  );
}