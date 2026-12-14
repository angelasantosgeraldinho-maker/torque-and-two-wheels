import { useLocation } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { whatsappUrl } from "@/lib/site";

export function WhatsAppFloat() {
  const { pathname } = useLocation();
  const isVehiclePage = pathname.startsWith("/estoque/");

  if (isVehiclePage) return null;

  return (
    <a
      href={whatsappUrl("Olá, M Motors! Vim pelo site e gostaria de atendimento.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar com a M Motors no WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex min-h-13 items-center gap-2 rounded-full bg-primary px-5 font-display text-[0.68rem] font-semibold tracking-[0.1em] text-primary-foreground uppercase shadow-elegant transition-transform duration-300 hover:-translate-y-1 sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
