import type { MarketPageCopy } from "@/lib/catalog/market-page-copy";

export const marketPageCopy = {
  title: ({ destination, methods }) => "Sell " + destination + ": " + methods + " and cards | Mundpay",
  description: ({ destination, methods, currencyLabel, checkoutLanguage }) =>
    "Sell " + destination + " with " + methods + ", cards, Apple Pay and Google Pay. Checkout uses " + currencyLabel + " and " + checkoutLanguage + ". Get paid through Mundpay.",
  eyebrow: (region) => "Global sales · " + region,
  heading: (place) => ["Sell to", place + "."],
  intro: ({ currencyLabel }) => "Buyers see prices in " + currencyLabel + " and pay with a method they already use. You get paid through your Mundpay account.",
  callToAction: (destination) => "Sell " + destination,
  checkoutFact: "at checkout",
  faq: ({ location, methods, currencyLabel }) => [
    ["What payment methods does Mundpay accept " + location + "?",
      methods + ", plus international cards (Visa, Mastercard and American Express), Apple Pay and Google Pay. Checkout detects the buyer’s country and automatically shows the right methods."],
    ["What currency do buyers " + location + " pay in?",
      "Checkout uses " + currencyLabel + ". You receive funds according to your account currency and terms. Exchange rates and payout timing are visible in the dashboard."],
    ["Do I need a company " + location + " to sell there?",
      "No. Buyers pay using local methods and you get paid through your Mundpay account."],
  ],
  steps: ({ place, location, currencyName, currencyCode, checkoutLanguage, methods }, isBrazil) => ({
    heading: ["One price.", "Ready for " + place + "."],
    items: [
      { title: "Set your price", description: "Your base price is converted to " + currencyName + " for buyers " + location + "." },
      { title: "Checkout adapts to the buyer", description: "The checkout uses " + checkoutLanguage + ", prices in " + currencyCode + " and offers " + methods + ". This is automatic." },
      { title: "Get paid", description: isBrazil ? "Same day for Pix and within 2 days for cards." : "Within 3 days through your Mundpay account." },
    ],
  }),
  checkout: {
    eyebrow: (location) => "— Checkout " + location + " —",
    heading: ["What the buyer sees.", "In their language and currency."],
    description: (location) =>
      "Choose a method to see how it works. The same checkout link adapts automatically when a buyer " + location + " opens it.",
    howToPay: "How buyers pay",
    worldwide: "all countries",
    types: {
      cartao: "Card",
      carteira: "Digital wallet",
      instantaneo: "Instant payment",
      banco: "Bank payment",
      dinheiro: "Cash and payment code",
      parcelado: "Buy now, pay later",
      debito: "Direct debit",
      movel: "Mobile money",
    },
    receipt: {
      title: "What you receive from a sale",
      card: "Card",
      pixRate: "5.99% + R$1.50",
      cardRate: "7.99% + R$1.50",
      internationalRate: "9.90% + US$0.50",
      sameDay: "same day",
      twoDays: "within 2 days",
      threeDays: "within 3 days",
      buyerPays: "The buyer pays",
      globalFee: "International fee",
      perSale: "only when you sell",
      youReceive: "You receive",
      exchangeNote: "Illustrative exchange rate.",
      allFees: "See all fees",
    },
  },
} satisfies MarketPageCopy;
