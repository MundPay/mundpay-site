import "server-only";

import { cache } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { compareCardSale, comparisonExamplePrice, comparisonPlatforms, formatReais, isComparisonSlug } from "./comparisons";
import { comparisonPath, comparisonPrefix } from "./paths";

const dictionaries = {
  "pt-BR": () => import("@/lib/site/locales/pt-BR/comparison").then(({ comparisonCopy }) => comparisonCopy),
  en: () => import("@/lib/site/locales/en/comparison").then(({ comparisonPageCopy }) => comparisonPageCopy),
  es: () => import("@/lib/site/locales/es/comparison").then(({ comparisonPageCopy }) => comparisonPageCopy),
};

export const getComparisonPage = cache(async (path: string, locale: SiteLocale) => {
  const slug = path.slice(comparisonPrefix.length);
  if (!isComparisonSlug(slug) || path !== comparisonPath(slug)) return undefined;
  const platform = comparisonPlatforms[slug];
  const { name } = platform;
  const { delta } = compareCardSale(comparisonExamplePrice, platform);
  const copy = await dictionaries[locale]();
  const examplePrice = formatReais(comparisonExamplePrice, true, locale);

  return {
    slug,
    locale,
    title: copy.title(name),
    pageName: copy.pageName(name),
    description: copy.description(name, formatReais(delta * 100, false, locale), examplePrice),
    faq: copy.faq(name),
    benefits: copy.benefits,
    steps: copy.steps,
    hero: {
      group: "company" as const,
      name: "Mundpay × " + name,
      breadcrumbs: [[copy.breadcrumb, "/#comparativo"]] as const,
      eyebrow: copy.eyebrow,
      heading: copy.heading(name),
      introduction: copy.introduction,
      cta: copy.cta,
      facts: [
        [formatReais(delta, true, locale), copy.differenceFact(examplePrice)],
        ["97%", copy.approvalFact],
        ["190+", copy.countriesFact],
      ] satisfies [string, string][],
    },
  };
});

export type ComparisonPageContent = NonNullable<Awaited<ReturnType<typeof getComparisonPage>>>;
