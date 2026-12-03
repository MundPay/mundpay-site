import { notFound } from "next/navigation";
import { getMarketPage } from "@/lib/catalog/market-pages";
import { marketStructuredData } from "@/lib/catalog/metadata";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogRelated, CatalogSteps } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { MarketIndex } from "../MarketIndexes";
import { MarketCheckoutSection } from "./MarketCheckoutSection";
import "../styles/markets.css";

const related = ["checkout", "taxas", "smart-multitry"];

export function MarketPage({ path }: { path: string }) {
  const content = getMarketPage(path);
  if (!content) notFound();

  return (
    <CatalogShell path={path} referencePage={path.slice(1)} structuredData={marketStructuredData(path, content)}>
      <CatalogHero entry={content.hero} />
      <MarketCheckoutSection {...content} />
      <CatalogSteps steps={content.steps} />
      <CatalogFaq items={content.faq} />
      <MarketIndex market={content.market} />
      <CatalogRelated slugs={related} />
    </CatalogShell>
  );
}
