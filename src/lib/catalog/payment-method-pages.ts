import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { getCatalogHomeDetails } from "./home-translations";
import { getMarketTranslations, localizedMarketPlace } from "./market-localization";
import { marketsByCode, marketsBySlug, paymentMethods, paymentMethodsBySlug } from "./markets";
import { localizedPaymentMethodName } from "./page-ui";
import { paymentMethodPath, paymentMethodPrefix } from "./paths";
import type { CatalogEntry, PaymentMethod } from "./types";

const pageDictionaries = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/paymentMethodPage"),
  en: () => import("@/lib/site/locales/en/paymentMethodPage"),
  es: () => import("@/lib/site/locales/es/paymentMethodPage"),
};
const typeDictionaries = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/paymentMethodTypes"),
  en: () => import("@/lib/site/locales/en/paymentMethodTypes"),
  es: () => import("@/lib/site/locales/es/paymentMethodTypes"),
};
const descriptionDictionaries = {
  en: () => import("@/lib/site/locales/en/payment-method-descriptions"),
  es: () => import("@/lib/site/locales/es/payment-method-descriptions"),
};
const benefitIcons = ["lightning", "shield", "globe"];

function getPaymentMethodCountries(method: PaymentMethod) {
  return method.countries.map((slug) => marketsBySlug.get(slug)!);
}

export const getPaymentMethodPage = cache(async (path: string, locale: SiteLocale) => {
  const method = paymentMethodsBySlug.get(path.slice(paymentMethodPrefix.length));
  if (!method || path !== paymentMethodPath(method.slug)) return undefined;

  const { slug, type, global } = method;
  const countries = getPaymentMethodCountries(method);
  const exampleMarket = global ? marketsByCode.get(slug === "google-pay" ? "GB" : "US") : countries[0];
  if (!exampleMarket) return undefined;

  const [{ paymentMethodPageCopy: copy }, { paymentTypeCopy }, translations, marketTranslations, details] = await Promise.all([
    pageDictionaries[locale](),
    typeDictionaries[locale](),
    locale === "pt-BR" ? undefined : descriptionDictionaries[locale](),
    getMarketTranslations(locale),
    getCatalogHomeDetails(locale),
  ]);
  const name = localizedPaymentMethodName(method, locale);
  const description = translations?.paymentMethodDescriptions[slug] ?? method.description;
  const definition = paymentTypeCopy[type];
  const exampleLocation = localizedMarketPlace(exampleMarket, locale, details, marketTranslations?.articles).location;
  const countryPlaces = countries.map((country) => localizedMarketPlace(country, locale, details, marketTranslations?.articles));
  const listFormat = new Intl.ListFormat(locale, { type: "conjunction" });
  const countryNames = listFormat.format(countryPlaces.map((country) => locale === "pt-BR" ? country.name : country.place));
  const localCoverage = locale === "pt-BR"
    ? listFormat.format(countryPlaces.map((country) => country.location))
    : (locale === "en" ? "in " : "en ") + countryNames;
  const coverage = global ? copy.globalCoverage : localCoverage;
  const currencies = [...new Set(countries.map((country) => country.currency))];
  const benefits: NonNullable<CatalogEntry["benefits"]> = {
    eyebrow: copy.eyebrowBenefits(name),
    heading: [definition.name + ".", copy.benefitsHeading],
    items: definition.benefits.map(([title, detail], index) => ({
      icon: benefitIcons[index],
      title,
      description: detail,
    })),
  };
  const hero = {
    group: "global" as const,
    name,
    brand: method,
    breadcrumbs: [["Global", "/cobertura"], [copy.methodsBreadcrumb, "/metodos-de-pagamento"]] as const,
    eyebrow: definition.name,
    heading: copy.heading(name),
    introduction: copy.introduction(description, name, coverage),
    cta: copy.cta(name),
    facts: [
      [type === "parcelado" ? "BNPL" : definition.shortName ?? definition.name, copy.typeFact],
      [global ? "190+" : String(countries.length), !global && countries.length === 1 ? copy.countryFact : copy.countriesFact],
      [global ? "130" : currencies.join(" · "), global || currencies.length > 1 ? copy.currenciesFact : copy.currencyFact],
    ] satisfies [string, string][],
  };

  return {
    method,
    locale,
    copy,
    hero,
    title: copy.title(name, global ? copy.globalTitleCoverage : coverage),
    description: copy.description(description, name, global ? copy.globalAudience : copy.audience(coverage)),
    faq: copy.faq(name, countryNames, global),
    steps: definition.steps(name),
    typeLabel: definition.plural,
    benefits,
    countries,
    exampleMarket,
    exampleLocation,
    sameType: paymentMethods.filter((other) => other.type === type && other.slug !== slug).slice(0, 12),
  };
});

export type PaymentMethodPageContent = NonNullable<Awaited<ReturnType<typeof getPaymentMethodPage>>>;
