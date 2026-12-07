import type { MarketPageCopy } from "@/lib/catalog/market-page-copy";

export const marketPageCopy = {
  title: ({ destination, methods }) => "Vende " + destination + ": " + methods + " y tarjeta | Mundpay",
  description: ({ destination, methods, currencyLabel, checkoutLanguage }) =>
    "Vende " + destination + " con " + methods + ", tarjeta, Apple Pay y Google Pay. El checkout cobra en " + currencyLabel + " y se muestra en " + checkoutLanguage + ". Recibe el pago a través de Mundpay.",
  eyebrow: (region) => "Ventas globales · " + region,
  heading: (place) => ["Vende en", place + "."],
  intro: ({ currencyLabel }) => "El comprador ve el precio en " + currencyLabel + " y paga con un método que ya usa. Tú recibes el pago en tu cuenta de Mundpay.",
  callToAction: (destination) => "Vender " + destination,
  checkoutFact: "en el checkout",
  faq: ({ location, methods, currencyLabel }) => [
    ["¿Qué métodos de pago acepta Mundpay " + location + "?",
      methods + ", además de tarjetas internacionales (Visa, Mastercard y American Express), Apple Pay y Google Pay. El checkout detecta el país del comprador y muestra los métodos automáticamente."],
    ["¿En qué moneda pagan los compradores " + location + "?",
      "En " + currencyLabel + ". El precio aparece en la moneda del comprador y tú cobras según la moneda y las condiciones de tu cuenta. La conversión y el plazo se muestran en el panel."],
    ["¿Necesito una empresa " + location + " para vender allí?",
      "No. El comprador paga con un método local y tú recibes el dinero en tu cuenta de Mundpay."],
  ],
  steps: ({ place, location, currencyName, currencyCode, checkoutLanguage, methods }, isBrazil) => ({
    heading: ["Un precio.", "Listo para vender en " + place + "."],
    items: [
      { title: "Define el precio", description: "El precio base se convierte a " + currencyName + " para quienes compran " + location + "." },
      { title: "El checkout se adapta al comprador", description: "Muestra el checkout en " + checkoutLanguage + " y los precios en " + currencyCode + ", y ofrece " + methods + " de forma automática." },
      { title: "Recibe el pago", description: isBrazil ? "El mismo día con Pix y en hasta 2 días con tarjeta." : "En hasta 3 días a través de tu cuenta de Mundpay." },
    ],
  }),
  checkout: {
    eyebrow: (location) => "— El checkout " + location + " —",
    heading: ["Lo que ve el comprador.", "En su idioma y su moneda."],
    description: (location) =>
      "Elige un método para ver cómo funciona. El mismo enlace de checkout se adapta automáticamente cuando un comprador " + location + " lo abre.",
    howToPay: "Cómo pagan los compradores",
    worldwide: "todos los países",
    types: {
      cartao: "Tarjeta",
      carteira: "Billetera digital",
      instantaneo: "Pago instantáneo",
      banco: "Pago bancario",
      dinheiro: "Efectivo y código de pago",
      parcelado: "Compra ahora y paga después",
      debito: "Débito directo",
      movel: "Dinero móvil",
    },
    receipt: {
      title: "Cuánto recibes por una venta",
      card: "Tarjeta",
      pixRate: "5,99 % + R$ 1,50",
      cardRate: "7,99 % + R$ 1,50",
      internationalRate: "9,90 % + US$ 0,50",
      sameDay: "el mismo día",
      twoDays: "en hasta 2 días",
      threeDays: "en hasta 3 días",
      buyerPays: "El comprador paga",
      globalFee: "Tarifa internacional",
      perSale: "solo cuando vendes",
      youReceive: "Tú recibes",
      exchangeNote: "Tipo de cambio ilustrativo.",
      allFees: "Ver todas las tarifas",
    },
  },
} satisfies MarketPageCopy;
