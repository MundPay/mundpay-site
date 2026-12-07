import type { PaymentMethodPageCopy } from "../pt-BR/paymentMethodPage";

export const paymentMethodPageCopy = {
  allMarkets: "Todos los países donde está disponible el checkout.",
  marketsLink: "Explorar los mercados",
  allMethods: "Ver todos los métodos de pago",
  availableIn: "Disponible en",
  country: "País",
  countries: "Países",
  countryFact: "país",
  countriesFact: "países",
  typeFact: "tipo",
  currencyFact: "moneda",
  currenciesFact: "monedas",
  methodsBreadcrumb: "Métodos de pago",
  benefitsHeading: "Más compradores pueden pagar.",
  demoEyebrow: "En la práctica",
  demoHeading: (name) => ["Dónde aparece " + name + ".", "Y cómo paga el comprador."],
  demoDescription: (name, location) =>
    "Así ve el checkout un comprador " + location + " con " + name + " seleccionado. Finaliza la compra simulada para ver el resultado.",
  eyebrowBenefits: (name) => "Por qué ofrecer " + name,
  relatedHeading: ["Otros métodos de pago", "del mismo tipo."],
  globalCoverage: "en todos los países donde está disponible el checkout",
  globalTitleCoverage: "en todo el mundo",
  globalAudience: "a compradores de más de 190 países",
  audience: (coverage) => "a compradores " + coverage,
  heading: (name) => ["Acepta " + name, "en tu checkout."],
  introduction: (description, name, coverage) =>
    description + " Mundpay muestra " + name + " a quienes compran " + coverage + ".",
  cta: (name) => "Aceptar " + name,
  title: (name, coverage) => "Acepta " + name + " en el checkout " + coverage + " | Mundpay",
  description: (description, name, audience) =>
    (description + " Acepta " + name + " en el checkout de Mundpay y vende " + audience + ".").slice(0, 300),
  faq: (name, countries, global) => [
    ["¿Necesito un contrato o una integración para aceptar " + name + "?",
      "No. Los métodos locales ya están integrados en el checkout de Mundpay y aparecen para los compradores de los mercados correspondientes."],
    ["¿En qué países aparece " + name + " en el checkout?", global
      ? "Está disponible en todos los países del checkout, más de 190."
      : "Está disponible en " + countries + ". El checkout detecta el país del comprador y muestra " + name + " automáticamente."],
    ["¿En qué moneda cobro una venta pagada con " + name + "?",
      "El comprador paga en su moneda y tú cobras según la moneda y las condiciones de tu cuenta. Antes de retirar, puedes consultar la conversión, la tarifa y el plazo en el panel."],
  ],
} satisfies PaymentMethodPageCopy;
