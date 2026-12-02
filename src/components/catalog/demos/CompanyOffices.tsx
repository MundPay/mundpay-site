/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
import type { CSSProperties } from "react";
import { CatalogClocks } from "../CatalogMotion";

export function CompanyOffices() {
  return (
    <section className="demo sbo" aria-labelledby="sboT">
      <div className="wrap">
        <div className="sbo__tese rv">
          <p className="serif eyebrow">— A tese —</p>
          <p className="sbo__q" id="sboT">
            {"O seu produto já está pronto para o mundo. "}
            <em>O que faltava era o caminho do dinheiro.</em>
          </p>
          <p className="lede">Em 1956, o contêiner baixou o custo de atravessar o oceano de US$ 5,83 para 15,8 centavos por tonelada sem mudar a mercadoria, o navio ou o porto. Mudou a embalagem. A Mundpay faz isso com a venda digital: o mesmo produto, num checkout que o mundo inteiro entende.</p>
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
              <small>Nova York</small>
              <CatalogClocks zone="America/New_York" />
            </span>
            <b>Mundpay LLC</b>
            <span>EIN 36-5099929 · 169 Madison Avenue</span>
          </div>
          <div className="sbo__c rv" style={{"--rd":"160ms"} as CSSProperties}>
            <span className="sbo__top">
              <img src="/assets/catalog/flags/us.svg" alt="" />
              <small>Flórida</small>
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
            <span>Registro 17270502 · Ruunaoja tn 3</span>
          </div>
        </div>
      </div>
    </section>
  );
}
