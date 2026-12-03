export const dashboardCountries = [
  ["BR", "Brasil", -15, -47.9, .42, 97.8, "Pix"],
  ["US", "Estados Unidos", 38, -97, .16, 96.9, "Cartão"],
  ["PT", "Portugal", 39.5, -8, .09, 97.4, "MB WAY"],
  ["MX", "México", 23, -102, .08, 96.2, "OXXO"],
  ["ES", "Espanha", 40.4, -3.7, .05, 97.1, "Bizum"],
  ["GB", "Reino Unido", 54, -2, .04, 96.8, "Cartão"],
  ["CO", "Colômbia", 4.6, -74, .03, 95.9, "PSE"],
  ["DE", "Alemanha", 51, 10, .03, 97.3, "SEPA"],
  ["AE", "Emirados Árabes", 24, 54, .02, 97.6, "Tabby"],
  ["JP", "Japão", 36, 138, .02, 96.4, "Konbini"],
  ["CA", "Canadá", 56, -106, .02, 96.9, "Cartão"],
  ["AU", "Austrália", -25, 133, .02, 96.5, "Afterpay"],
  ["AR", "Argentina", -34.6, -58.4, .02, 95.4, "Rapipago"],
] as const;

type Country = (typeof dashboardCountries)[number];
export type DashboardCountryCode = Country[0];
const countryByCode = new Map<DashboardCountryCode, Country>(dashboardCountries.map((country) => [country[0], country]));
const days = 180;
const week = [.86, 1.04, 1.02, 1, 1.05, 1.12, .91];
const end = Date.UTC(2026, 8, 16);
const dayLength = 86400000;
const foreignShare = dashboardCountries.slice(1).reduce((sum, [, , , , share]) => sum + share, 0);

function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
    value = value + Math.imul(value ^ value >>> 7, 61 | value) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

const random = seededRandom(20260916);
const daily = Array.from({ length: days }, (_, index) => {
  const date = new Date(end - (days - 1 - index) * dayLength);
  const weekday = week[date.getUTCDay()];
  const growth = index / days;
  return {
    date,
    brazil: 17600 * (.93 + growth * .12) * weekday * (.9 + random() * .2),
    international: 24300 * (.62 + growth * .62) * weekday * (.86 + random() * .28),
  };
});

const total = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

function countryRevenue(rows: typeof daily, code: DashboardCountryCode) {
  const country = countryByCode.get(code)!;
  return total(rows.map(({ brazil, international }) => code === "BR" ? brazil : international * country[4] / foreignShare));
}

function paymentMix(country: Country): [string, number][] {
  const [code, , , , , , main] = country;
  if (code === "BR") return [["Pix", .55], ["Cartão", .38], ["Boleto", .04], ["PicPay", .03]];
  if (main === "Cartão") return [["Cartão", .78], ["Apple Pay", .13], ["Google Pay", .09]];
  return [[main, .44], ["Cartão", .42], ["Apple Pay", .09], ["Google Pay", .05]];
}

export function dashboardSnapshot(period: number, scope: DashboardCountryCode | null) {
  const active = daily.slice(-period);
  const prior = daily.slice(-2 * period, -period);
  const country = scope ? countryByCode.get(scope) : undefined;
  const rows = dashboardCountries.map((definition) => {
    const [code, name, latitude, longitude, , approval, method] = definition;
    const revenue = countryRevenue(active, code);
    return { code, name, latitude, longitude, approval, method, revenue, sales: revenue / (code === "BR" ? 420 : 820), definition };
  });
  const scoped = scope ? rows.filter(({ code }) => code === scope) : rows;
  const revenue = total(scoped.map((row) => row.revenue));
  const sales = total(scoped.map((row) => row.sales));
  const priorRevenues = scoped.map(({ code }) => countryRevenue(prior, code));
  const approvals = country?.[5] ?? dashboardCountries.reduce<number>((sum, entry) => sum + entry[4] * entry[5], 0);
  const international = scope ? (scope === "BR" ? 0 : 100) : total(active.map((row) => row.international)) / revenue * 100;
  const methods = new Map<string, number>();
  scoped.forEach(({ definition, revenue: amount }) =>
    paymentMix(definition).forEach(([method, share]) => methods.set(method, (methods.get(method) ?? 0) + amount * share)));
  const byMethod = [...methods.entries()].sort((a, b) => b[1] - a[1]);
  const topMethods: [string, number][] = byMethod.length <= 7 ? byMethod :
    [...byMethod.slice(0, 6), ["Outros", total(byMethod.slice(6).map((entry) => entry[1]))]];
  const series = country ? [{ name: country[1], color: "var(--lima)", values: active.map((row) => country[0] === "BR" ? row.brazil : row.international * country[4] / foreignShare) }] :
    [{ name: "Internacional", color: "var(--s1)", values: active.map((row) => row.international) }, { name: "Brasil", color: "var(--s2)", values: active.map((row) => row.brazil) }];
  return {
    rows, revenue, sales, approvals, international, topMethods, series, active, country,
    revenueDelta: (revenue / total(priorRevenues) - 1) * 100,
    salesDelta: (sales / total(priorRevenues.map((amount, index) => amount / (scoped[index].code === "BR" ? 420 : 820))) - 1) * 100,
  };
}
