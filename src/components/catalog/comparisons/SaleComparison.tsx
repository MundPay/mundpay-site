"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  compareCardSale, comparisonExamplePrice, comparisonPlatforms, comparisonPricePresets, comparisonSlugs,
  comparisonPriceRange, formatCardFee, formatReais, mundpayCardFee, type ComparisonSlug,
} from "@/lib/catalog/comparisons";
import { localizeHref } from "@/lib/site/routes";
import { comparisonPath } from "@/lib/catalog/paths";
import { comparisonCopy } from "@/lib/site/locales/pt-BR/comparison";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";

const { min, max, step } = comparisonPriceRange;

type SaleRowProps = {
  name: string;
  logo: string;
  fee: string;
  net: number;
  bar: number;
  mundpay?: boolean;
  wordmark?: boolean;
};

function SaleRow({ name, logo, fee, net, bar, mundpay, wordmark }: SaleRowProps) {
  const { details, locale } = useCatalogHomeCopy();
  const copy = details?.saleComparison ?? comparisonCopy;
  return (
    <div className={"vsx__row " + (mundpay ? "vsx__row--mp" : "vsx__row--x")}>
      <span className={"vsx__logo flex items-center gap-[9px]" + (wordmark ? " wm" : "")}>
        <Image src={logo} alt="" width={wordmark ? 90 : 26} height={26} />
        <b className={wordmark ? "sr-only" : undefined}>{name}</b>
      </span>
      <span className="vsx__fee">{fee}</span>
      <span className="vsx__bar" aria-hidden="true"><i style={{ width: bar + "%" }} /></span>
      <span className="vsx__net grid content-center justify-items-end">
        <small>{copy.net}</small>
        <b>{formatReais(net, false, locale)}</b>
      </span>
    </div>
  );
}

