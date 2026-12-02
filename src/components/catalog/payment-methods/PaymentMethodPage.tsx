import { notFound } from "next/navigation";
import { paymentMethodStructuredData } from "@/lib/catalog/metadata";
import { getPaymentMethodPage } from "@/lib/catalog/payment-method-pages";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import { CatalogFaq } from "../CatalogFaq";
import { CatalogHero } from "../CatalogHero";
import { CatalogBenefits, CatalogRelated } from "../CatalogSections";
import { CatalogShell } from "../CatalogShell";
import { PaymentMethodCheckout } from "./PaymentMethodCheckout";
import { RelatedPaymentMethods } from "./RelatedPaymentMethods";
import "../styles/markets.css";

const related = ["cobertura", "checkout", "taxas"];

export function PaymentMethodPage({ path }: { path: string }) {
  const content = getPaymentMethodPage(path);
  if (!content) notFound();

  return (
    <CatalogShell path={path} referencePage={path.slice(1)} structuredData={paymentMethodStructuredData(path, content)}>
      <CatalogHero entry={content.hero} />
      <PaymentMethodCheckout {...content} />
      <CatalogBenefits benefits={content.benefits} />
      <RelatedPaymentMethods methods={content.sameType} label={paymentTypeCopy[content.method.type].plural} />
      <CatalogFaq items={content.faq} />
      <CatalogRelated slugs={related} />
    </CatalogShell>
  );
}
