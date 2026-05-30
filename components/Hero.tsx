import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";
import { whatsappLink } from "@/lib/business";
import { MessageCircle, MapPin, ShieldCheck, Hammer } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(249,115,22,0.35), transparent 45%), radial-gradient(circle at 85% 80%, rgba(37,211,102,0.18), transparent 50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="container-pad relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div className="float-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-brand-200 backdrop-blur">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Porto · Braga · Viana do Castelo · Guimarães
          </div>

          <h1 className="mt-6 text-balance font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Remodelações e Obras{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Rigorosas
            </span>{" "}
            no Norte de Portugal
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-navy-200 sm:text-lg">
            Transforme a sua casa ou espaço comercial com a CCR. Garantimos
            cumprimento rigoroso de prazos, acabamentos premium e acompanhamento
            de chave na mão. Peça já o seu orçamento gratuito por WhatsApp.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppLink
              location="hero"
              href={whatsappLink()}
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-whatsapp px-7 text-base font-semibold text-white shadow-lg shadow-whatsapp/30 transition hover:bg-whatsapp-dark"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              Falar Connosco por WhatsApp
            </WhatsAppLink>
            <a
              href="#servicos"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/20 px-6 text-base font-medium text-white transition hover:bg-white/10"
            >
              Ver Serviços
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:max-w-md sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-navy-300">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                Garantia
              </dt>
              <dd className="mt-1 font-display text-lg font-bold">Chave-na-mão</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-navy-300">
                <Hammer className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                Equipa
              </dt>
              <dd className="mt-1 font-display text-lg font-bold">Qualificada</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="flex items-center gap-1.5 text-xs text-navy-300">
                <MapPin className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                Cobertura
              </dt>
              <dd className="mt-1 font-display text-lg font-bold">Região Norte</dd>
            </div>
          </dl>
        </div>

        <div className="relative hidden lg:block">
          <div
            className="absolute -inset-8 rounded-3xl bg-gradient-to-tr from-brand-500/20 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-navy-800 shadow-2xl">
            <Image
              src="/hero-construction.jpg"
              alt="Profissional da CCR a perfurar parede de tijolo numa obra de remodelação"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 0vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-900/30 to-transparent"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/95 p-5 text-navy-900 shadow-xl backdrop-blur">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-navy-500">
                    Resposta rápida
                  </p>
                  <p className="mt-1 font-display text-base font-bold leading-snug">
                    Orçamento gratuito em poucos dias úteis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
