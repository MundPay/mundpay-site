import { Fragment } from "react";
import type { Language } from "@/lib/site/locales";
import { LegalDocument } from "../LegalDocument";
import { LegalLayout } from "../LegalLayout";

const companies = [
  {
    name: "MUNDPAY PAGAMENTOS INTERNACIONAIS LTDA – CNPJ 55.009.285/0001-13",
    address: "Av. Alfredo Balthazar da Silveira, 580 — Recreio dos Bandeirantes — Rio de Janeiro",
    country: "brazil",
  },
  {
    name: "MUND USA LLC — EIN 32-0819366",
    address: "1160 Heron Sound Dr, Ste 50, Apopka, FL 32703",
    country: "unitedStates",
  },
  {
    name: "MUNDPAY LLC — EIN 36-5099929",
    address: "169 Madison Avenue, New York, NY 10016",
    country: "unitedStates",
  },
  {
    name: "MundP Tech OÜ — Reg. 17270502",
    address: "Harju maakond, Tallinn, Lasnamäe linnaosa, Ruunaoja tn 3, 11415",
    country: "estonia",
  },
] as const;

export async function SellerAgreementPage({ language }: { language: Language }) {
  const { sellerAgreement: content } = await (language === "en"
    ? import("@/lib/site/locales/en/seller-agreement")
    : import("@/lib/site/locales/pt-BR/seller-agreement"));

  return (
    <LegalLayout>
      <LegalDocument lang={language}>
        <h1>{content.title}</h1>
        <p>{content.lastUpdated}</p>
        <h2>{content.introduction.title}</h2>
        <p>{content.introduction.terms}</p>
        <p>{content.introduction.platform}</p>
        <h2>{content.entities.title}</h2>
        <p>{content.entities.counterparty}</p>
        {companies.map(({ name, address, country }) => (
          <p key={name}>
            {name}
            <br />
            {address} — {content.entities.countries[country]}.
          </p>
        ))}
        <p>
          {content.entities.contactLabel} <a href="mailto:help@mundpay.com">help@mundpay.com</a> | order.mundpay.com
        </p>
        <h2>{content.parties.title}</h2>
        <p>{content.parties.scope}</p>
        <h2>{content.operationalModel.title}</h2>
        {content.operationalModel.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h2>{content.definitions.title}</h2>
        <p>
          {content.definitions.items.map((definition, index) => (
            <Fragment key={definition}>
              {index > 0 && <br />}
              {definition}
            </Fragment>
          ))}
        </p>
        <h2>{content.registration.title}</h2>
        {content.registration.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h3>{content.pep.title}</h3>
        {content.pep.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p><em>{content.editorialNote}</em></p>
      </LegalDocument>
    </LegalLayout>
  );
}
