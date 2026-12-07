import type { PaymentMethodPageCopy } from "../pt-BR/paymentMethodPage";

export const paymentMethodPageCopy = {
  allMarkets: "Every country supported by checkout.",
  marketsLink: "Explore the markets",
  allMethods: "See all payment methods",
  availableIn: "Available in",
  country: "Country",
  countries: "Countries",
  countryFact: "country",
  countriesFact: "countries",
  typeFact: "type",
  currencyFact: "currency",
  currenciesFact: "currencies",
  methodsBreadcrumb: "Payment methods",
  benefitsHeading: "More buyers can pay.",
  demoEyebrow: "In practice",
  demoHeading: (name) => ["Where buyers see " + name + ".", "And how they pay."],
  demoDescription: (name, location) =>
    "See what checkout looks like for a buyer " + location + " with " + name + " selected. Complete the simulated purchase to see the result.",
  eyebrowBenefits: (name) => "Why offer " + name,
  relatedHeading: ["Other payment methods", "of the same type."],
  globalCoverage: "in every country supported by checkout",
  globalTitleCoverage: "worldwide",
  globalAudience: "to buyers in more than 190 countries",
  audience: (coverage) => "to buyers " + coverage,
  heading: (name) => ["Accept " + name, "at checkout."],
  introduction: (description, name, coverage) =>
    description + " Mundpay shows " + name + " to buyers " + coverage + ".",
  cta: (name) => "Accept " + name,
  title: (name, coverage) => "Accept " + name + " at checkout " + coverage + " | Mundpay",
  description: (description, name, audience) =>
    (description + " Accept " + name + " with Mundpay Checkout and sell " + audience + ".").slice(0, 300),
  faq: (name, countries, global) => [
    ["Do I need a separate contract or integration to accept " + name + "?",
      "No. Local payment methods are built into Mundpay Checkout and appear for buyers in the supported markets."],
    ["In which countries does " + name + " appear at checkout?", global
      ? "It is available in every country supported by checkout, more than 190 in all."
      : "It is available in " + countries + ". Checkout detects the buyer’s country and shows " + name + " automatically."],
    ["What currency do I receive when a buyer pays with " + name + "?",
      "Buyers pay in their own currency. Payouts follow your account currency and terms, and you can check rates, fees and timing in the dashboard before withdrawing."],
  ],
} satisfies PaymentMethodPageCopy;
