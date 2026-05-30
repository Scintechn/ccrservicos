import {
  Home,
  Building2,
  Wrench,
  Store,
  type LucideIcon,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Home,
    title: "Remodelações Interiores",
    description:
      "Cozinhas modernas, casas de banho completas, pintura, tetos falsos e chão flutuante.",
  },
  {
    icon: Building2,
    title: "Construção e Reabilitação",
    description:
      "Ampliação de moradias, isolamento térmico/acústico (Capoto) e reabilitação de fachadas.",
  },
  {
    icon: Wrench,
    title: "Serviços Gerais e Manutenção",
    description:
      "Pichelaria (canalização), eletricidade residencial, pladur e carpintaria estrutural.",
  },
  {
    icon: Store,
    title: "Obras Comerciais",
    description:
      "Renovação rápida de lojas, escritórios e espaços de atendimento ao público com o mínimo impacto no seu negócio.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-white py-20 sm:py-24">
      <div className="container-pad">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            O Que Fazemos
          </span>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Soluções completas para a sua obra
          </h2>
          <p className="mt-4 text-balance text-navy-600">
            Da pequena reparação à remodelação integral — uma equipa única para
            cuidar de tudo, com qualidade e tempo controlado.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group relative flex flex-col rounded-2xl border border-navy-100 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
