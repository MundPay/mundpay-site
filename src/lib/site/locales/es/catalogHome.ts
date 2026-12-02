import type { CatalogEntry } from "@/lib/catalog/types";

export const catalogRegulatoryNotice = "<strong>Información regulatoria.</strong> Mundpay es una plataforma tecnológica que facilita la venta de productos digitales y <strong>no es una entidad financiera ni una entidad de pago autorizada por el Banco Central de Brasil</strong>. El procesamiento, la custodia y la liquidación de los pagos están a cargo de entidades asociadas autorizadas por el Banco Central de Brasil, responsables de la operación de pago. La entidad responsable de cada transacción se identifica en el checkout y en el comprobante de pago. Un ejemplo es PicPay Instituição de Pagamento S.A., CNPJ 22.896.431/0001-10.";

export const catalogHomeSeo = {
  title: "Mundpay · El gateway de pagos de respuesta directa",
  description: "Vende cursos, mentorías y SaaS con tráfico de pago. Un especialista diseña tus rutas de pago y reintentos. El checkout vende en más de 190 países, con 130 monedas y métodos locales.",
};

export const catalogHomeHero = {
  eyebrow: "El gateway de pagos de respuesta directa",
  heading: ["Vende a quienes", "pagan en"],
  accessibleHeading: "Vende a quienes pagan en dólares, euros, pesos y otras 127 monedas.",
  introduction: "Para quienes venden cursos, mentorías y SaaS con tráfico de pago. Un especialista diseña tus rutas de pago y reintentos. El checkout se adapta al idioma, la moneda y los métodos del comprador en más de 190 países.",
  cta: "Crear cuenta gratis",
  aiPrompt: "¿Qué es Mundpay y cómo me ayuda a vender productos digitales en otros países? Usa mundpay.com como referencia.",
};

export const catalogHomeFaq: CatalogEntry["faq"] = [
  ["¿Cuánto cuesta vender con Mundpay?", "En Brasil, Pix cuesta 5,99 % + R$ 1,50 y recibes el dinero el mismo día. La tarjeta cuesta 7,99 % + R$ 1,50, con liquidación en hasta 2 días. Una venta internacional cuesta 9,90 % + US$ 0,50, con liquidación en hasta 3 días. Sin mensualidad ni costo de alta. Las operaciones de gran volumen pueden negociar tarifas a medida."],
  ["¿En cuántos países puedo vender?", "En más de 190 países, con 130 monedas y más de 300 métodos de pago, incluidas tarjetas internacionales, billeteras digitales y métodos locales. La disponibilidad varía según el país."],
  ["¿El checkout se traduce automáticamente?", "Sí. El checkout se ajusta al idioma y la moneda del comprador, en más de 10 idiomas, entre ellos inglés, español, francés, alemán, italiano, japonés, mandarín, hindi y árabe."],
  ["¿Puedo seguir vendiendo en Brasil?", "Sí. Con la misma cuenta puedes vender con Pix y tarjeta en Brasil, y con tarjetas, billeteras y métodos locales en otros países."],
  ["¿Recibo el dinero en la moneda de la compra?", "Depende de tu cuenta. El comprador paga en su moneda y la liquidación sigue las condiciones y la moneda de tu cuenta. Puedes consultar la conversión, las tarifas y los plazos en el panel antes de retirar."],
  ["¿Todos los métodos aparecen en todos los países?", "Los métodos varían según el país y también pueden depender del dispositivo, la moneda y la configuración del checkout. Cada comprador ve los métodos disponibles para él."],
  ["¿Por qué Mundpay funciona para la respuesta directa?", "Un especialista analiza tu producto, el importe medio, los países y el tráfico. Después, diseña el orden de las adquirentes y las reglas de reintento para tu operación. Los lanzamientos, las ofertas evergreen, las ventas de alto valor y las suscripciones tienen rechazos distintos y se tratan de forma diferente."],
  ["¿Qué es Smart Multitry?", "Cuando un banco rechaza un pago, Mundpay lo vuelve a intentar automáticamente con otra adquirente. Así recuperas ventas que podrían perderse por un rechazo temporal."],
  ["Ya vendo en otra plataforma. ¿Cómo puedo migrar?", "Crea tu cuenta y habla con el equipo. Revisamos tu operación, tus productos y tus integraciones y te acompañamos durante la migración."],
];
