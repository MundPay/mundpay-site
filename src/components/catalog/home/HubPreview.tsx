"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Image from "next/image";
import { Fragment, useCallback, useEffect, useState } from "react";
import type { HubFeature } from "@/lib/site/locales/pt-BR/featureHub";
import { useDemoAutoplay, useDemoVisibility } from "../demos/useDemoAutoplay";

const checkouts = [
  ["br", "Comprar agora", "R$ 497,00"], ["us", "Buy now", "$97.00"], ["mx", "Comprar ahora", "MX$1,790"],
  ["fr", "Acheter", "89,00 €"], ["jp", "今すぐ購入", "¥14,300"], ["ae", "إتمام الشراء", "AED 359"],
];

function CheckoutPreview() {
  const localized = useCatalogHomeCopy().sections.hubPreview;
  const [market, setMarket] = useState(0);
  const advance = useCallback(() => setMarket((value) => (value + 1) % checkouts.length), []);
  const ref = useDemoAutoplay<HTMLDivElement>(true, 420, advance);
  const [country, button, price] = checkouts[market];

  return (
    <div className="sc-card" ref={ref}>
      <div className="sc-row"><span><Image className="sc-flag inline-block" src={"/assets/catalog/flags/" + country + ".svg"} width={18} height={13} alt="" />{localized.product}</span><b>{price}</b></div>
      <div className="sc-btn sc-fade" key={country}>{button}</div>
      <div className="sc-row mt-2 justify-start! gap-1.5"><span className="sc-pill on">&lt; 1 s</span><span className="sc-pill">{localized.languages}</span><span className="sc-pill">{localized.currencies}</span></div>
    </div>
  );
}

function RoutePreview({ steps, description, complete }: { steps: [string, string, string?][]; description: string; complete?: boolean }) {
  return (
    <>
      <div className="hub-route flex items-center gap-1.5">
        {steps.map(([title, value, style], index) => (
          <Fragment key={title}>
            {index > 0 && <div className={"sc-link" + (style ? " flow" : "")}><i /></div>}
            <div className={"sc-node " + (style ?? "")}>{title}<b>{value}</b></div>
          </Fragment>
        ))}
      </div>
      <p className="mt-4 text-center"><span className={"sc-pill" + (complete ? " on" : "")}>{complete ? description : "…"}</span></p>
    </>
  );
}

const cues: Record<HubFeature, number[]> = {
  checkout: [],
  routing: [120, 380, 640, 1160, 1280, 1540, 1800],
  retry: [250, 900, 1700],
  upsell: [700, 1700],
  funnel: [200, 720, 1240, 1760],
  marketplace: [...Array.from({ length: "mentoría high ticket".length }, (_, index) => 45 * (index + 1)), 1150, 1850],
  subscriptions: [...Array.from({ length: 35 }, (_, index) => 100 + index * 40), 1500],
  affiliates: [200, 450, 700],
  members: [300, 600, 850, 1100, 1350],
  reports: [230, 460, 690, 920, 1150, 1380, 1680],
  ai: [250, 1050, 1750],
};

