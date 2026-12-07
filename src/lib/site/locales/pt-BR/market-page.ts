import type { MarketPageCopy } from "@/lib/catalog/market-page-copy";
import { paymentTypeCopy } from "./paymentMethodTypes";

export const marketPageCopy = {
  title: ({ destination, methods }) => "Vender " + destination + ": " + methods + " e cartão | Mundpay",
  description: ({ destination, methods, currencyLabel, checkoutLanguage }) =>
    "Venda " + destination + " com " + methods + ", cartão, Apple Pay e Google Pay. O comprador paga em " + currencyLabel +
    ", com checkout em " + checkoutLanguage.toLowerCase() + ". Você recebe pela Mundpay.",
  eyebrow: (region) => "Venda global · " + region,
  heading: (place) => ["Venda para", place + "."],
  intro: ({ currencyLabel }) => "O comprador paga em " + currencyLabel + ", com o método que já usa, e você recebe pela sua conta Mundpay.",
  callToAction: (destination) => "Vender " + destination,
  checkoutFact: "no checkout",
  faq: ({ location, methods, currencyLabel }) => [
    ["Quais métodos de pagamento a Mundpay aceita " + location + "?",
      methods + ", além de cartões internacionais (Visa, Mastercard e American Express), Apple Pay e Google Pay. O checkout identifica o país do comprador e mostra esses métodos sozinho."],
    ["Em que moeda o comprador " + location + " paga?",
      "Em " + currencyLabel + ". O preço aparece na moeda dele, e o seu recebimento segue a moeda e as condições da sua conta, com conversão e prazo visíveis no painel."],
    ["Preciso de empresa " + location + " para vender?",
      "Não. O comprador paga no país dele, com o método dele, e você recebe pela sua conta Mundpay."],
  ],
  steps: ({ place, location, currencyName, currencyCode, checkoutLanguage, methods }, isBrazil) => ({
    heading: ["Um preço.", "Pronto para " + place + "."],
    items: [
      { title: "Defina o preço", description: "O preço base vira " + currencyName.toLowerCase() + " para quem compra " + location + "." },
      { title: "O checkout reconhece " + place, description: "Idioma " + checkoutLanguage.toLowerCase() + ", preço em " + currencyCode + " e " + methods + ", sem configurar nada." },
      { title: "Você recebe", description: isBrazil ? "No mesmo dia no Pix e em até 2 dias no cartão." : "Em até 3 dias, pela sua conta Mundpay." },
    ],
  }),
  checkout: {
    eyebrow: (location) => "— O checkout " + location + " —",
    heading: ["O que o comprador vê.", "Na língua e na moeda dele."],
    description: (location) =>
      "Clique em um método para ver como ele funciona. O mesmo link de checkout se ajusta sozinho quando alguém " + location + " abre a página.",
    howToPay: "Como ele paga",
    worldwide: "todos os países",
    types: {
      cartao: paymentTypeCopy.cartao.name,
      carteira: paymentTypeCopy.carteira.name,
      instantaneo: paymentTypeCopy.instantaneo.name,
      banco: paymentTypeCopy.banco.name,
      dinheiro: paymentTypeCopy.dinheiro.name,
      parcelado: paymentTypeCopy.parcelado.name,
      debito: paymentTypeCopy.debito.name,
      movel: paymentTypeCopy.movel.name,
    },
    receipt: {
      title: "Quanto chega de uma venda",
      card: "Cartão",
      pixRate: "5,99% + R$ 1,50",
      cardRate: "7,99% + R$ 1,50",
      internationalRate: "9,90% + US$ 0,50",
      sameDay: "no mesmo dia",
      twoDays: "em até 2 dias",
      threeDays: "em até 3 dias",
      buyerPays: "O comprador paga",
      globalFee: "Taxa global",
      perSale: "só quando vende",
      youReceive: "Você recebe",
      exchangeNote: "Câmbio ilustrativo.",
      allFees: "Ver todas as taxas",
    },
  },
} satisfies MarketPageCopy;
