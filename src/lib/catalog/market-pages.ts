import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { getCatalogHomeDetails } from "./home-translations";
import { getMarketTranslations, localizedMarketPlace } from "./market-localization";
import type { MarketPageTerms } from "./market-page-copy";
import { localizedMarketPrice, marketCheckoutCopy } from "./market-checkout";
import { globalPaymentMethods, marketsBySlug, paymentMethodsByName, regions } from "./markets";
import { getCatalogPageUi, localizedPaymentMethodName } from "./page-ui";
import { marketPath, marketPrefix } from "./paths";

const pageDictionaries = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/market-page"),
  en: () => import("@/lib/site/locales/en/market-page"),
  es: () => import("@/lib/site/locales/es/market-page"),
};

export const getMarketPage = cache(async (path: string, locale: SiteLocale) => {
  const market = marketsBySlug.get(path.slice(marketPrefix.length));
  if (!market || path !== marketPath(market.slug)) return undefined;

  const [{ marketPageCopy: copy }, translations, details] = await Promise.all([
    pageDictionaries[locale](), getMarketTranslations(locale), getCatalogHomeDetails(locale),
  ]);
  const { countryIndex } = getCatalogPageUi(locale);
  const { name: countryName, place, location } = localizedMarketPlace(market, locale, details, translations?.articles);
  const destination = (locale === "en" ? "to " : locale === "es" ? "en " : "para ") + place;
  const originalLanguage = marketCheckoutCopy(market.language).lang;
  const checkoutLanguage = market.language === "zh" || market.language === "ko"
    ? translations?.languageNames[market.language] ?? originalLanguage
    : details?.languageNames[market.language] ?? originalLanguage;
  const currencyName = new Intl.DisplayNames(locale, { type: "currency" }).of(market.currency) ?? market.currency;
  const currencyLabel = (locale === "pt-BR" ? currencyName.toLowerCase() : currencyName) + " (" + market.currency + ")";
  const localMethods = market.methods.map((name) => paymentMethodsByName.get(name)!);
  const methods = new Intl.ListFormat(locale, { type: "conjunction" }).format(
    localMethods.map((method) => localizedPaymentMethodName(method, locale)),
  );
  const region = details?.regions[market.region] ?? regions[market.region];
  const terms: MarketPageTerms = {
    place, location, destination, currencyLabel, currencyName, currencyCode: market.currency, checkoutLanguage, methods,
  };
  const isBrazil = market.codes[0] === "BR";
  const introduction = translations?.descriptions[market.slug] ?? market.description;
  const breadcrumbs = [["Global", "/cobertura"], [countryIndex.eyebrow, "/cobertura#paises"]] as const;

  return {
    market,
    locale,
    title: copy.title(terms),
    description: copy.description(terms),
    hero: {
      group: "global" as const,
      name: countryName,
      flag: market.flag,
      breadcrumbs,
      eyebrow: copy.eyebrow(region),
      heading: copy.heading(place),
      introduction: introduction + " " + copy.intro(terms),
      cta: copy.callToAction(destination),
      facts: [
        [market.currency, currencyName],
        [String(localMethods.length), localMethods.length === 1 ? countryIndex.method : countryIndex.methods],
        [checkoutLanguage, copy.checkoutFact],
      ] satisfies [string, string][],
    },
    location,
    methods: [...localMethods, ...globalPaymentMethods],
    price: localizedMarketPrice(market),
    isBrazil,
    checkout: copy.checkout,
    steps: copy.steps(terms, isBrazil),
    faq: copy.faq(terms),
  };
});

export type MarketPageContent = NonNullable<Awaited<ReturnType<typeof getMarketPage>>>;