export function HubPreview({ feature }: { feature: HubFeature }) {
  const localized = useCatalogHomeCopy().sections.hubPreview;
  const { ref, visible } = useDemoVisibility<HTMLDivElement>(.15, true);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const steps = cues[feature];
    if (!visible || !steps.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(() => setElapsed(steps[steps.length - 1]), 0);
      return () => clearTimeout(timer);
    }
    const timers = steps.map((step) => setTimeout(() => setElapsed(step), step));
    return () => timers.forEach(clearTimeout);
  }, [feature, visible]);

  let scene;
  switch (feature) {
    case "checkout":
      scene = <CheckoutPreview />;
      break;
    case "routing": {
      const alternate = elapsed >= 1160;
      const providers = alternate ? ["B", "C", "A"] : ["C", "A", "B"];
      const milestones = alternate ? [1280, 1540, 1800] : [120, 380, 640];
      scene = <>
        <div className="sc-row"><span>{localized.operation}</span><b>{alternate ? "High ticket" : localized.launch}</b></div>
        <RoutePreview steps={providers.map((provider, index) => [index + 1 + localized.routeOrdinal, (localized.acquirer + " ") + provider, elapsed >= milestones[index] ? "on" : ""])}
          complete={elapsed >= 1800} description={localized.specialistFlow} />
      </>;
      break;
    }
    case "retry":
      scene = <RoutePreview steps={[
        [localized.payment, "US$ 497"], [localized.acquirerA, elapsed >= 900 ? localized.declined : "…", elapsed >= 900 ? "bad" : ""],
        [localized.acquirerB, elapsed >= 1700 ? localized.approved : "…", elapsed >= 1700 ? "on" : ""],
      ]} complete={elapsed >= 1700} description={localized.retrySuccess} />;
      break;
    case "upsell":
      scene = <div className="sc-card">
        <div className="sc-row"><span>{localized.product}</span><b>US$ 2.497</b></div>
        <div className="sc-row rounded-[10px] border border-dashed border-[var(--l40)] px-2.5!"><span>{elapsed >= 700 ? "✓" : "☐"}{localized.workbook}</span><b>+ US$ 97</b></div>
        <div className="sc-row"><span>Total</span><b>{elapsed >= 700 ? "US$ 2.594" : "US$ 2.497"}</b></div>
        <div className={"sc-btn" + (elapsed < 1700 ? " sc-btn--waiting" : "")}>{elapsed < 1700 ? "Upsell: Comunidade 12 meses · 1 clique" : localized.oneClick}</div>
      </div>;
      break;
    case "funnel":
      scene = <RoutePreview steps={[[localized.visits, "18.400"], ["Checkout", "2.246"], [localized.approved, "1.078"], ["Upsell", "334"]].map(([label, value], index) =>
        [label, value, elapsed >= cues.funnel[index] ? "on" : ""])} complete={elapsed >= 1760} description={localized.biggestDropOff} />;
      break;
    case "marketplace":
      scene = <>
        <div className="sc-card bg-[#f3f5ef]! text-[#202124]">
          <div className="rounded-full border border-[#dfe1e5] bg-white px-3.5 py-2">⌕　{"mentoría high ticket".slice(0, elapsed / 45)}</div>
          <div className={"mt-3 transition-opacity" + (elapsed < 1150 ? " opacity-0" : "")}><small>mundpay.com › es › marketplace</small><p className="text-base text-[#1a0dab]">Mentoría High Ticket en español | Mundpay</p><small className="text-[#a36400]">★★★★★</small> <small>4,9 · MX$47,190</small></div>
        </div>
        <p className="mt-2.5 text-center"><span className={"sc-pill" + (elapsed >= 1850 ? " on" : "")}>{elapsed >= 1850 ? localized.citedBy : "…"}</span></p>
      </>;
      break;
    case "subscriptions":
      scene = <>
        <div className="sc-row"><span>{localized.recurringRevenue}</span><b className="text-[22px]">US$ {Math.round(48920 * (1 - (1 - Math.min(1, elapsed / 1500)) ** 3)).toLocaleString("pt-BR")}</b></div>
        <div className="sc-cols">{[28, 34, 31, 40, 44, 43, 52, 58, 57, 66, 74, 86].map((height, index) => <i key={index} style={{ height: (elapsed >= 100 + index * 70 ? height : 0) + "%" }} />)}</div>
        <p className="mt-2.5"><span className={"sc-pill" + (elapsed >= 1500 ? " on" : "")}>{localized.renewal}</span></p>
      </>;
      break;
    case "affiliates":
      scene = <>
        <div className="sc-row"><span>{localized.oneSale}</span><b className="text-[22px]">US$ 997</b></div>
        <div className="my-2 flex h-[34px] gap-[3px]">
          {[[60, "var(--lima)"], [15, "var(--oliva)"], [25, "#4f86d8"]].map(([width, color], index) => (
            <i className="rounded-md transition-[width] duration-[900ms] motion-reduce:transition-none" key={color}
              style={{ width: (elapsed >= cues.affiliates[index] ? width : 0) + "%", background: String(color) }} />
          ))}
        </div>
        <div className="sc-row"><span>{localized.producerSplit}</span><b>US$ 598,20</b></div>
        <div className="sc-row"><span>{localized.coproducerSplit}</span><b>US$ 149,55</b></div>
        <div className="sc-row"><span>{localized.affiliateSplit}</span><b>US$ 249,25</b></div>
      </>;
      break;
    case "members":
      scene = <>
        <span className={"sc-pill" + (elapsed >= 300 ? " on" : "")}>{elapsed >= 300 ? localized.accessGranted : "…"}</span>
        {["01 · Posicionamento", localized.moduleTwo, localized.moduleThree, "04 · Escala"].map((name, index) =>
          <Fragment key={name}><div className="sc-row"><span>{name}</span></div><div className="sc-bar"><i style={{ width: (elapsed >= cues.members[index + 1] ? [100, 100, 46, 0][index] : 0) + "%" }} /></div></Fragment>)}
      </>;
      break;
    case "reports":
      scene = <>
        <div className="sc-grid">{[[localized.revenue, "US$ 184 mil"], [localized.approval, "97%"], ["Marketplace", "US$ 31 mil"],
          [localized.sales, "1.284"], [localized.countries, "23"], [localized.orderValue, "US$ 143"]].map(([name, value], index) =>
          <div className={"sc-tile" + (elapsed >= cues.reports[index] ? " on" : "")} key={name}><small>{name}</small><b>{value}</b></div>)}</div>
        <p className="mt-3"><span className={"sc-pill" + (elapsed >= 1680 ? " on" : "")}>{elapsed >= 1680 ? localized.scheduled : "…"}</span></p>
      </>;
      break;
    case "ai":
      scene = <div className="grid gap-2.5"><p className={"sc-bub me" + (elapsed >= 250 ? " on" : "")}>{localized.aiRequest}</p>
        <span className={"sc-tool" + (elapsed >= 1050 ? " on" : "")}>create_checkout ✓ · add_payment_methods ✓</span>
        <p className={"sc-bub" + (elapsed >= 1750 ? " on" : "")}>{localized.aiResponse}</p></div>;
      break;
  }
  return <div className="sc" ref={ref} aria-hidden="true">{scene}</div>;
}
