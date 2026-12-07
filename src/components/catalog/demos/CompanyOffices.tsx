/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
import type { CatalogDemoCopy } from "@/lib/site/locales/pt-BR/catalog-demos";
import type { CSSProperties } from "react";
import { CatalogClocks } from "../CatalogMotion";

export function CompanyOffices({ copy }: { copy: CatalogDemoCopy["companyOffices"] }) {
  return (
    <section className="demo sbo" aria-labelledby="sboT">
      <div className="wrap">
        <div className="sbo__tese rv">
          <p className="serif eyebrow">{copy.eyebrow}</p>
          <p className="sbo__q" id="sboT">
            {copy.heading}
            <em>{copy.headingAccent}</em>
          </p>
          <p className="lede">{copy.description}</p>
        </div>
        <div className="sbo__g">
          <div className="sbo__c rv" style={{"--rd":"0ms"} as CSSProperties}>
            <span className="sbo__top">
              <img src="/assets/catalog/flags/br.svg" alt="" />
              <small>Rio de Janeiro</small>
              <CatalogClocks zone="America/Sao_Paulo" />
            </span>
            <b>Mundpay</b>
            <span>CNPJ 55.009.285/0001-13</span>
          </div>
          <div className="sbo__c rv" style={{"--rd":"80ms"} as CSSProperties}>
            <span className="sbo__top">
              <img src="/assets/catalog/flags/us.svg" alt="" />
              <small>{copy.newYork}</small>
              <CatalogClocks zone="America/New_York" />
            </span>
            <b>Mundpay LLC</b>
            <span>EIN 36-5099929 · 169 Madison Avenue</span>
          </div>
          <div className="sbo__c rv" style={{"--rd":"160ms"} as CSSProperties}>
            <span className="sbo__top">
              <img src="/assets/catalog/flags/us.svg" alt="" />
              <small>{copy.florida}</small>
              <CatalogClocks zone="America/New_York" />
            </span>
            <b>Mund USA LLC</b>
            <span>EIN 32-0819366 · Apopka, FL</span>
          </div>
          <div className="sbo__c rv" style={{"--rd":"240ms"} as CSSProperties}>
            <span className="sbo__top">
              <img src="/assets/catalog/flags/ee.svg" alt="" />
              <small>Tallinn</small>
              <CatalogClocks zone="Europe/Tallinn" />
            </span>
            <b>MundP Tech OÜ</b>
            <span>{copy.estoniaRegistration}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
