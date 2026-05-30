import { WhatsAppLink } from "./WhatsAppLink";
import { whatsappLink } from "@/lib/business";
import { MessageCircle, Sparkles } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-600 to-brand-700 py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(circle at 100% 100%, rgba(15,23,42,0.5), transparent 40%)",
        }}
      />

      <div className="container-pad relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Orçamento gratuito e sem compromisso
          </div>

          <h2 className="mt-6 text-balance font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Pronto para valorizar o seu imóvel?
          </h2>
          <p className="mt-5 text-balance text-lg text-brand-50/95">
            Não adie mais a remodelação dos seus sonhos. A equipa da CCR
            Serviços Gerais está pronta para ajudar.
          </p>

          <div className="mt-9 flex justify-center">
            <WhatsAppLink
              location="final_cta"
              href={whatsappLink()}
              className="group inline-flex h-16 items-center justify-center gap-3 rounded-full bg-white px-8 text-base font-bold text-navy-900 shadow-2xl shadow-navy-900/20 transition hover:bg-navy-50 sm:text-lg"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-white transition group-hover:scale-110">
                <MessageCircle className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
              </span>
              Solicitar Orçamento Grátis via WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
