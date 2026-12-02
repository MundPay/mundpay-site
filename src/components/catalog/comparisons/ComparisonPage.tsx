import { notFound } from "next/navigation";
import { getComparisonPage } from "@/lib/catalog/comparison-pages";
import { comparisonStructuredData } from "@/lib/catalog/metadata";
import { comparisonCopy as copy } from "@/lib/site/locales/pt-BR/comparison";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogBenefits, CatalogRelated, CatalogSteps } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { PerformanceCalculator } from "../demos/PerformanceCalculator";
import { SaleComparison } from "./SaleComparison";
import "../styles/comparisons.css";

const related = ["performance", "taxas", "smart-multitry"];

export function ComparisonPage({ path }: { path: string }) {
  const content = getComparisonPage(path);
  if (!content) notFound();

  return (
    <CatalogShell path={path} referencePage={path.slice(1)} structuredData={comparisonStructuredData(path, content)}>
      <CatalogHero entry={content.hero} />
      <div id="demo" className="demos">
        <SaleComparison slug={content.slug} />
        <PerformanceCalculator initialPlatform={content.slug} />
      </div>
      <CatalogBenefits benefits={copy.benefits} />
      <CatalogSteps steps={copy.steps} />
      <CatalogFaq items={content.faq} />
      <CatalogRelated slugs={related} />
    </CatalogShell>
  );
}
