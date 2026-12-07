import type { PaymentType } from "@/lib/catalog/types";
import type { PaymentTypeCopy } from "../pt-BR/paymentMethodTypes";

export const paymentTypeCopy: Record<PaymentType, PaymentTypeCopy> = {
  instantaneo: {
    name: "Pago instantáneo",
    plural: "Pagos instantáneos",
    steps: (method) => [
      ["El comprador elige " + method, "En el checkout, en su moneda."],
      ["Paga desde la aplicación del banco", "Usa un código QR, un código de pago o una clave para pagar en segundos."],
      ["La confirmación llega al instante", "El acceso se habilita cuando se confirma el pago."],
    ],
    benefits: [
      ["Confirmación en segundos", "El pago se confirma sin esperar la compensación."],
      ["Sin tarjeta de crédito", "El comprador puede pagar desde su cuenta bancaria sin depender del límite de crédito."],
      ["Menos rechazos", "El pago no depende de la aprobación del emisor de la tarjeta."],
    ],
  },
  dinheiro: {
    name: "Efectivo y código de pago",
    shortName: "Efectivo",
    plural: "Efectivo y códigos de pago",
    steps: (method) => [
      ["El comprador elige " + method, "El checkout genera un código de pago al instante."],
      ["Paga donde prefiera", "En una tienda, sucursal, cajero o aplicación bancaria antes del vencimiento."],
      ["Se confirma el pago", "Cuando se acredita el pago, el acceso se habilita automáticamente."],
    ],
    benefits: [
      ["Llega a quienes pagan sin tarjeta", "Muchos compradores usan efectivo. Este método les permite completar la compra."],
      ["Un plazo de pago claro", "El comprador recibe un código con fecha de vencimiento. La venta cuenta cuando se confirma el pago."],
      ["Sin contracargos de tarjeta", "El comprador realiza el pago personalmente con su código."],
    ],
  },
  banco: {
    name: "Pago bancario",
    plural: "Pagos bancarios",
    steps: (method) => [
      ["El comprador elige " + method, "Selecciona su banco cuando es necesario."],
      ["Confirma con su banco", "En la aplicación o la banca en línea, con sus credenciales habituales."],
      ["Vuelve con la compra aprobada", "El pago se confirma y se habilita el acceso."],
    ],
    benefits: [
      ["Un entorno bancario conocido", "El comprador paga en el entorno que ya conoce."],
      ["Sin tarjeta", "El pago sale directo de la cuenta, sin límite de crédito ni datos de tarjeta."],
      ["Menos fraude", "La autenticación se realiza en el banco del comprador."],
    ],
  },
  carteira: {
    name: "Billetera digital",
    plural: "Billeteras digitales",
    steps: (method) => [
      ["El comprador elige " + method, "No tiene que ingresar los datos de su tarjeta."],
      ["Confirma desde el celular", "Con biometría, contraseña o PIN, en la aplicación que ya usa."],
      ["Aprobación en segundos", "La compra se confirma y se habilita el acceso."],
    ],
    benefits: [
      ["Un toque en lugar de un formulario", "Menos campos para completar y menos abandonos en el checkout."],
      ["Datos protegidos", "La tarjeta sigue guardada en la billetera y el comprador se autentica en su dispositivo."],
      ["Una forma familiar de pagar", "El comprador usa el mismo método que en su día a día."],
    ],
  },
  debito: {
    name: "Débito directo",
    plural: "Débitos directos",
    steps: () => [
      ["El comprador autoriza el débito", "Indica su cuenta y autoriza el cobro una sola vez."],
      ["El importe se debita en la fecha prevista", "Sin tarjeta ni pagos manuales."],
      ["Los siguientes cobros se repiten", "La autorización cubre los cobros futuros, una opción útil para las suscripciones."],
    ],
    benefits: [
      ["Pensado para suscripciones", "Una tarjeta vencida no interrumpe los cobros recurrentes."],
      ["Sin límite de tarjeta", "Los cobros salen directamente de la cuenta bancaria."],
      ["Pagos previsibles", "El comprador sabe cuándo y cuánto se le va a debitar."],
    ],
  },
  parcelado: {
    name: "Compra ahora y paga después",
    plural: "Compra ahora, paga después",
    steps: (method) => [
      ["El comprador elige " + method, "Y ve el plan de cuotas antes de confirmar."],
      ["La aprobación es inmediata", "Directamente con " + method + ", sin tarjeta de crédito."],
      ["El acceso empieza y se siguen pagando las cuotas", method + " gestiona las cuotas."],
    ],
    benefits: [
      ["Compras de mayor importe más accesibles", "Las cuotas reducen la objeción de precio sin ofrecer un descuento."],
      ["Sin tarjeta de crédito", "Llega a compradores sin crédito disponible o que prefieren pagar sin tarjeta."],
      ["Menos abandono", "Quienes dudan ante el precio total pueden completar la compra en cuotas."],
    ],
  },
  movel: {
    name: "Dinero móvil",
    plural: "Dinero móvil",
    steps: (method) => [
      ["El comprador elige " + method, "E indica su número de celular."],
      ["Confirma desde el celular", "Con su PIN, desde un mensaje o desde la aplicación del operador."],
      ["Aprobación en segundos", "El pago sale de su saldo y se habilita el acceso."],
    ],
    benefits: [
      ["Una forma de pago habitual", "En gran parte de África, el dinero móvil puede sustituir a una cuenta bancaria."],
      ["Sin tarjeta ni cuenta bancaria", "Basta con tener saldo de dinero móvil."],
      ["Confirmación al instante", "El comprador aprueba el pago con su PIN."],
    ],
  },
  cartao: {
    name: "Tarjeta",
    plural: "Tarjetas",
    steps: () => [
      ["El comprador ingresa los datos de su tarjeta", "Una sola vez, en el checkout en su idioma."],
      ["El banco confirma cuando hace falta", "Con autenticación 3DS si el emisor la solicita."],
      ["Se puede reintentar un rechazo", "Smart Multitry vuelve a procesar el pago con otro adquirente en milisegundos."],
    ],
    benefits: [
      ["Aceptada en todo el mundo", "La tarjeta funciona en todos los países del checkout."],
      ["97 % de aprobación", "Smart Multitry da una segunda oportunidad a los rechazos puntuales."],
      ["Prevención de fraude con IA", "Se frena el fraude y el comprador legítimo puede continuar."],
    ],
  },
};
