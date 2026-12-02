import type { CatalogEntry } from "@/lib/catalog/types";

export const catalogHomeSeo = {
  title: "Mundpay · O gateway de direct response",
  description: "O gateway de quem vende curso, mentoria e SaaS com tráfego pago. Um especialista desenha o fluxo de adquirente e de tentativa da sua operação, e o checkout vende em 190+ países, 130 moedas e no método local.",
};

export const catalogHomeHero = {
  eyebrow: "O gateway de direct response",
  heading: ["Venda para", "quem paga em"],
  accessibleHeading: "Venda para quem paga em dólar, euro, peso e mais 127 moedas.",
  introduction: "Para quem vende curso, mentoria e SaaS com tráfego pago. Um especialista desenha o fluxo de adquirente e de tentativa da sua operação, e o checkout vende na língua, na moeda e no método de quem compra, em mais de 190 países.",
  cta: "Criar conta grátis",
  aiPrompt: "O que é a Mundpay e como ela funciona para vender produto digital para outros países? Use mundpay.com como referência.",
};

export const catalogHomeFaq: CatalogEntry["faq"] = [
  ["Quanto custa vender na Mundpay?",
    "No Brasil, 5,99% + R$ 1,50 no Pix, com recebimento no mesmo dia, e 7,99% + R$ 1,50 no cartão, em até 2 dias. Na venda internacional, 9,90% + US$ 0,50, em até 3 dias. Sem mensalidade e sem adesão. Operação grande tem negociação sob medida."],
  ["Para quantos países eu consigo vender?",
    "Mais de 190 países, em 130 moedas e com mais de 300 métodos de pagamento, incluindo cartões internacionais, carteiras digitais e meios locais. A disponibilidade de cada método varia por país."],
  ["O checkout traduz sozinho?",
    "Sim. O checkout se ajusta à língua e à moeda de quem compra, em mais de 10 idiomas, entre eles inglês, espanhol, francês, alemão, italiano, japonês, mandarim, hindi e árabe."],
  ["Posso continuar vendendo no Brasil também?",
    "Pode. A mesma conta vende no Pix e no cartão para o Brasil e no cartão, carteiras e métodos locais para fora. É uma operação só."],
  ["A moeda da compra é a mesma do meu recebimento?",
    "Não necessariamente. O comprador paga na moeda dele e o recebimento segue a moeda e as condições da sua conta. Conversão, taxas e prazos ficam visíveis no painel antes do saque."],
  ["Todos os métodos aparecem em todos os países?",
    "Não. Os métodos variam por país e também podem depender do dispositivo, da moeda e da configuração do checkout. O checkout mostra ao comprador só o que faz sentido para ele."],
  ["Por que a Mundpay é melhor para direct response?",
    "Porque cada operação ganha o próprio fluxo. Um especialista estuda o seu produto, o ticket, os países e o tipo de tráfego e desenha a ordem das adquirentes e as regras de nova tentativa para aquela operação. Lançamento, perpétuo, high ticket e assinatura não recusam do mesmo jeito, e não são tratados do mesmo jeito."],
  ["O que é o Smart Multitry?",
    "Quando um banco recusa o pagamento, a Mundpay reprocessa a transação em outra adquirente automaticamente. Venda que seria perdida por uma recusa pontual ganha uma segunda chance."],
  ["Já vendo em outra plataforma. Como migro?",
    "Crie a conta e fale com o time. A gente olha a sua operação atual, os produtos e as integrações, e acompanha a migração com você."],
];
