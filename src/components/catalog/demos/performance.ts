import { comparisonPlatforms, mundpayCardFee } from "@/lib/catalog/comparisons";

type Platform = { name: string; logo?: string; rate: number; fixed: number; approval: number; approvalSource: string; source: string };

export const platforms = {
  ...comparisonPlatforms,
  cakto: { name: "Cakto", logo: "cakto-icon.svg", rate: 4.99, fixed: 2.49, approval: 85, approvalSource: "A Cakto não publica a aprovação média. Usamos 85% como estimativa: ajuste com o seu número.", source: "Taxa pública da Cakto no cartão · cakto.com.br/taxas" },
  perfectpay: { name: "PerfectPay", logo: "perfectpay.png", rate: 7.9, fixed: 1, approval: 92, approvalSource: "PerfectPay: 92% é a taxa média de cartões aprovados.", source: "Taxa pública da PerfectPay · perfectpay.com.br" },
  cartpanda: { name: "CartPanda", logo: "cartpanda.svg", rate: 7.49, fixed: 0, approval: 92, approvalSource: "CartPanda: média de 92% de pagamentos aprovados.", source: "Cartpanda Pay mais a taxa de checkout do plano Light · cartpanda.com.br/precos" },
  other: { logo: undefined, name: "Sua plataforma", rate: 6.99, fixed: 1, approval: 85, approvalSource: "Informe a aprovação que aparece no seu painel.", source: "Digite a taxa que você paga hoje no cartão." },
} satisfies Record<string, Platform>;

export type PlatformKey = keyof typeof platforms;

export function comparePerformance(revenue: number, ticket: number, approval: number, rate: number, fixed: number) {
  const sales = revenue / Math.max(1, ticket);
  const attempts = sales / (approval / 100);
  const mundpaySales = attempts * .97;
  const mundpayGross = mundpaySales * ticket;
  const currentFee = revenue * rate / 100 + sales * fixed;
  const mundpayFee = mundpayGross * mundpayCardFee.rate / 100 + mundpaySales * mundpayCardFee.fixed;
  const currentNet = revenue - currentFee;
  const mundpayNet = mundpayGross - mundpayFee;

  return { currentFee, mundpayFee, currentNet, mundpayNet, mundpayGross, delta: mundpayNet - currentNet, recovered: Math.max(0, mundpaySales - sales) };
}
