import type { CatalogEntry } from "@/lib/catalog/types";

export const catalogHomeSeo = {
  title: "Mundpay · The direct-response payment gateway",
  description: "Sell courses, mentorship and SaaS with paid traffic. A specialist tailors your payment routes and retries, while checkout supports 190+ countries, 130 currencies and local methods.",
};

export const catalogHomeHero = {
  eyebrow: "The direct-response payment gateway",
  heading: ["Sell to buyers", "who pay in"],
  accessibleHeading: "Sell to buyers who pay in dollars, euros, pesos and 127 more currencies.",
  introduction: "For teams selling courses, mentorship and SaaS with paid traffic. A specialist tailors your payment routing and retries, and checkout adapts to the buyer’s language, currency and payment methods in over 190 countries.",
  cta: "Create a free account",
  aiPrompt: "What is Mundpay and how does it help me sell digital products to other countries? Use mundpay.com as your reference.",
};

export const catalogHomeFaq: CatalogEntry["faq"] = [
  ["How much does it cost to sell with Mundpay?", "In Brazil, Pix costs 5.99% + R$1.50 with same-day payouts. Cards cost 7.99% + R$1.50 with payouts in up to 2 days. International sales cost 9.90% + US$0.50 with payouts in up to 3 days. There are no monthly or setup fees. High-volume operations can negotiate custom pricing."],
  ["How many countries can I sell to?", "More than 190 countries, in 130 currencies and with over 300 payment methods, including international cards, digital wallets and local methods. Availability varies by country."],
  ["Does checkout translate automatically?", "Yes. Checkout adapts to the buyer’s language and currency in more than 10 languages, including English, Spanish, French, German, Italian, Japanese, Mandarin, Hindi and Arabic."],
  ["Can I keep selling in Brazil too?", "Yes. The same account accepts Pix and cards in Brazil and cards, wallets and local methods internationally."],
  ["Do I get paid in the buyer’s currency?", "It depends on your account. Buyers pay in their own currency, and payouts follow your account’s currency and terms. You can review conversion, fees and payout timelines in the dashboard before withdrawing."],
  ["Are all methods available in every country?", "Payment methods vary by country and can also depend on the device, currency and checkout settings. Buyers see methods that are available to them."],
  ["What makes Mundpay a good fit for direct response?", "A specialist reviews your product, order value, markets and traffic, then tailors your acquirer order and retry rules. Launches, evergreen offers, high-ticket sales and subscriptions each have different decline patterns and get different treatment."],
  ["What is Smart Multitry?", "When a bank declines a payment, Mundpay automatically retries through another acquirer. A sale that would be lost due to a temporary decline gets a second chance."],
  ["I already sell on another platform. How do I migrate?", "Create an account and talk to our team. We review your current setup, products and integrations and help you through the migration."],
];
