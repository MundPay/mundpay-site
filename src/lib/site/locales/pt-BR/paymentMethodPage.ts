export const paymentMethodPageCopy = {
  allMarkets: "Todos os países do checkout.",
  marketsLink: "Ver os mercados",
  allMethods: "Ver todos os métodos",
  availableIn: "Disponível em",
  country: "País",
  countries: "Países",
  countryFact: "país",
  countriesFact: "países",
  typeFact: "tipo",
  currencyFact: "moeda",
  currenciesFact: "moedas",
  methodsBreadcrumb: "Métodos",
  benefitsHeading: "Mais gente consegue pagar.",
  demoEyebrow: "Na prática",
  demoHeading: (name: string): [string, string] => ["Onde " + name + " aparece.", "E como o comprador paga."],
  demoDescription: (name: string, location: string) =>
    "O checkout de quem compra " + location + ", com " + name + " já escolhido. Clique em finalizar e veja o que o comprador vê.",
  eyebrowBenefits: (name: string) => "Por que oferecer " + name,
  relatedHeading: ["Outros métodos", "do mesmo tipo."] as [string, string],
  globalCoverage: "em todos os países do checkout",
  globalTitleCoverage: "no mundo inteiro",
  globalAudience: "para mais de 190 países",
  audience: (coverage: string) => "para quem compra " + coverage,
  heading: (name: string): [string, string] => ["Aceite " + name, "no seu checkout."],
  introduction: (description: string, name: string, coverage: string) =>
    description + " Na Mundpay, " + name + " aparece para quem compra " + coverage + ".",
  cta: (name: string) => "Aceitar " + name,
  title: (name: string, coverage: string) => name + " no checkout: aceite " + name + " " + coverage + " | Mundpay",
  description: (description: string, name: string, audience: string) =>
    (description + " Aceite " + name + " no checkout da Mundpay e venda " + audience + ".").slice(0, 300),
  faq: (name: string, countries: string, global: boolean): [string, string][] => [
    ["Preciso de contrato ou integração para aceitar " + name + "?",
      "Não precisa integrar nada. Os métodos locais fazem parte do checkout da Mundpay e aparecem para o comprador do país certo."],
    ["Em que países " + name + " aparece no checkout?", global
      ? "Em todos os países do checkout, mais de 190."
      : countries + ". O checkout identifica o país do comprador e mostra " + name + " sozinho."],
    ["Em que moeda recebo uma venda por " + name + "?",
      "O comprador paga na moeda dele e o recebimento segue a moeda e as condições da sua conta, com conversão, taxa e prazo visíveis no painel antes do saque."],
  ],
};

export type PaymentMethodPageCopy = typeof paymentMethodPageCopy;
