/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useState } from "react";
import { marketplaceCategoryKeys, marketplaceExamples, marketplaceLabels, marketplaceProducts } from "@/lib/catalog/marketplace-examples";
import { MarketplaceProduct, MarketplaceSearch, ProductCover, marketplaceLocale, marketplacePrice, type MarketplaceCountry, type MarketplaceLanguage } from "./MarketplacePreview";
import { useDemoAutoplay } from "./useDemoAutoplay";

const countries = ["MX", "US", "PT"] as const;
const currencies = { pt: "BRL", es: "MXN", en: "USD" } as const;

import { SplitHeading } from "../SplitHeading";

export function MarketplaceDemo() {
  const [country, setCountry] = useState<MarketplaceCountry>("MX");
  const [mode, setMode] = useState<"g" | "ai">("g");
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<MarketplaceLanguage>("pt");
  const [category, setCategory] = useState<(typeof marketplaceCategoryKeys)[number]>("all");
  const search = marketplaceExamples[country];
  const labels = marketplaceLabels[language];
  const advance = useCallback(() => {
    if (step < 3) return setStep(step + 1);
    setStep(0);
    setCountry((value) => countries[(countries.indexOf(value) + 1) % countries.length]);
    setMode((value) => value === "g" ? "ai" : "g");
  }, [step]);
  const demo = useDemoAutoplay<HTMLDivElement>(!paused, step === 1 ? 3300 : 1700, advance);

  function choose(nextCountry: MarketplaceCountry, nextMode: "g" | "ai") {
    setCountry(nextCountry);
    setMode(nextMode);
    setStep(1);
  }
  return (
    <section className="vt" id="vitrine" aria-labelledby="vtT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Marketplace Mundpay —</p>
            <SplitHeading id="vtT" extraClass="vt__h2" lines={["O único marketplace do mundo integrado com", "AEO/GEO."]} />
          </div>
          <p className="lede rv">Todo produto ganha uma página pública no marketplace da Mundpay, na língua de quem procura. Ela aparece no Google e nas respostas do ChatGPT, do Gemini e do Perplexity. Venda que chega sem você pagar o clique.</p>
        </div>
        <div className="vt__demo rv" id="vt" ref={demo}>
          <div className="vt__bar">
            <div className="vt__qs" role="tablist" aria-label="Quem está procurando" id="vtQs">
              <button role="tab" aria-selected={country === "MX"} onClick={() => choose("MX", mode)}>
                <img src="/assets/catalog/flags/mx.svg" alt="" />
                México
                <small>espanhol · peso</small>
              </button>
              <button role="tab" aria-selected={country === "US"} onClick={() => choose("US", mode)}>
                <img src="/assets/catalog/flags/us.svg" alt="" />
                EUA
                <small>inglês · dólar</small>
              </button>
              <button role="tab" aria-selected={country === "PT"} onClick={() => choose("PT", mode)}>
                <img src="/assets/catalog/flags/pt.svg" alt="" />
                Portugal
                <small>português · euro</small>
              </button>
            </div>
            <div className="seg vt__mode" role="tablist" aria-label="Onde aparece" id="vtMode">
              <i className="seg__ink" id="vtInk" />
              <button role="tab" aria-selected={mode === "g"} onClick={() => choose(country, "g")}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="7" cy="7" r="5" />
                  <path d="M11 11l3.5 3.5" />
                </svg>
                Google
              </button>
              <button role="tab" aria-selected={mode === "ai"} onClick={() => choose(country, "ai")}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" />
                </svg>
                Respostas de IA
              </button>
            </div>
          </div>
          <div className="vt__win">
            <div className="vt__chrome">
              <span className="vt__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="vt__url">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" />
                  <path d="M4 5.5V4a2 2 0 014 0v1.5" />
                </svg>
                <span id="vtUrl">{step >= 2 ? "mundpay.com/" + search.slug : mode === "g" ? "google.com" : "Resposta de IA"}</span>
              </span>
            </div>
            <div className="vt__view" id="vtView">
                            <div className={step < 2 ? "vt__pane is-on" : "vt__pane"} inert={step >= 2} id="vtSearch">
                <MarketplaceSearch search={search} mode={mode} onOpen={() => setStep(2)} />
              </div>
                            <div className={step >= 2 ? "vt__pane is-on" : "vt__pane"} inert={step < 2} id="vtPdp">
                <MarketplaceProduct search={search} onBuy={() => setStep(3)} />
              </div>
            </div>
            <div className={step === 3 ? "vt__toast on" : "vt__toast"} id="vtToast" aria-hidden={step !== 3}>
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              <div>
                <b>Venda aprovada</b>
                <small id="vtToastS">{search.toast}</small>
              </div>
            </div>
            <svg className="vt__cursor" id="vtCursor" viewBox="0 0 20 22" aria-hidden="true">
              <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
            </svg>
          </div>
          <div className="vt__steps" id="vtSteps">
            {["Busca na língua dele", "Encontra você", "Página na moeda dele", "Venda sem anúncio"].map((label, index) => (
              <span className={step === index ? "on" : undefined} key={label}><b>0{index + 1}</b> {label}</span>
            ))}
            <button type="button" id="vtPause" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Continuar" : "Pausar"}</button>
          </div>
        </div>
        <div className="vt__why">
          <article className="vt__card rv">
            <span className="vt__ic">
              <svg viewBox="0 0 24 24">
                <path d="M4 5h16v14H4z" />
                <path d="M4 9h16M8 13h5M8 16h8" />
              </svg>
            </span>
            <h3>Página própria, indexada</h3>
            <p>Cada produto ganha um endereço público no domínio da Mundpay, que o Google já conhece e rastreia todo dia.</p>
          </article>
          <article className="vt__card rv">
            <span className="vt__ic">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5M12 3.5C9.4 5.9 8.2 8.8 8.2 12s1.2 6.1 3.8 8.5" />
              </svg>
            </span>
            <h3>Na língua de quem procura</h3>
            <p>Quem busca em espanhol cai na versão em espanhol, com preço em peso. Uma página por idioma, todas ligadas entre si.</p>
          </article>
          <article className="vt__card rv">
            <span className="vt__ic">
              <svg viewBox="0 0 24 24">
                <path d="M12 3l2 6.2 6.5.3-5.1 4 1.8 6.3L12 16.2l-5.2 3.6 1.8-6.3-5.1-4 6.5-.3z" />
              </svg>
            </span>
            <h3>Feita para a IA citar</h3>
            <p>Preço, avaliação, conteúdo e perguntas frequentes em dados estruturados. É o que o ChatGPT, o Gemini e o Perplexity leem para recomendar. Isso é GEO.</p>
          </article>
          <article className="vt__card rv">
            <span className="vt__ic">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.2 4L19 7" />
              </svg>
            </span>
            <h3>Avaliação de quem comprou</h3>
            <p>Só comprador verificado avalia. As estrelas aparecem no resultado da busca e pesam na hora da escolha.</p>
          </article>
        </div>
        <div className="mk rv" id="mk">
          <div className="mk__top">
            <div className="mk__brand">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              <b>Marketplace</b>
              <span>
                mundpay.com/
                <em id="mkPath">{language === "pt" ? "marketplace" : language + "/marketplace"}</em>
              </span>
            </div>
                        <div className="mk__cats" id="mkCats" role="tablist" aria-label="Categorias">
              {marketplaceCategoryKeys.map((key, index) => <button type="button" role="tab" aria-selected={category === key} key={key} onClick={() => setCategory(key)}>{labels.cats[index]}</button>)}
            </div>
            <div className="seg mk__lang" id="mkLang" role="tablist" aria-label="Idioma e moeda do visitante">
              <i className="seg__ink" />
              <button role="tab" aria-selected={language === "pt"} onClick={() => setLanguage("pt")}>
                <img src="/assets/catalog/flags/br.svg" alt="" />
                R$
              </button>
              <button role="tab" aria-selected={language === "es"} onClick={() => setLanguage("es")}>
                <img src="/assets/catalog/flags/mx.svg" alt="" />
                MX$
              </button>
              <button role="tab" aria-selected={language === "en"} onClick={() => setLanguage("en")}>
                <img src="/assets/catalog/flags/us.svg" alt="" />
                US$
              </button>
            </div>
          </div>
                    <div className="mk__grid" id="mkGrid">
            {marketplaceProducts.filter((item) => category === "all" || item.category === category).map((item) => (
              <article className="mkc" key={item.key}>
                <div className="mkc__img"><ProductCover product={item} /><span className="mkc__tag">{labels.cats[marketplaceCategoryKeys.indexOf(item.category)]}</span></div>
                <div className="mkc__body">
                  <h3 className="mkc__t">{item.names[language]}</h3>
                  <p className="mkc__r"><i>★</i>{item.rating.toLocaleString(marketplaceLocale[language])} · {item.reviews.toLocaleString(marketplaceLocale[language])} {labels.rev}</p>
                  <p className="mkc__p"><b>{marketplacePrice(item, currencies[language])}{item.recurring ? labels.mo : ""}</b><small>{labels.acc}</small></p>
                </div>
              </article>
            ))}
          </div>
          <p className="mk__note">O visitante vê a vitrine na língua e na moeda dele. Produtos, preços e avaliações ilustrativos.</p>
        </div>
      </div>
    </section>
  );
}
