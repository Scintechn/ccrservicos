import { WhatsAppLink } from "./WhatsAppLink";
import { whatsappLink } from "@/lib/business";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <WhatsAppLink
      location="fab"
      href={whatsappLink()}
      aria-label="Falar com a CCR pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
    >
      <span className="relative inline-flex">
        <span className="whatsapp-pulse relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-whatsapp/40 transition hover:scale-105 hover:bg-whatsapp-dark sm:h-16 sm:w-16">
          <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.2} aria-hidden="true" />
        </span>
      </span>
      <span className="sr-only">Pedir orçamento grátis no WhatsApp</span>
    </WhatsAppLink>
  );
}
