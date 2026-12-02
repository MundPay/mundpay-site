"use client";

import { useCallback, useState, type CSSProperties } from "react";
import { Fragment } from "react";
import { funnelExamples } from "@/lib/catalog/funnel-examples";
import { FunnelGraph } from "./FunnelGraph";
import { useDemoAutoplay } from "./useDemoAutoplay";
import { formatMoney } from "./fees";

type Example = keyof typeof funnelExamples;
const examples = Object.keys(funnelExamples) as Example[];

import { SplitHeading } from "../SplitHeading";

export function SalesFunnelDemo() {
  const [current, setCurrent] = useState<Example>("perpetuo");
  const [picked, setPicked] = useState(false);
  const advance = useCallback(() => setCurrent((value) => examples[(examples.indexOf(value) + 1) % examples.length]), []);
  const demo = useDemoAutoplay<HTMLDivElement>(!picked, 7900, advance);
  const funnel = funnelExamples[current];
  const traffic = funnel.nodes[0].count;
  const sales = funnel.nodes.reduce((total, node) => total + (node.sale ? node.count : 0), 0);
  const revenue = funnel.nodes.reduce((total, node) => total + ("price" in node ? node.price * node.count : 0), 0);
  const drops = funnel.bars.map(([, value], index) => index === 0 ? 0 : 1 - value / funnel.bars[index - 1][1]);
  let worst = 1;
  for (let index = 2; index < drops.length; index++) if (drops[index] > drops[worst]) worst = index;
  return (
    <section className="fv" id="funis" aria-labelledby="fvT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Funil de vendas —</p>
            <SplitHeading id="fvT" lines={["Do clique ao upsell.", "Um funil, um painel."]} />
          </div>
          <p className="lede rv">Página, checkout, upsell, downsell e obrigado conectados em um lugar só. Você vê quanto passa em cada etapa, onde vaza e quanto cada passo põe no caixa.</p>
        </div>
        <div className="fv__ui rv" id="fv" ref={demo}>
          <div className="fv__top">
            <div className="fv__tpl" role="tablist" aria-label="Modelos de funil" id="fvTpl">
              <button role="tab" aria-selected={current === "perpetuo"} onClick={() => { setPicked(true); setCurrent("perpetuo"); }}>Perpétuo</button>
              <button role="tab" aria-selected={current === "global"} onClick={() => { setPicked(true); setCurrent("global"); }}>Global · 3 idiomas</button>
              <button role="tab" aria-selected={current === "lancamento"} onClick={() => { setPicked(true); setCurrent("lancamento"); }}>Lançamento</button>
              <button role="tab" aria-selected={current === "ht"} onClick={() => { setPicked(true); setCurrent("ht"); }}>High ticket com aplicação</button>
            </div>
            <span className="fv__live">
              <i />
              ao vivo · simulação
            </span>
          </div>
          <dl className="fv__kpis">
            <div>
              <dt>Visitas</dt>
              <dd id="fvK0">{traffic.toLocaleString("pt-BR")}</dd>
            </div>
            <div>
              <dt>Vendas</dt>
              <dd id="fvK1">{sales.toLocaleString("pt-BR")}</dd>
            </div>
            <div>
              <dt>Receita</dt>
              <dd id="fvK2">{formatMoney(revenue, "USD", 0)}</dd>
            </div>
            <div>
              <dt>Receita por visita</dt>
              <dd id="fvK3">{formatMoney(revenue / traffic, "USD")}</dd>
            </div>
          </dl>
          <FunnelGraph funnel={funnel} key={current} />
          <div className="fv__leak">
            <div className="fv__leak-h">
              <b>Onde o funil vaza</b>
              <span>Da visita ao pagamento aprovado</span>
            </div>
                        <ol className="fv__bars" id="fvBars">
              {funnel.bars.map(([label, value], index) => {
                const fraction = value / traffic * 100;
                const compact = fraction < 16;
                return (
                  <li className={index === worst ? "worst" : undefined} key={label}>
                    <span>{label}</span>
                    <div className="fv__bar">
                      <i style={{ width: Math.max(.6, fraction) + "%", "--d": index * .08 + "s" } as CSSProperties} />
                      <b className={compact ? "out" : undefined} style={compact ? { left: "calc(" + fraction + "% + 8px)" } : undefined}>
                        {value.toLocaleString("pt-BR")} · {fraction.toLocaleString("pt-BR", { maximumFractionDigits: fraction < 10 ? 1 : 0 })}%
                      </b>
                    </div>
                    <em className={index === 0 ? "zero" : undefined}>{index === 0 ? "entrada" : "sai " + Math.round(drops[index] * 100) + "%"}</em>
                  </li>
                );
              })}
            </ol>
                        <p className="fv__insight" id="fvInsight">
              {funnel.insight.map((part, index) => index % 2 ? <b key={index}>{part}</b> : <Fragment key={index}>{part}</Fragment>)}
            </p>
          </div>
        </div>
        <p className="fine rv">Modelos e números ilustrativos. Upsell e downsell em 1 clique, sem o comprador digitar o cartão de novo.</p>
      </div>
    </section>
  );
}
