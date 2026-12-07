import type { SiteLocale } from "@/lib/site/locales";

type CardFee = { rate: number; fixed: number };

export const mundpayCardFee = { rate: 7.99, fixed: 1.5 };
export const comparisonExamplePrice = 997;
export const comparisonPriceRange = { min: 47, max: 4997, step: 10 };
export const comparisonPricePresets = [97, 297, comparisonExamplePrice, 2497];

export const comparisonPlatforms = {
  hotmart: {
    name: "Hotmart", logo: "hotmart.svg", wordmark: true, rate: 9.9, fixed: 2.49, approval: 85,
    approvalSource: "A Hotmart não publica a aprovação média. Usamos 85% como estimativa: ajuste com o seu número.",
    source: "Taxa pública da Hotmart · parte fixa de R$ 2,49 a partir de 21/09/2026 · hotmart.com/pt-br/taxa-hotmart",
    citation: "hotmart.com/pt-br/taxa-hotmart",
    note: "Parte fixa de R$ 2,49 a partir de 21/09/2026.",
  },
  kiwify: {
    name: "Kiwify", logo: "kiwify.svg", wordmark: false, rate: 8.99, fixed: 2.49, approval: 90,
    approvalSource: "Kiwify: “alguns de nossos clientes chegam a ter taxa de aprovação de mais de 90%” (kiwify.com.br).",
    source: "Taxa pública da Kiwify · kiwify.com.br",
    citation: "kiwify.com.br",
    note: "",
  },
  hubla: {
    name: "Hubla", logo: "hubla.svg", wordmark: false, rate: 8.9, fixed: 2.49, approval: 85,
    approvalSource: "A Hubla diz ter “a maior taxa de aprovação do mercado”, sem número. Usamos 85% como estimativa.",
    source: "Taxa pública da Hubla · 8,9% até R$ 20 mil/mês, 7,9% até R$ 50 mil · lp.hub.la",
    citation: "lp.hub.la",
    note: "8,9% até R$ 20 mil por mês; 7,9% até R$ 50 mil.",
  },
};

export type ComparisonSlug = keyof typeof comparisonPlatforms;
export const comparisonSlugs = Object.keys(comparisonPlatforms) as ComparisonSlug[];

const comparisonSlugSet = new Set<string>(comparisonSlugs);
const locales: SiteLocale[] = ["pt-BR", "en", "es"];
const moneyFormatters = new Map(locales.map((locale) => [
  locale, new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
]));
const rateFormatters = new Map(locales.map((locale) => [
  locale, new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }),
]));

export function isComparisonSlug(slug: string): slug is ComparisonSlug {
  return comparisonSlugSet.has(slug);
}

export function formatReais(amount: number, whole = false, locale: SiteLocale = "pt-BR") {
  const number = moneyFormatters.get(locale)!.format(amount);
  return "R$ " + (whole && Number.isInteger(amount) ? number.slice(0, -3) : number);
}

export function formatCardFee({ rate, fixed }: CardFee, locale: SiteLocale = "pt-BR") {
  const rateText = rateFormatters.get(locale)!.format(rate) + (locale === "es" ? " %" : "%");
  return rateText + " + " + formatReais(fixed, false, locale);
}

export function compareCardSale(price: number, competitor: CardFee) {
  const mundpayFee = price * mundpayCardFee.rate / 100 + mundpayCardFee.fixed;
  const platformFee = price * competitor.rate / 100 + competitor.fixed;

  return { mundpayNet: price - mundpayFee, platformNet: price - platformFee, delta: platformFee - mundpayFee };
}
