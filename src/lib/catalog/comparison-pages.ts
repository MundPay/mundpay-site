import { comparisonCopy as copy } from "@/lib/site/locales/pt-BR/comparison";
import { compareCardSale, comparisonExamplePrice, comparisonPlatforms, formatReais, isComparisonSlug } from "./comparisons";
import { comparisonPath, comparisonPrefix } from "./paths";

export function getComparisonPage(path: string) {
  const slug = path.slice(comparisonPrefix.length);
  if (!isComparisonSlug(slug) || path !== comparisonPath(slug)) return undefined;
  const platform = comparisonPlatforms[slug];
  const { name } = platform;
  const { delta } = compareCardSale(comparisonExamplePrice, platform);

  return {
    slug,
    title: copy.title(name),
    pageName: copy.pageName(name),
    description: copy.description(name, formatReais(delta * 100)),
    faq: copy.faq(name),
    hero: {
      group: "company" as const,
      name: "Mundpay × " + name,
      breadcrumbs: [["Comparativos", "/#comparativo"]] as const,
      eyebrow: copy.eyebrow,
      heading: copy.heading(name),
      introduction: copy.introduction,
      cta: copy.cta,
      facts: [
        [formatReais(delta, true), "a mais numa venda de R$ 997"],
        ["97%", "de aprovação"],
        ["190+", "países"],
      ] as [string, string][],
    },
  };
}

export type ComparisonPageContent = NonNullable<ReturnType<typeof getComparisonPage>>;
