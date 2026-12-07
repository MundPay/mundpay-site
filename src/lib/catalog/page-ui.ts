import type { PaymentMethod } from "./types";
import type { SiteLocale } from "@/lib/site/locales";
import { catalogPageUi as english } from "@/lib/site/locales/en/catalog-page-ui";
import { catalogPageUi as spanish } from "@/lib/site/locales/es/catalog-page-ui";
import { catalogPageUi as portuguese } from "@/lib/site/locales/pt-BR/catalog-page-ui";

const dictionaries = { "pt-BR": portuguese, en: english, es: spanish };

export function getCatalogPageUi(locale: SiteLocale) {
  return dictionaries[locale];
}

export function localizedPaymentMethodName(method: Pick<PaymentMethod, "slug" | "name">, locale: SiteLocale) {
  const names: Record<string, string> = getCatalogPageUi(locale).genericMethods;
  return names[method.slug] ?? method.name;
}
