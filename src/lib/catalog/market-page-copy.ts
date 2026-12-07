import type { CatalogEntry, PaymentType } from "./types";

export type MarketPageTerms = {
  place: string;
  location: string;
  destination: string;
  currencyLabel: string;
  currencyName: string;
  currencyCode: string;
  checkoutLanguage: string;
  methods: string;
};

export type MarketPageCopy = {
  title: (terms: MarketPageTerms) => string;
  description: (terms: MarketPageTerms) => string;
  eyebrow: (region: string) => string;
  heading: (place: string) => [string, string];
  intro: (terms: MarketPageTerms) => string;
  callToAction: (destination: string) => string;
  checkoutFact: string;
  faq: (terms: MarketPageTerms) => CatalogEntry["faq"];
  steps: (terms: MarketPageTerms, isBrazil: boolean) => NonNullable<CatalogEntry["steps"]>;
  checkout: {
    eyebrow: (location: string) => string;
    heading: [string, string];
    description: (location: string) => string;
    howToPay: string;
    worldwide: string;
    types: Record<PaymentType, string>;
    receipt: {
      title: string;
      card: string;
      pixRate: string;
      cardRate: string;
      internationalRate: string;
      sameDay: string;
      twoDays: string;
      threeDays: string;
      buyerPays: string;
      globalFee: string;
      perSale: string;
      youReceive: string;
      exchangeNote: string;
      allFees: string;
    };
  };
};

export type MarketPageTranslations = {
  descriptions: Record<string, string>;
  articles: Record<string, string>;
  languageNames: Record<"zh" | "ko", string>;
};
