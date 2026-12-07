/* eslint-disable @next/next/no-img-element -- Cover crops and icons are defined by the mockups. */
import { useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { Fragment } from "react";
import { marketplaceExamples, marketplaceLabels, marketplaceModels, marketplaceProducts } from "@/lib/catalog/marketplace-examples";

export type MarketplaceCountry = keyof typeof marketplaceExamples;
export type MarketplaceLanguage = keyof typeof marketplaceLabels;
type Product = (typeof marketplaceProducts)[number];
type Search = (typeof marketplaceExamples)[MarketplaceCountry];

export const marketplaceLocale = { pt: "pt-BR", es: "es-MX", en: "en-US" } as const;

export function marketplacePrice(product: Product, currency: keyof Product["prices"]) {
  if (currency === "MXN") return "MX$" + product.prices[currency].toLocaleString("es-MX");
  const locale = { BRL: "pt-BR", EUR: "pt-PT", USD: "en-US" }[currency];
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(product.prices[currency]);
}

const coverMarks = {
  mentoria: <><circle cx="20" cy="20" r="18.2" /><circle cx="20" cy="20" r="14.6" opacity=".45" /><path d="M12.5 13v14M12.5 20h7M19.5 13v14M16.5 13h12M22.5 13v14" /></>,
  trafego: <><rect x="2" y="2" width="36" height="36" rx="10" className="f" /><path d="M11 29l8-8 4 4 8-9M24 16h7v7" className="k" /></>,
  idiomas: <><path className="f" d="M9 6h22a6 6 0 016 6v11a6 6 0 01-6 6H19l-8 7v-7H9a6 6 0 01-6-6V12a6 6 0 016-6z" /><circle cx="13.5" cy="17.5" r="2.2" className="d" /><circle cx="20" cy="17.5" r="2.2" className="d" /><circle cx="26.5" cy="17.5" r="2.2" className="d" /></>,
  fitness: null,
  ia: <><path d="M20 2.5l15.2 8.75v17.5L20 37.5 4.8 28.75v-17.5z" /><path className="f" d="M20 10.5l2.4 7.1 7.1 2.4-7.1 2.4L20 29.5l-2.4-7.1-7.1-2.4 7.1-2.4z" /></>,
  financas: <><circle cx="20" cy="20" r="18" /><circle cx="20" cy="20" r="13" /><path d="M7 20h26M20 7c4 3.6 6 8 6 13s-2 9.4-6 13M20 7c-4 3.6-6 8-6 13s2 9.4 6 13" /></>,
} as const;

const coverTitles = {
  mentoria: <><span className="cv__serif">High Ticket</span><span className="cv__caps">Club</span></>,
  trafego: <span className="cv__bold">rota<i>ads</i></span>,
  idiomas: <span className="cv__bold">speak<i>.biz</i></span>,
  fitness: <><span className="cv__bebas">Hybrid<b>30</b></span><span className="cv__slash">{"/// 30 days · home"}</span></>,
  ia: <span className="cv__syne">Prompt<br />Lab</span>,
  financas: <><span className="cv__serif">Global</span><span className="cv__caps">Wealth</span></>,
} as const;

export function ProductCover({ product }: { product: Product }) {
  const mark = coverMarks[product.key];
  return (
    <div className={"cv cv--" + product.key}>
      <img src={"/assets/catalog/marketplace/" + product.cover} loading="lazy" alt="" />
      <div className="cv__logo" aria-hidden="true">
        {mark && <span className="cv__mark"><svg viewBox="0 0 40 40">{mark}</svg></span>}
        <span className="cv__word">{coverTitles[product.key]}</span>
      </div>
    </div>
  );
}

export function MarketplaceSearch({ search, mode, onOpen }: { search: Search; mode: "g" | "ai"; onOpen: () => void }) {
  const copy = useCatalogDemoCopy("marketplacePreview");
  const product = marketplaceProducts.find((item) => item.key === search.product)!;
  if (mode === "ai") {
    return (
      <div className="aa">
        <div className="aa__scroll">
          <p className="aa__q on">{search.query}</p>
          <div className="aa__who"><i />{copy.aiAnswer + " "}<span>{marketplaceModels.map((model, index) => <em className={index === 0 ? "on" : undefined} key={model}>{model}</em>)}</span></div>
          <div className="aa__txt in">
            {search.answer.map((text, index) => index % 2 ? <b key={index}>{text}</b> : <Fragment key={index}>{text}</Fragment>)}
          </div>
          <button type="button" className="aa__card on" onClick={onOpen}>
            <ProductCover product={product} />
            <span><b>{product.names[search.language]}</b><small>mundpay.com · ★ {search.highlights[0]} · {search.highlights[1]}</small><strong>{search.highlights[2]}</strong></span>
          </button>
          <div className="aa__src on">{search.sources.map((source, index) => <span key={source}><i />{index + 1} · {source}</span>)}</div>
        </div>
        <div className="aa__comp">
          <span className="vt__qtxt">{search.placeholder}</span>
          <b><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12V2M3 6l4-4 4 4" /></svg></b>
        </div>
      </div>
    );
  }

  return (
    <div className="sp">
      <div className="sp__head">
        <span className="sp__logo" aria-label="Google">
          {"Google".split("").map((letter, index) => <i key={index} style={{ color: ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"][index] }}>{letter}</i>)}
        </span>
        <div className="sp__box">
          <span className="vt__qtxt">{search.query}</span><i className="vt__caret" />
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>
        </div>
      </div>
      <div className="sp__tabs">{search.tabs.map((tab) => <span key={tab}>{tab}</span>)}</div>
      <div className="sp__body">
        <p className="sp__meta sp__r in">{search.meta}</p>
        <article className="sp__r sp__r--hit in">
          <div className="sp__site">
            <span className="sp__fav"><img src="/assets/catalog/brand/symbol-lime.svg" alt="" /></span>
            <div><b>Mundpay Marketplace</b><small>https://mundpay.com › {search.slug.split("/").slice(0, 2).join(" › ")}</small></div>
          </div>
          <h3><button type="button" className="vt__hit" onClick={onOpen}>{search.title}</button></h3>
          <p className="sp__rich"><span className="st">★★★★★</span> {search.highlights.join(" · ")}</p>
          <p>{search.description}</p>
        </article>
        <div className="sp__prod in">
          <p className="sp__prod-h">{search.productHeading}</p>
          <div className="sp__prod-g">
            {marketplaceProducts.filter((item) => item.key !== search.product).slice(0, 4).map((item) => (
              <div className="sp__pc" key={item.key}>
                <ProductCover product={item} />
                <div><b>{item.names[search.language]}</b><strong>{marketplacePrice(item, search.currency)}</strong><small>Mundpay · ★ {item.rating}</small></div>
              </div>
            ))}
          </div>
        </div>
        <article className="sp__r sp__ghost in"><i /><i /><i /><i /></article>
      </div>
    </div>
  );
}

export function MarketplaceProduct({ search, onBuy }: { search: Search; onBuy: () => void }) {
  const product = marketplaceProducts.find((item) => item.key === search.product)!;
  return (
    <div className="pdp">
      <div className="pdp__nav">
        <img src="/assets/catalog/brand/symbol-lime.svg" alt="" /><b>Marketplace</b>
        <span className="pdp__s">{search.query}</span>
        <span className="pdp__loc"><img src={"/assets/catalog/flags/" + search.flag + ".svg"} alt="" />{search.locale}</span>
      </div>
      <div className="pdp__body">
        <div className="pdp__cover"><ProductCover product={product} /><span>{search.badge}</span></div>
        <div>
          <p className="pdp__crumb">{search.breadcrumb}</p><h4 className="pdp__t">{product.names[search.language]}</h4>
          <p className="pdp__rate"><i>★★★★★</i>{search.rating}</p>
          <ul className="pdp__ul">{search.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
          <p className="pdp__price">{search.highlights[2]}<small>{marketplaceLabels[search.language].acc}</small></p>
          <button type="button" className="pdp__buy" onClick={onBuy}>{search.buy}</button>
          <p className="pdp__pay"><em>{search.payHeading}</em>{search.methods.map((method) => <span key={method}>{method}</span>)}</p>
        </div>
      </div>
    </div>
  );
}
