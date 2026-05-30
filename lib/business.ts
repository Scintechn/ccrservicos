export const business = {
  legalName: "CCR Serviços Gerais e Reformas",
  brandName: "CCR",
  brandFull: "CCR Serviços Gerais e Reformas",
  tagline: "Remodelações e Obras Rigorosas no Norte de Portugal",
  siteUrl: "https://ccrservicos.pt",
  region: "Região Norte de Portugal",
  serviceAreas: ["Porto", "Braga", "Viana do Castelo", "Guimarães"],
  phone: {
    mobile: { display: "+351 961 095 217", href: "tel:+351961095217" },
  },
  whatsapp: {
    display: "+351 961 095 217",
    number: "351961095217",
    defaultMessage:
      "Olá CCR! Gostaria de pedir um orçamento gratuito para uma obra/remodelação.",
  },
  legal: {
    privacyPolicyUrl: "/politica-de-privacidade",
    livroReclamacoesUrl: "https://www.livroreclamacoes.pt/",
  },
} as const;

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(message ?? business.whatsapp.defaultMessage);
  return `https://wa.me/${business.whatsapp.number}?text=${text}`;
}
