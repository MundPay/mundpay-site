import { notFound } from "next/navigation";
import { catalogStructuredData } from "@/lib/catalog/metadata";
import { catalogBySlug } from "@/lib/catalog/pages";
import { CatalogFaq } from "./CatalogFaq";
import { CatalogHero } from "./CatalogHero";
import { CatalogBenefits, CatalogRelated, CatalogSteps, PricingTable } from "./CatalogSections";
import { CatalogShell } from "./CatalogShell";
import { CheckoutHero } from "./CheckoutHero";
import { MarketIndex, PaymentMethodIndex } from "./MarketIndexes";
import { CatalogDemos } from "./demos/CatalogDemos";

export function CatalogPage({ slug }: { slug: string }) {
  const entry = catalogBySlug.get(slug);
  if (!entry) notFound();
  const isMethods = slug === "metodos-de-pagamento";

  return (
    <CatalogShell path={"/" + slug} referencePage={entry.referenceSlug} structuredData={catalogStructuredData(entry)}>
      {entry.checkoutHero ? <CheckoutHero /> : <CatalogHero entry={entry} />}
      {isMethods ? <PaymentMethodIndex /> : <CatalogDemos demos={entry.demos} />}
      {(isMethods || slug === "cobertura") && <MarketIndex fromMethods={isMethods} />}
      {entry.pricingTable && <PricingTable />}
      {entry.benefits && <CatalogBenefits benefits={entry.benefits} />}
      {entry.steps && <CatalogSteps steps={entry.steps} />}
      {entry.faq.length > 0 && <CatalogFaq items={entry.faq} />}
      <CatalogRelated slugs={entry.related} />
    </CatalogShell>
  );
}
