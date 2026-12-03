/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useCallback, useState } from "react";
import { useDemoAutoplay } from "./useDemoAutoplay";

import { SplitHeading } from "../SplitHeading";

export function SellerCarousel() {
  const localized = useCatalogHomeCopy().sections.sellers;
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const advance = useCallback(() => {
    if (window.matchMedia("(min-width: 1080px)").matches) setCurrent((value) => (value + 1) % 8);
  }, []);
  const track = useDemoAutoplay<HTMLDivElement>(!hovered, 3600, advance);

  function select(next: number) {
    const index = (next + 8) % 8;
    setCurrent(index);
    const item = track.current?.children[index] as HTMLElement | undefined;
    if (item && track.current && !window.matchMedia("(min-width: 1080px)").matches) {
      track.current.scrollTo({
        left: item.offsetLeft - (track.current.clientWidth - item.clientWidth) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }
  return (
    <section className="sellers" id="sellers" aria-labelledby="slT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="slT" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
      </div>
      <div className="sl rv" id="sl" ref={track} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <a className={current === 0 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/euvictaao" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(0); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/victao.jpg" alt="Victão" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">01</span>
            <b>Victão</b>
            <i>{localized.sevenFigures}</i>
            <em>@euvictaao ↗</em>
          </div>
        </a>
        <a className={current === 1 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/soufilipesantana" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(1); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/filipe-santana.jpg" alt="Filipe Santana" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">02</span>
            <b>Filipe Santana</b>
            <i>{localized.eightFigures}</i>
            <em>@soufilipesantana ↗</em>
          </div>
        </a>
        <a className={current === 2 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/leandroreisofc" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(2); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/leandro-ads.jpg" alt="Leandro Ads" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">03</span>
            <b>Leandro Ads</b>
            <i>{localized.sevenFigures}</i>
            <em>@leandroreisofc ↗</em>
          </div>
        </a>
        <a className={current === 3 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/brandaooads" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(3); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/joao-brandao.jpg" alt="João Brandão" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">04</span>
            <b>João Brandão</b>
            <i>{localized.nutraceuticals}</i>
            <em>@brandaooads ↗</em>
          </div>
        </a>
        <a className={current === 4 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/matheus.track" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(4); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/matheus-wanzeller.jpg" alt="Matheus Wanzeller" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">05</span>
            <b>Matheus Wanzeller</b>
            <i>{localized.tracking}</i>
            <em>@matheus.track ↗</em>
          </div>
        </a>
        <a className={current === 5 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/monza.v" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(5); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/moises-vinicius.jpg" alt="Moisés Vinícius" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">06</span>
            <b>Moisés Vinícius</b>
            <i>{localized.sevenFigures}</i>
            <em>@monza.v ↗</em>
          </div>
        </a>
        <a className={current === 6 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/_brunilopees" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(6); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/bruno-lopes.jpg" alt="Bruno Lopes" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">07</span>
            <b>Bruno Lopes</b>
            <i>{localized.globalCreator}</i>
            <em>@_brunilopees ↗</em>
          </div>
        </a>
        <a className={current === 7 ? "sl__c is-on" : "sl__c"} href="https://instagram.com/eusoudeividleonardi" onMouseEnter={() => { if (window.matchMedia("(min-width: 1080px)").matches) setCurrent(7); }} target="_blank" rel="noopener">
          <img src="/assets/catalog/sellers/deivid-leonardi.jpg" alt="Deivid Leonardi" loading="lazy" />
          <div className="sl__t">
            <span className="sl__n">08</span>
            <b>Deivid Leonardi</b>
            <i>{localized.globalCreator}</i>
            <em>@eusoudeividleonardi ↗</em>
          </div>
        </a>
      </div>
      <div className="wrap sl__foot rv">
        <div className="sl__nav">
          <button type="button" id="slPrev" aria-label={localized.previous} onClick={() => select(current - 1)}>←</button>
          <span>
            <b id="slNow">{String(current + 1).padStart(2, "0")}</b>
            {" / 08"}
          </span>
          <button type="button" id="slNext" aria-label={localized.next} onClick={() => select(current + 1)}>→</button>
        </div>
        <div className="people__tick" aria-hidden="true">
          <span className="toast__ic">
            <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
          </span>
          <div>
            <p>{localized.saleApproved}</p>
            <small id="tokyoD">JP · ¥367,059</small>
          </div>
          <em>{localized.now}</em>
        </div>
      </div>
    </section>
  );
}
