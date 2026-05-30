import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";
import { PhoneLink } from "./PhoneLink";
import { business, whatsappLink } from "@/lib/business";
import { MessageCircle, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-300">
      <div className="container-pad py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo variant="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-400">
              Remodelações, reabilitação e serviços gerais com cumprimento
              rigoroso de prazos em toda a Região Norte de Portugal.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contactos
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <WhatsAppLink
                  location="footer"
                  href={whatsappLink()}
                  className="inline-flex items-center gap-2 text-navy-300 transition hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                  {business.whatsapp.display}
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink
                  location="footer"
                  href={business.phone.mobile.href}
                  className="inline-flex items-center gap-2 text-navy-300 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  {business.phone.mobile.display}
                </PhoneLink>
              </li>
              <li className="inline-flex items-start gap-2 text-navy-300">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-500" aria-hidden="true" />
                <span>{business.serviceAreas.join(" · ")}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Informação Legal
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={business.legal.privacyPolicyUrl}
                  className="text-navy-300 transition hover:text-white"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href={business.legal.livroReclamacoesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-300 transition hover:text-white"
                >
                  Livro de Reclamações Eletrónico
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-xs text-navy-500">
          © 2026 {business.legalName}. Todos os direitos reservados. Atuamos em
          toda a Região Norte de Portugal.
        </div>
      </div>
    </footer>
  );
}
