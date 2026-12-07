import "server-only";
import type { SiteLocale } from "@/lib/site/locales";
import { worldCountries, worldCurrencies } from "./world-currencies";
import type { CatalogDemoCopy } from "@/lib/site/locales/pt-BR/catalog-demos";

const dictionaries = {
  en: () => import("@/lib/site/locales/en/catalog-demos"),
  es: () => import("@/lib/site/locales/es/catalog-demos"),
};

const sections: Record<string, readonly (keyof CatalogDemoCopy)[]> = {
  affiliates: ["affiliateDemo"],
  api: ["developerDemo"],
  awards: ["awardsGallery"],
  bump: ["orderBumpDemo"],
  companies: ["companyOffices"],
  dashboard: ["dashboardDemo", "dashboardChart"],
  funnels: ["salesFunnelDemo"],
  marketplace: ["marketplaceDemo", "marketplacePreview"],
  members: ["membershipDemo"],
  "methods-explorer": ["worldPaymentsDemo"],
  multitry: ["smartMultitryDemo"],
  "payment-links": ["paymentLinkDemo"],
  performance: ["performanceCalculator"],
  reports: ["reportsDemo", "reportCard"],
  risk: ["riskDemo"],
  subscriptions: ["subscriptionsDemo"],
  wallets: ["digitalWalletDemo"],
};

export async function getCatalogDemoTranslations(locale: SiteLocale, demos: string[]): Promise<Partial<CatalogDemoCopy>> {
  const keys = demos.flatMap((demo) => sections[demo] ?? []);
  if (locale === "pt-BR" || !keys.length) return {};

  const { catalogDemoCopy } = await dictionaries[locale]();
  return Object.fromEntries(keys.map((key) => [key, catalogDemoCopy[key]]));
}

export function getWorldPaymentNames(locale: SiteLocale) {
  if (locale === "pt-BR") return undefined;

  const regionNames = new Intl.DisplayNames(locale, { type: "region", fallback: "none" });
  const currencyNames = new Intl.DisplayNames(locale, { type: "currency", fallback: "none" });
  return {
    countries: Object.fromEntries(worldCountries.map(([code, name]) => [code, regionNames.of(code.toUpperCase()) ?? name])),
    currencies: Object.fromEntries(worldCurrencies.map(({ code, name }) => [code, currencyNames.of(code) ?? name])),
  };
}
