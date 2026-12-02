export type EstimateInputs = {
  revenuePosition: number;
  approval: number;
  days: number;
};

export const initialEstimateInputs: EstimateInputs = {
  revenuePosition: 46,
  approval: 82,
  days: 15,
};

const numberFormat = new Intl.NumberFormat("pt-BR");
const compactFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

export function formatReais(value: number) {
  return "R$ " + numberFormat.format(Math.round(value));
}

export function formatShortReais(value: number) {
  return value >= 1_000_000
    ? "R$ " + compactFormat.format(value / 1_000_000) + " mi"
    : "R$ " + Math.round(value / 1_000) + " mil";
}

export function calculateEstimate({ revenuePosition, approval, days }: EstimateInputs) {
  const rawRevenue = 10_000 * Math.pow(300, revenuePosition / 100);
  const roundingUnit = rawRevenue < 100_000 ? 1_000 : 10_000;
  const revenue = Math.round(rawRevenue / roundingUnit) * roundingUnit;
  const daysSaved = Math.max(0, days - 3);
  const lostSales = Math.max(0, (revenue / (approval / 100)) * 0.97 - revenue);

  return {
    revenue,
    lostSales,
    daysSaved,
    earlyCash: (revenue * daysSaved) / 30,
  };
}
