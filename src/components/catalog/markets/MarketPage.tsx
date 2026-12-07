import { notFound } from "next/navigation";
import { getMarketPage } from "@/lib/catalog/market-pages";
import { getCatalogHomeCopy } from "@/lib/catalog/home-translations";
import { getCatalogEntries } from "@/lib/catalog/page-translations";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogHomeTranslations } from "../CatalogHomeTranslations";
import { marketStructuredData } from "@/lib/catalog/metadata";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogRelated, CatalogSteps } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { MarketIndex } from "../MarketIndexes";
import { MarketCheckoutSection } from "./MarketCheckoutSection";
import "../styles/markets.css";

const related = ["checkout", "taxas", "smart-multitry"];

export async function MarketPage({ path, locale, query }: {
  path: string;
  locale: SiteLocale;
  query: Record<string, string | string[] | undefined>;
}) {
  const [content, copy, entries] = await Promise.all([
    getMarketPage(path, locale), getCatalogHomeCopy(locale), getCatalogEntries(locale),
  ]);
  if (!content) notFound();

  return (
    <CatalogHomeTranslations copy={copy}>
      <CatalogShell path={path} referencePage={path.slice(1)} structuredData={marketStructuredData(path, content)} copy={copy} query={query}>
        <CatalogHero entry={content.hero} locale={locale} />
        <MarketCheckoutSection {...content} />
        <CatalogSteps steps={content.steps} eyebrow={getCatalogPageUi(locale).howItWorks} />
        <CatalogFaq items={content.faq} />
        <MarketIndex market={content.market} locale={locale} details={copy.details} />
        <CatalogRelated entries={related.flatMap((slug) => entries.get(slug) ?? [])} locale={locale} groups={copy.details?.groups} />
      </CatalogShell>
    </CatalogHomeTranslations>
  );
}
