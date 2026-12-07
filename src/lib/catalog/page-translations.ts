import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { catalogBySlug } from "./pages";
import type { CatalogEntry, CatalogPageTranslations } from "./types";

const dictionaries = {
  en: () => import("@/lib/site/locales/en/catalog-pages"),
  es: () => import("@/lib/site/locales/es/catalog-pages"),
};

export const getCatalogEntries = cache(async (locale: SiteLocale): Promise<ReadonlyMap<string, CatalogEntry>> => {
  if (locale === "pt-BR") return catalogBySlug;

  const { catalogPages }: { catalogPages: CatalogPageTranslations } = await dictionaries[locale]();
  return new Map(Array.from(catalogBySlug, ([slug, entry]) => {
    const { benefits, ...copy } = catalogPages[slug as keyof CatalogPageTranslations];
    return [slug, {
      ...entry,
      ...copy,
      benefits: benefits && entry.benefits && {
        ...benefits,
        items: entry.benefits.items.map((item, index) => ({ ...item, ...benefits.items[index] })),
      },
    }];
  }));
});
