import { exampleExchangeRates, markets } from "@/lib/catalog/markets";

const presetsByCurrency: Record<string, number[]> = {
  USD: [47, 297, 997, 2497], EUR: [47, 297, 997, 2497], GBP: [47, 297, 997, 2497],
  CAD: [67, 397, 1297, 3297], AUD: [67, 447, 1497, 3797], MXN: [990, 5990, 18990, 47990],
  COP: [199000, 1190000, 3990000, 9990000], CLP: [44990, 279990, 899990, 2290000],
  JPY: [6980, 43800, 146800, 366800], AED: [179, 1090, 3690, 9190], INR: [3999, 24999, 82999, 209999],
  ZAR: [899, 5499, 17999, 44999], BRL: [97, 497, 1997, 4997],
};

export const feeMarkets = [...markets].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
export const defaultFeeMarket = feeMarkets.find((market) => market.slug === "portugal")!;

export function feePresets(currency: string) {
  return presetsByCurrency[currency] ?? presetsByCurrency.USD.map((value) => Math.round(value * (exampleExchangeRates[currency] ?? 1)));
}

export function formatMoney(value: number, currency: string, digits = currency === "JPY" ? 0 : 2, locale = "pt-BR") {
  return new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

export function calculateFee(value: number, currency: string, brazil: boolean, pix: boolean) {
  const exchange = exampleExchangeRates[currency] ?? 1;
  const rate = brazil ? (pix ? .0599 : .0799) : .099;
  const fixed = brazil ? 1.5 : .5 * exchange;
  const days = brazil ? (pix ? 0 : 2) : 3;

  return {
    fee: value * rate + fixed,
    net: Math.max(0, value - (value * rate + fixed)),
    exchange,
    days,
    label: brazil ? (pix ? "5,99% + R$ 1,50 no Pix" : "7,99% + R$ 1,50 no cartão") : "9,90% + " + formatMoney(fixed, currency) + " (US$ 0,50)",
  };
}
