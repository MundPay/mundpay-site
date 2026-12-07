import { notFound } from "next/navigation";
import { paymentMethodStructuredData } from "@/lib/catalog/metadata";
import { getPaymentMethodPage } from "@/lib/catalog/payment-method-pages";
import { getCatalogHomeCopy } from "@/lib/catalog/home-translations";
import { getCatalogEntries } from "@/lib/catalog/page-translations";
import type { SiteLocale } from "@/lib/site/locales";
import { CatalogHomeTranslations } from "../CatalogHomeTranslations";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogBenefits, CatalogRelated } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { PaymentMethodCheckout } from "./PaymentMethodCheckout";
import { RelatedPaymentMethods } from "./RelatedPaymentMethods";
import "../styles/markets.css";

const related = ["cobertura", "checkout", "taxas"];

export async function PaymentMethodPage({ path, locale, query }: {
  path: string;
  locale: SiteLocale;
  query: Record<string, string | string[] | undefined>;
}) {
  const [content, homeCopy, entries] = await Promise.all([
    getPaymentMethodPage(path, locale), getCatalogHomeCopy(locale), getCatalogEntries(locale),
  ]);
  if (!content) notFound();

  return (
    <CatalogHomeTranslations copy={homeCopy}>
      <CatalogShell path={path} referencePage={path.slice(1)} structuredData={paymentMethodStructuredData(path, content)} copy={homeCopy} query={query}>
        <CatalogHero entry={content.hero} locale={locale} />
        <PaymentMethodCheckout {...content} details={homeCopy.details} />
        <CatalogBenefits benefits={content.benefits} locale={locale} />
        <RelatedPaymentMethods methods={content.sameType} label={content.typeLabel} copy={content.copy} locale={locale} details={homeCopy.details} />
        <CatalogFaq items={content.faq} />
        <CatalogRelated entries={related.flatMap((slug) => entries.get(slug) ?? [])} locale={locale} groups={homeCopy.details?.groups} />
      </CatalogShell>
    </CatalogHomeTranslations>
  );
}
