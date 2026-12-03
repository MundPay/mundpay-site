import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";

const dictionaries = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/catalogHome"),
  en: () => import("@/lib/site/locales/en/catalogHome"),
  es: () => import("@/lib/site/locales/es/catalogHome"),
};

const sections = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/catalogHomeSections"),
  en: () => import("@/lib/site/locales/en/catalogHomeSections"),
  es: () => import("@/lib/site/locales/es/catalogHomeSections"),
};

export const getCatalogHomeDictionary = cache((locale: SiteLocale) => dictionaries[locale]());

const details = {
  en: () => import("@/lib/site/locales/en/catalogHomeDetails"),
  es: () => import("@/lib/site/locales/es/catalogHomeDetails"),
};

export async function getCatalogHomeCopy(locale: SiteLocale) {
  const [{ catalogHomeHero }, { catalogHomeSections }, content] = await Promise.all([
    getCatalogHomeDictionary(locale),
    sections[locale](),
    locale === "pt-BR" ? undefined : details[locale](),
  ]);
  return { locale, hero: catalogHomeHero, sections: catalogHomeSections, details: content?.catalogHomeDetails };
}
