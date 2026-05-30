import { CalendarCheck, FileText, HardHat, type LucideIcon } from "lucide-react";

type Pillar = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const pillars: Pillar[] = [
  {
    icon: CalendarCheck,
    title: "Cumprimento de Prazos",
    description:
      "Planeamento rigoroso por etapas para que a sua obra termine no dia combinado, sem surpresas.",
  },
  {
    icon: FileText,
    title: "Orçamentos Transparentes",
    description:
      "Sem custos ocultos. Apresentamos uma folha de encargos detalhada com materiais e mão de obra discriminados.",
  },
  {
    icon: HardHat,
    title: "Mão de Obra Qualificada",
    description:
      "Uma equipa experiente no Norte que respeita as normas técnicas e mantém o estaleiro limpo e organizado.",
  },
];

export function TrustFactors() {
  return (
    <section id="porque-ccr" className="bg-navy-50 py-20 sm:py-24">
      <div className="container-pad">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Porquê a CCR?
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Confiança construída obra após obra
          </h2>
          <p className="mt-4 text-balance text-navy-600">
            Os três pilares que tornam cada projeto da CCR previsível, honesto
            e bem executado.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="relative flex flex-col rounded-3xl bg-white p-8 shadow-sm shadow-navy-900/5 ring-1 ring-navy-100"
            >
              <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-xs font-bold text-white shadow-md shadow-brand-500/30">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/25">
                <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-navy-900">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-navy-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
