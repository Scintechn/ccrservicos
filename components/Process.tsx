import { MessageCircle, ClipboardCheck, FileSignature, type LucideIcon } from "lucide-react";

type Step = {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Contacto Inicial",
    description: "Clica no botão e detalha o que precisa pelo WhatsApp.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Visita Técnica",
    description:
      "Agendamos uma visita ao local (Porto, Braga, Viana) para medir e avaliar o espaço sem compromisso.",
  },
  {
    icon: FileSignature,
    number: "03",
    title: "Proposta Comercial",
    description:
      "Recebe o seu orçamento detalhado em poucos dias e iniciamos a obra mediante contrato.",
  },
];

export function Process() {
  return (
    <section id="processo" className="bg-white py-20 sm:py-24">
      <div className="container-pad">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Como Trabalhamos
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Três passos simples até à sua obra
          </h2>
        </div>

        <ol className="relative mt-14 grid gap-8 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-12 hidden h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-300 to-transparent md:block"
          />

          {steps.map(({ icon: Icon, number, title, description }) => (
            <li key={number} className="relative flex flex-col items-center text-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-200 bg-white shadow-sm">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/25">
                  <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="absolute -bottom-1 right-0 rounded-full bg-navy-900 px-2 py-0.5 font-display text-xs font-bold text-white">
                  {number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-navy-900">
                {title}
              </h3>
              <p className="mt-3 max-w-xs leading-relaxed text-navy-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
