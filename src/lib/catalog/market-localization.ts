import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { marketDisplayName, type CatalogHomeDetails } from "./home-details";
import type { MarketPageTranslations } from "./market-page-copy";
import { marketLocation } from "./markets";
import type { Market } from "./types";

const dictionaries = {
  en: () => import("@/lib/site/locales/en/market-descriptions"),
  es: () => import("@/lib/site/locales/es/market-descriptions"),
};

export const getMarketTranslations = cache(async (locale: SiteLocale): Promise<MarketPageTranslations | undefined> =>
  locale === "pt-BR" ? undefined : (await dictionaries[locale]()).marketTranslations);

export function localizedMarketPlace(market: Market, locale: SiteLocale, details?: CatalogHomeDetails, articles?: Record<string, string>) {
  const name = marketDisplayName(market, details);
  const article = locale === "pt-BR" ? market.article : articles?.[market.slug];
  const place = article ? article + " " + name : name;
  const location = locale === "pt-BR" ? marketLocation(market) : (locale === "en" ? "in " : "en ") + place;
  return { name, place, location };
}
