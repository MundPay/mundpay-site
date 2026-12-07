import { notFound } from "next/navigation";
import { SiteTranslations } from "@/components/site/SiteTranslations";
import type { Language } from "@/lib/site/locales";
import { nav as enNav } from "@/lib/site/locales/en/nav";
import { nav as ptNav } from "@/lib/site/locales/pt-BR/nav";
import { footer as enFooter } from "@/lib/site/locales/en/footer";
import { footer as ptFooter } from "@/lib/site/locales/pt-BR/footer";

const documents = {
  "/termos-de-uso": { key: "termsOfUse", load: () => import("./pages/TermsOfUsePage").then((page) => page.TermsOfUsePage) },
  "/politica-de-privacidade": { key: "privacyPolicy", load: () => import("./pages/PrivacyPolicyPage").then((page) => page.PrivacyPolicyPage) },
  "/propriedade-e-conteudo": { key: "userContentOwnership", load: () => import("./pages/UserContentOwnershipPage").then((page) => page.UserContentOwnershipPage) },
  "/pagamentos-e-taxas": { key: "paymentsFees", load: () => import("./pages/PaymentsFeesPage").then((page) => page.PaymentsFeesPage) },
  "/refund-policy": { key: "refundPolicy", load: () => import("./pages/RefundPolicyPage").then((page) => page.RefundPolicyPage) },
  "/seller-agreement": { key: null, load: () => import("./pages/SellerAgreementPage").then((page) => page.SellerAgreementPage) },
  "/codigo-de-etica": { key: "codeOfEthics", load: () => import("./pages/CodeOfEthicsPage").then((page) => page.CodeOfEthicsPage) },
  "/programa-geral-de-compliance": { key: "generalComplianceProgram", load: () => import("./pages/GeneralComplianceProgramPage").then((page) => page.GeneralComplianceProgramPage) },
  "/aup": { key: "acceptableUsePolicy", load: () => import("./pages/AcceptableUsePolicyPage").then((page) => page.AcceptableUsePolicyPage) },
  "/politicas-de-prevencao-a-lavagem-de-dinheiro": { key: "amlPolicies", load: () => import("./pages/AmlPoliciesPage").then((page) => page.AmlPoliciesPage) },
  "/canal-de-denuncias": { key: "reportingChannel", load: () => import("./pages/ReportingChannelPage").then((page) => page.ReportingChannelPage) },
} as const;

export async function LegalPage({ language, path }: { language: Language; path: string }) {
  const document = documents[path as keyof typeof documents];
  if (!document) notFound();

  const english = language === "en";
  const [Document, { legal }] = await Promise.all([
    document.load(),
    english ? import("@/lib/site/locales/en/legal") : import("@/lib/site/locales/pt-BR/legal"),
  ]);
  const messages = {
    home: { nav: english ? enNav : ptNav, footer: english ? enFooter : ptFooter },
    legal: { routes: legal.routes, footer: legal.footer, pages: document.key ? { [document.key]: legal.pages[document.key] } : {} },
  };

  return <SiteTranslations key={language + path} language={language} messages={messages}><Document language={language} /></SiteTranslations>;
}
