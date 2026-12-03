import type { Market } from "./types";
import { checkoutLabels, checkoutMarkets } from "./checkout-examples";
import { exampleExchangeRates } from "./markets";

export const marketCheckoutPrice = 497;

const checkoutBuyer = {
  "pt-BR": { person: checkoutMarkets.BR.who, code: "Código gerado" },
  "pt-PT": { person: checkoutMarkets.PT.who, code: "Referência gerada" },
  en: { person: checkoutMarkets.US.who, code: "Payment code created" },
  es: { person: checkoutMarkets.MX.who, code: "Código de pago generado" },
  fr: { person: checkoutMarkets.FR.who, code: "Référence de paiement créée" },
  de: { person: checkoutMarkets.DE.who, code: "Zahlungscode erstellt" },
  it: { person: checkoutMarkets.IT.who, code: "Codice di pagamento creato" },
  ja: { person: checkoutMarkets.JP.who, code: "支払い番号を発行しました" },
  ar: { person: checkoutMarkets.AE.who, code: "تم إنشاء رمز الدفع" },
} as const;

const additionalCopy = {
  zh: {
    name: "姓名", mail: "电子邮箱", pay: "支付方式", buy: "完成购买", ok: "支付成功", safe: "安全支付",
    card: "银行卡", lang: "Chinês", meta: "12周 · 立即访问", code: "付款码已生成", person: ["王 芳", "wang.fang@qq.com"],
  },
  ko: {
    name: "이름", mail: "이메일", pay: "결제 수단", buy: "구매 완료", ok: "결제 완료", safe: "안전한 결제",
    card: "카드", lang: "Coreano", meta: "12주 · 즉시 이용", code: "결제 코드 발급", person: ["김 민준", "minjun.kim@naver.com"],
  },
} as const;

export function marketCheckoutCopy(language: Market["language"]) {
  if (language === "zh" || language === "ko") return additionalCopy[language];

  const localized = checkoutLabels[language];
  return {
    ...localized,
    ...checkoutBuyer[language],
    ok: language === "ar" ? "تمت الموافقة على الدفع" : localized.ok,
  };
}

const zeroDecimalCurrencies = new Set(["JPY", "KRW", "CLP", "COP", "IDR", "VND", "UGX", "RWF", "XAF", "XOF", "ARS", "NGN"]);

export function formatMarketMoney(amount: number, currency: string, locale = "pt-BR") {
  const digits = zeroDecimalCurrencies.has(currency) ? 0 : 2;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(amount);
}

export function localizedMarketPrice(market: Market) {
  const value = marketCheckoutPrice * exampleExchangeRates[market.currency];
  const step = 10 ** (Math.floor(Math.log10(value)) - 2);
  const rounded = value >= 10000 ? Math.round(value / step) * step
    : value >= 1000 ? Math.round(value / 10) * 10 - 3
    : Math.round(value);
  const locale = market.language.includes("-") ? market.language : market.language + "-" + (market.codes[0] === "EU" ? "IE" : market.codes[0]);
  return formatMarketMoney(rounded, market.currency, locale);
}
