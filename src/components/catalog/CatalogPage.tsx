import { notFound } from "next/navigation";
import { catalogStructuredData } from "@/lib/catalog/metadata";
import { getCatalogEntries } from "@/lib/catalog/page-translations";
import { getCatalogDemoTranslations, getWorldPaymentNames } from "@/lib/catalog/demo-translations";
import { getCatalogHomeCopy } from "@/lib/catalog/home-translations";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogHomeTranslations } from "./CatalogHomeTranslations";
import { CatalogFaq } from "./CatalogFaq";
import { CatalogHero } from "./CatalogHero";
import { CatalogBenefits, CatalogRelated, CatalogSteps, PricingTable } from "./CatalogSections";
import { CatalogShell } from "./CatalogShell";
import { CheckoutHero } from "./CheckoutHero";
import { MarketIndex, PaymentMethodIndex } from "./MarketIndexes";
import { CatalogDemos } from "./demos/CatalogDemos";

export async function CatalogPage({ slug, locale, query }: {
  slug: string;
  locale: SiteLocale;
  query: Record<string, string | string[] | undefined>;
}) {
  const [entries, homeCopy] = await Promise.all([getCatalogEntries(locale), getCatalogHomeCopy(locale)]);
  const entry = entries.get(slug);
  if (!entry) notFound();
  const { companyOffices, ...demos } = await getCatalogDemoTranslations(locale, entry.demos);
  const copy = {
    ...homeCopy,
    demos,
    worldPaymentNames: entry.demos.includes("methods-explorer") ? getWorldPaymentNames(locale) : undefined,
  };
  const isMethods = slug === "metodos-de-pagamento";

  return (
    <CatalogHomeTranslations copy={copy}>
      <CatalogShell path={"/" + slug} referencePage={entry.referenceSlug}
        structuredData={catalogStructuredData(entry, locale, copy.details?.groups[entry.group])} copy={copy} query={query}>
        {entry.checkoutHero ? <CheckoutHero entry={entry} /> : <CatalogHero entry={entry} locale={locale}
          groupLabel={copy.details?.groups[entry.group]} />}
        {isMethods ? <PaymentMethodIndex locale={locale} details={copy.details} /> : <CatalogDemos demos={entry.demos} companyOffices={companyOffices} />}
        {(isMethods || slug === "cobertura") && <MarketIndex fromMethods={isMethods} locale={locale} details={copy.details} />}
        {entry.pricingTable && <PricingTable locale={locale} />}
        {entry.benefits && <CatalogBenefits benefits={entry.benefits} locale={locale} />}
        {entry.steps && <CatalogSteps steps={entry.steps} eyebrow={getCatalogPageUi(locale).howItWorks} />}
        {entry.faq.length > 0 && <CatalogFaq items={entry.faq} />}
        <CatalogRelated entries={entry.related.flatMap((slug) => entries.get(slug) ?? [])} locale={locale} groups={copy.details?.groups} />
      </CatalogShell>
    </CatalogHomeTranslations>
  );
}