export function SaleComparison({ slug, home = false }: { slug: ComparisonSlug; home?: boolean }) {
  const { sections, details, locale } = useCatalogHomeCopy();
  const localized = sections.comparison;
  const formatPrice = (amount: number, whole = false) => formatReais(amount, whole, locale);
  const copy = details?.saleComparison ?? comparisonCopy;
  const [selected, setSelected] = useState(slug);
  const platform = comparisonPlatforms[selected];
  const sourceNote = details && selected !== "kiwify"
    ? details.saleComparison[selected === "hotmart" ? "hotmartNote" : "hublaNote"]
    : platform.note;
  const [price, setPrice] = useState(comparisonExamplePrice);
  const [displayPrice, setDisplayPrice] = useState(comparisonExamplePrice);
  const shownPrice = useRef(comparisonExamplePrice);
  const animation = useRef(0);
  const shown = compareCardSale(displayPrice, platform);
  const target = compareCardSale(price, platform);
  const smallest = Math.min(target.mundpayNet, target.platformNet) * .9;
  const largest = Math.max(target.mundpayNet, target.platformNet);

  useEffect(() => () => cancelAnimationFrame(animation.current), []);

  function bar(net: number) {
    return 40 + 60 * (net - smallest) / (largest - smallest || 1);
  }

  function updatePrice(next: number) {
    setPrice(next);
    cancelAnimationFrame(animation.current);

    function show(value: number) {
      shownPrice.current = value;
      setDisplayPrice(value);
    }

    const from = shownPrice.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || from === next) {
      show(next);
      return;
    }

    const start = performance.now();
    function animate(timestamp: number) {
      const progress = Math.min(1, (timestamp - start) / 450);
      show(from + (next - from) * (1 - (1 - progress) ** 3));
      if (progress < 1) animation.current = requestAnimationFrame(animate);
    }
    animation.current = requestAnimationFrame(animate);
  }

  return (
    <section className="vsx border-t border-[var(--b1)] py-[110px] min-[1080px]:py-[150px]" id={home ? "comparativo" : "lado-a-lado"} aria-labelledby="sale-comparison-title">
      <div className="wrap grid gap-10 min-[1080px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] min-[1080px]:items-center min-[1080px]:gap-16">
        <div className="vsx__copy">
          <p className="serif eyebrow rv">— {copy.eyebrow} —</p>
          <SplitHeading id="sale-comparison-title" lines={copy.saleHeading} />
          <p className="lede rv">{copy.saleDescription}</p>
          {home && (
            <div className="vsx__plats rv" role="group" aria-label={localized.compareWith}>
              {comparisonSlugs.map((option) => {
                const item = comparisonPlatforms[option];
                return (
                  <button key={option} type="button" aria-pressed={selected === option} className={item.wordmark ? "wm" : undefined}
                    onClick={() => setSelected(option)}>
                    <Image src={"/assets/catalog/platforms/" + item.logo} width={item.wordmark ? 90 : 26} height={26} alt="" />
                    <span className={item.wordmark ? "sr-only" : undefined}>{item.name}</span>
                  </button>
                );
              })}
            </div>
          )}
          <div className="rv max-w-[460px]">
            <label htmlFor="comparison-price" className="vsx__pl flex items-baseline justify-between">
              {copy.productPrice}<b aria-hidden="true">{formatPrice(displayPrice)}</b>
            </label>
            <input type="range" id="comparison-price" min={min} max={max} step={step} value={price}
              aria-valuetext={formatPrice(price)} style={{ "--p": ((price - min) / (max - min) * 100) + "%" } as CSSProperties}
              onChange={(event) => updatePrice(event.target.valueAsNumber)} />
            <div className="vsx__ticks mt-4 flex flex-wrap gap-1.5">
              {comparisonPricePresets.map((value) => (
                <button key={value} type="button" aria-pressed={price === value} className={price === value ? "on" : undefined}
                  onClick={() => updatePrice(value)}>{formatPrice(value, true)}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="vsx__card rv min-w-0 rounded-[26px] border border-[var(--b2)] p-[26px]">
          <SaleRow name="mundpay" logo="/assets/catalog/brand/symbol-lime.svg" fee={formatCardFee(mundpayCardFee, locale)}
            mundpay net={shown.mundpayNet} bar={bar(target.mundpayNet)} />
          <SaleRow name={platform.name} logo={"/assets/catalog/platforms/" + platform.logo} fee={formatCardFee(platform, locale)}
            wordmark={platform.wordmark} net={shown.platformNet} bar={bar(target.platformNet)} />
          <div className="vsx__hero grid gap-0.5 pb-[18px] pt-[22px]">
            <span>{copy.hundredSales}</span>
            <b>+ {formatPrice(shown.delta * 100)}</b>
            <small><span>+ {formatPrice(shown.delta)}</span> {copy.perSale}</small>
          </div>
          <span role="status" className="sr-only">{copy.hundredSales} + {formatPrice(target.delta * 100)}. + {formatPrice(target.delta)} {copy.perSale}.</span>
          <div className="vsx__plus flex items-center gap-3.5 rounded-2xl border border-[var(--b1)] p-4">
            <span className="vsx__ring relative grid size-[62px] shrink-0 place-items-center rounded-full"><b>97%</b></span>
            <p><b>{copy.recoveryTitle}</b>{" "}{copy.recovery}</p>
          </div>
          <div className="mb-3.5 mt-[18px] flex flex-wrap gap-2">
            <a className="btn btn--lima btn--sm" href={home ? localizeHref("/performance", locale) : "#performance"}><span>{copy.performanceCta}</span><Arrow /></a>
            {home && <a className="btn btn--ghost btn--sm" href={localizeHref(comparisonPath(selected), locale)}>Mundpay × {platform.name}</a>}
          </div>
          <p className="fine">{copy.feesNote} {platform.citation}.{sourceNote ? " " + sourceNote : ""}</p>
        </div>
      </div>
    </section>
  );
}
