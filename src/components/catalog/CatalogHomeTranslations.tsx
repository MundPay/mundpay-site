"use client";

import { createContext, useContext, type ReactNode } from "react";
import { catalogHomeHero } from "@/lib/site/locales/pt-BR/catalogHome";
import { catalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import type { SiteLocale } from "@/lib/site/locales";
import type { CatalogHomeDetails } from "@/lib/catalog/home-details";

export type CatalogHomeCopy = {
  locale: SiteLocale;
  sections: typeof catalogHomeSections;
  hero: typeof catalogHomeHero;
  details?: CatalogHomeDetails;
};

const CatalogHomeContext = createContext<CatalogHomeCopy>({
  locale: "pt-BR",
  sections: catalogHomeSections,
  hero: catalogHomeHero,
});

export function CatalogHomeTranslations({ copy, children }: { copy: CatalogHomeCopy; children: ReactNode }) {
  return <CatalogHomeContext.Provider value={copy}>{children}</CatalogHomeContext.Provider>;
}

export function useCatalogHomeCopy() {
  return useContext(CatalogHomeContext);
}
