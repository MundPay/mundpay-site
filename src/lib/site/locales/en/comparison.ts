import type { ComparisonPageCopy } from "../pt-BR/comparison";

export const comparisonPageCopy = {
  eyebrow: "Comparison",
  breadcrumb: "Comparisons",
  heading: (name) => ["Mundpay × " + name + ".", "Keep more per sale."],
  introduction: "Compare both platforms’ public card fees on the same sale. Then enter your current approval rate in the calculator to see how much more you could keep each month.",
  cta: "Create a free account",
  title: (name) => "Mundpay vs. " + name + ": compare fees and payouts | Mundpay",
  pageName: (name) => "Mundpay vs. " + name + ": fee comparison",
  description: (name, difference, price) =>
    "Mundpay or " + name + "? Compare public card fees for the same sale and run the numbers with your approval rate. On 100 sales of " +
    price + ", you keep " + difference + " more with Mundpay.",
  differenceFact: (price) => "more on a " + price + " sale",
  approvalFact: "approval rate",
  countriesFact: "countries",
  faq: (name) => [
    ["Does the comparison account for approval rates?",
      "The first table compares public card fees only. " + name + " does not publish a general approval rate. The calculator starts with an estimate you can replace with the rate from your dashboard."],
    ["How do I move from " + name + " to Mundpay?",
      "Create an account and talk to our team. We’ll review your operation, products and integrations, and help you through the migration."],
    ["Can I keep selling in Brazil?",
      "Yes. With the same account you can accept Pix and cards in Brazil and sell to more than 190 countries in 130 currencies."],
  ],
  benefits: {
    eyebrow: "When you sell internationally",
    heading: ["Start in Brazil.", "Sell around the world."],
    items: [
      { icon: "globe", title: "190+ countries, 130 currencies", description: "Checkout opens in the buyer’s language and currency, with familiar payment methods." },
      { icon: "multitry", title: "Smart Multitry", description: "An isolated card decline is retried through another acquirer." },
      { icon: "clock", title: "Payouts within 3 days", description: "For international sales at 9.90% + US$0.50. Pix in Brazil pays out the same day." },
    ],
  },
  steps: {
    heading: ["Our team helps you", "make the move."],
    items: [
      { title: "Create your account", description: "It’s free, with no monthly or signup fee." },
      { title: "Talk to the team", description: "We’ll review your products, checkouts and integrations." },
      { title: "Make the switch", description: "We’ll test the checkout and help you through your first sale." },
    ],
  },
} satisfies ComparisonPageCopy;
