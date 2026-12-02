const localMethods = ["Pix", "OXXO", "SEPA", "MB WAY", "iDEAL", "SPEI", "Boleto", "BLIK", "Nequi", "Multibanco", "NuPay", "Apple Pay"];
const cardMethods = ["Visa", "Mastercard", "Amex", "Google Pay", "Alipay", "UPI", "CoDi", "Mercado Pago"];

export function DiagnosticPaymentDemo() {
  return [localMethods, cardMethods].map((methods, index) => (
    <div className={`payment-marquee w-full overflow-hidden ${index ? "marquee-reverse" : ""}`} key={methods[0]}>
      <div className="payment-track flex w-max gap-2">
        {[...methods, ...methods].map((method, item) => (
          <span key={item + "-" + method}>{method}</span>
        ))}
      </div>
    </div>
  ));
}
