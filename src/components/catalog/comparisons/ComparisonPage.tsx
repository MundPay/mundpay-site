import { notFound } from "next/navigation";
import { getComparisonPage } from "@/lib/catalog/comparison-pages";
import { comparisonStructuredData } from "@/lib/catalog/metadata";
import { getCatalogDemoTranslations } from "@/lib/catalog/demo-translations";
import { getCatalogHomeCopy } from "@/lib/catalog/home-translations";
import { getCatalogEntries } from "@/lib/catalog/page-translations";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogHomeTranslations } from "../CatalogHomeTranslations";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogBenefits, CatalogRelated, CatalogSteps } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { PerformanceCalculator } from "../demos/PerformanceCalculator";
import { SaleComparison } from "./SaleComparison";
import "../styles/comparisons.css";

const related = ["performance", "taxas", "smart-multitry"];

export async function ComparisonPage({ path, locale, query }: {
  path: string;
  locale: SiteLocale;
  query: Record<string, string | string[] | undefined>;
}) {
  const [content, homeCopy, demos, entries] = await Promise.all([
    getComparisonPage(path, locale),
    getCatalogHomeCopy(locale),
    getCatalogDemoTranslations(locale, ["performance"]),
    getCatalogEntries(locale),
  ]);
  if (!content) notFound();

  return (
    <CatalogHomeTranslations copy={{ ...homeCopy, demos }}>
      <CatalogShell path={path} referencePage={path.slice(1)} structuredData={comparisonStructuredData(path, content)} copy={homeCopy} query={query}>
        <CatalogHero entry={content.hero} locale={locale} />
        <div id="demo" className="demos">
          <SaleComparison slug={content.slug} />
          <PerformanceCalculator initialPlatform={content.slug} />
        </div>
        <CatalogBenefits benefits={content.benefits} locale={locale} />
        <CatalogSteps steps={content.steps} eyebrow={getCatalogPageUi(locale).howItWorks} />
        <CatalogFaq items={content.faq} />
        <CatalogRelated entries={related.flatMap((slug) => entries.get(slug) ?? [])} locale={locale} groups={homeCopy.details?.groups} />
      </CatalogShell>
    </CatalogHomeTranslations>
  );
}
