import { MessageCircle } from "lucide-react";
import { contact, social } from "@/data/content";

const items = [
  { href: social.facebook, label: "Facebook", short: "Fb" },
  { href: social.instagram, label: "Instagram", short: "Ig" },
  {
    href: contact.whatsapp,
    label: "WhatsApp",
    short: "Wa",
    icon: MessageCircle,
  },
  { href: social.linkedin, label: "LinkedIn", short: "In" },
];

export function SocialRail({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-5 ${className}`}>
      <div className="h-16 w-px bg-white/20" />
      {items.map(({ href, label, short, icon: Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white/50 transition hover:border-accent hover:text-accent"
        >
          {Icon ? <Icon size={16} strokeWidth={1.5} /> : short}
        </a>
      ))}
    </div>
  );
}