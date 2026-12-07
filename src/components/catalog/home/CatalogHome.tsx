import { catalogHomeStructuredData } from "@/lib/catalog/metadata";
import { getCatalogHomeCopy, getCatalogHomeDictionary } from "@/lib/catalog/home-translations";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogHomeTranslations } from "../CatalogHomeTranslations";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogShell } from "../CatalogShell";
import { CheckoutHero } from "../CheckoutHero";
import { SaleComparison } from "../comparisons/SaleComparison";
import { AiDemo } from "../demos/AiDemo";
import { CoverageGlobe } from "../demos/CoverageGlobe";
import { DirectResponseDemo } from "../demos/DirectResponseDemo";
import { FeesCalculator } from "../demos/FeesCalculator";
import { SalesProof } from "../demos/SalesProof";
import { SalesSegments } from "../demos/SalesSegments";
import { SellerCarousel } from "../demos/SellerCarousel";
import { AiPrompts } from "./AiPrompts";
import { AppIntegrations } from "./AppIntegrations";
import { CatalogCentral } from "./CatalogCentral";
import { FeatureHub } from "./FeatureHub";
import { AwardsStrip, PerformanceTeaser, TrustSection } from "./HomeHighlights";
import { PageCard } from "./PageCard";
import "../styles/comparisons.css";
import "./styles/central.css";
import "./styles/highlights.css";
import "./styles/hub.css";
import "./styles/app.css";
import "./styles/home.css";

export async function CatalogHome({ locale, query }: { locale: SiteLocale; query: Record<string, string | string[] | undefined> }) {
  const [copy, { catalogHomeFaq }] = await Promise.all([getCatalogHomeCopy(locale), getCatalogHomeDictionary(locale)]);
  const localized = copy.sections.home;
  const card = copy.sections.pageCard;
  return (
    <CatalogHomeTranslations copy={copy}>
      <CatalogShell path="/" referencePage="home" structuredData={catalogHomeStructuredData(catalogHomeFaq)} copy={copy} query={query}>
        <CheckoutHero home extra={<AiPrompts localized={copy.sections.aiPrompts} promptText={copy.hero.aiPrompt} />} />
        <SalesProof />
        <DirectResponseDemo home />
        <PageCard locale={locale} slug="direct-response" localized={card} title={localized.customFlowTitle} topics={[localized.operationTypes, localized.specialistWork, localized.faq]} />
        <CatalogCentral locale={locale} localized={copy.sections.central} details={copy.details} />
        <AiDemo footer={<PageCard locale={locale} slug="ia" localized={card} title={localized.aiTitle} topics={[localized.aiCapabilities, localized.permissions, localized.connect]} />} />
        <SalesSegments />
        <FeatureHub />
        <PerformanceTeaser locale={locale} localized={copy.sections.highlights} />
        <SaleComparison slug="hotmart" home />
        <CoverageGlobe footer={<PageCard locale={locale} slug="cobertura" localized={card} title={localized.coverageTitle} topics={[localized.markets, localized.currencies, localized.localMethods]} />} />
        <FeesCalculator footer={<PageCard locale={locale} slug="taxas" localized={card} title={localized.feesTitle} topics={[localized.feeTypes, localized.timelines, localized.saleExamples]} />} />
        <TrustSection localized={copy.sections.highlights} locale={locale} />
        <AwardsStrip locale={locale} localized={copy.sections.highlights} card={card} />
        <SellerCarousel />
        <AppIntegrations locale={locale} localized={copy.sections.appIntegrations} />
        <CatalogFaq items={catalogHomeFaq} />
      </CatalogShell>
    </CatalogHomeTranslations>
  );
}
