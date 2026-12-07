import type { CatalogEntry } from "@/lib/catalog/types";

export const comparisonCopy = {
  eyebrow: "Comparativo",
  breadcrumb: "Comparativos",
  heading: (name: string): [string, string] => ["Mundpay × " + name + ".", "Mais em cada venda."],
  introduction: "Compare a taxa pública das duas no cartão, venda por venda. Depois coloque a sua aprovação de hoje na calculadora e veja quanto a mais chega no mês.",
  cta: "Criar conta grátis",
  saleHeading: ["A mesma venda.", "Mais no seu bolso."] as [string, string],
  saleDescription: "Taxa pública de cada plataforma no cartão, numa venda no Brasil. E isso antes de somar os 97% de aprovação da Mundpay.",
  productPrice: "Preço do produto",
  net: "Chega para você",
  hundredSales: "Em 100 vendas iguais",
  perSale: "por venda com a Mundpay",
  recoveryTitle: "E a venda que nem chegaria.",
  recovery: "Com o Smart Multitry, a recusa pontual do cartão ganha outra tentativa. Coloque a sua aprovação de hoje e veja a diferença no mês.",
  performanceCta: "Calcular com a minha aprovação",
  feesNote: "Simulação de uma venda nacional no cartão, à vista. Valor exibido = preço menos a taxa da venda. Não inclui impostos, comissão de afiliado, antecipação ou condições negociadas. Taxas públicas consultadas em 16/09/2026:",
  title: (name: string) => "Mundpay × " + name + ": compare taxas e quanto chega | Mundpay",
  pageName: (name: string) => "Mundpay × " + name + ": comparativo de taxas",
  description: (name: string, difference: string, price: string) =>
    "Mundpay ou " + name + "? A mesma venda no cartão nas duas plataformas, com a taxa pública de cada uma, e uma calculadora com a sua aprovação. Em 100 vendas de " +
    price + ", " + difference + " a mais na Mundpay.",
  differenceFact: (price: string) => "a mais numa venda de " + price,
  approvalFact: "de aprovação",
  countriesFact: "países",
  faq: (name: string): CatalogEntry["faq"] => [
    ["A comparação considera a aprovação?",
      "A tabela de cima compara só a taxa pública no cartão. A aprovação a " + name +
        " não publica em número; por isso a calculadora abaixo usa uma estimativa que você ajusta com o dado do seu painel."],
    ["Como migrar da " + name + " para a Mundpay?",
      "Crie a conta e fale com o time. A gente olha a sua operação atual, os produtos e as integrações, e acompanha a migração com você."],
    ["Posso continuar vendendo no Brasil?",
      "Pode. A mesma conta vende no Pix e no cartão no Brasil e para mais de 190 países, em 130 moedas."],
  ],
  benefits: {
    eyebrow: "E quando você vende fora",
    heading: ["O Brasil é o começo.", "Não o limite."],
    items: [
      { icon: "globe", title: "190+ países, 130 moedas", description: "O checkout abre no idioma, na moeda e nos métodos de quem compra." },
      { icon: "multitry", title: "Smart Multitry", description: "Recusa pontual no cartão ganha outra tentativa, em outra adquirente." },
      { icon: "clock", title: "Saque em até 3 dias", description: "Na venda global, a 9,90% + US$ 0,50. No Pix do Brasil, no mesmo dia." },
    ],
  } satisfies NonNullable<CatalogEntry["benefits"]>,
  steps: {
    heading: ["Migrar é", "acompanhado."],
    items: [
      { title: "Crie a conta", description: "Grátis, sem mensalidade e sem adesão." },
      { title: "Fale com o time", description: "A gente olha produtos, checkouts e integrações." },
      { title: "Vire a chave", description: "Com o checkout testado e a primeira venda acompanhada." },
    ],
  } satisfies NonNullable<CatalogEntry["steps"]>,
};

export type ComparisonPageCopy = Pick<typeof comparisonCopy,
  "eyebrow" | "breadcrumb" | "heading" | "introduction" | "cta" | "title" | "pageName" | "description"
  | "differenceFact" | "approvalFact" | "countriesFact" | "faq" | "benefits" | "steps"
>;
