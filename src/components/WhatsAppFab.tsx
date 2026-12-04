import { MessageCircle } from "lucide-react";
import { contact } from "@/data/content";

export function WhatsAppFab() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#20ba5a] py-3 pl-4 pr-5 text-white shadow-[0_12px_40px_-8px_rgba(32,186,90,0.65)] transition hover:scale-[1.03] hover:bg-[#1fad53]"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={2} />
      <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
        WhatsApp
      </span>
    </a>
  );
}