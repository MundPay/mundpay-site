import type { ComparisonPageCopy } from "../pt-BR/comparison";

export const comparisonPageCopy = {
  eyebrow: "Comparativa",
  breadcrumb: "Comparativas",
  heading: (name) => ["Mundpay × " + name + ".", "Recibe más por venta."],
  introduction: "Compara las tarifas públicas con tarjeta de ambas plataformas para la misma venta. Luego ingresa tu tasa de aprobación actual en la calculadora y mira cuánto más podrías recibir cada mes.",
  cta: "Crear cuenta gratis",
  title: (name) => "Mundpay vs. " + name + ": compara tarifas y cobros | Mundpay",
  pageName: (name) => "Mundpay vs. " + name + ": comparativa de tarifas",
  description: (name, difference, price) =>
    "¿Mundpay o " + name + "? Compara la tarifa pública con tarjeta para la misma venta y haz el cálculo con tu tasa de aprobación. En 100 ventas de " +
    price + ", recibes " + difference + " más con Mundpay.",
  differenceFact: (price) => "más en una venta de " + price,
  approvalFact: "de aprobación",
  countriesFact: "países",
  faq: (name) => [
    ["¿La comparativa tiene en cuenta la tasa de aprobación?",
      "La primera tabla solo compara las tarifas públicas con tarjeta. " + name + " no publica una tasa de aprobación general. La calculadora parte de una estimación que puedes sustituir por el dato de tu panel."],
    ["¿Cómo migro de " + name + " a Mundpay?",
      "Crea una cuenta y habla con el equipo. Revisamos tu operación, tus productos y tus integraciones y te acompañamos en la migración."],
    ["¿Puedo seguir vendiendo en Brasil?",
      "Sí. Con la misma cuenta puedes cobrar con Pix y tarjeta en Brasil y vender a más de 190 países en 130 monedas."],
  ],
  benefits: {
    eyebrow: "Cuando vendes al exterior",
    heading: ["Empieza en Brasil.", "Vende a todo el mundo."],
    items: [
      { icon: "globe", title: "Más de 190 países y 130 monedas", description: "El checkout se abre en el idioma y la moneda del comprador, con los métodos de pago que ya usa." },
      { icon: "multitry", title: "Smart Multitry", description: "Un rechazo puntual con tarjeta se reintenta a través de otro adquirente." },
      { icon: "clock", title: "Retiros en hasta 3 días", description: "Para ventas internacionales, con una tarifa de 9,90 % + US$ 0,50. Con Pix en Brasil, el mismo día." },
    ],
  },
  steps: {
    heading: ["Te acompañamos", "durante la migración."],
    items: [
      { title: "Crea tu cuenta", description: "Gratis, sin mensualidad ni cargo de alta." },
      { title: "Habla con el equipo", description: "Revisamos tus productos, checkouts e integraciones." },
      { title: "Haz el cambio", description: "Prueba tu checkout con nosotros y recibe acompañamiento en la primera venta." },
    ],
  },
} satisfies ComparisonPageCopy;
