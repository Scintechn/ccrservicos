import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";
import { PhoneLink } from "./PhoneLink";
import { whatsappLink, business } from "@/lib/business";
import { MessageCircle, Phone } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-navy-100 bg-white/85 backdrop-blur-md">
      <div className="container-pad flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#top" className="rounded-lg" aria-label="CCR — Página inicial">
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          <a href="#servicos" className="text-sm font-medium text-navy-700 transition hover:text-brand-600">
            Serviços
          </a>
          <a href="#porque-ccr" className="text-sm font-medium text-navy-700 transition hover:text-brand-600">
            Porquê a CCR
          </a>
          <a href="#processo" className="text-sm font-medium text-navy-700 transition hover:text-brand-600">
            Processo
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <PhoneLink
            location="header"
            href={business.phone.mobile.href}
            className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-navy-800 transition hover:bg-navy-50 sm:inline-flex"
            aria-label={`Telefonar para ${business.phone.mobile.display}`}
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {business.phone.mobile.display}
          </PhoneLink>
          <WhatsAppLink
            location="header"
            href={whatsappLink()}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-semibold text-white shadow-sm shadow-whatsapp/30 transition hover:bg-whatsapp-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
