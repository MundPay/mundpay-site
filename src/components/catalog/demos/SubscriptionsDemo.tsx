/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useState, type CSSProperties } from "react";
import { formatMoney } from "./fees";
import { useDemoAutoplay } from "./useDemoAutoplay";

const cycleTypes = {
  m: { label: "por mês", step: 1 }, q: { label: "a cada 3 meses", step: 3 }, y: { label: "por ano", step: 12 },
} as const;
const prices = {
  USD: { m: 47, q: 127, y: 397, fx: 1 }, EUR: { m: 43, q: 117, y: 365, fx: .92 },
  BRL: { m: 247, q: 667, y: 2097, fx: 5.35 }, MXN: { m: 890, q: 2390, y: 7490, fx: 18.9 },
} as const;
type Frequency = keyof typeof cycleTypes;
type Currency = keyof typeof prices;
const sequence = [["m", "USD"], ["y", "EUR"], ["q", "MXN"], ["m", "BRL"]] as const;
const barHeights = [28, 34, 31, 40, 44, 43, 52, 58, 57, 66, 74, 86];
const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function dateAt(month: number, day = 12) {
  const date = new Date(Date.UTC(2026, month, day));
  return date.getUTCDate() + " " + months[date.getUTCMonth()] + (date.getUTCFullYear() > 2026 ? " " + String(date.getUTCFullYear()).slice(2) : "");
}

import { SplitHeading } from "../SplitHeading";

export function SubscriptionsDemo() {
  const [manual, setManual] = useState<[Frequency, Currency] | null>(null);
  const [tick, setTick] = useState(0);
  const [trial, setTrial] = useState(false);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLDivElement>(manual === null, 8800, advance);
  const [frequency, currency] = manual ?? sequence[tick % sequence.length];
  const step = cycleTypes[frequency].step;
  const cycles = [
    ...(trial ? [[dateAt(0), "Teste grátis iniciado", "7 dias, sem cobrança", "trial", "Teste", ""]] : []),
    [dateAt(0, trial ? 19 : 12), "Primeira cobrança", trial ? "Depois do teste" : "Assinatura criada", "ok", "Pagamento confirmado", ""],
    [dateAt(step), "Renovação automática", "Mesmo cartão, sem ação da assinante", "ok", "Pagamento confirmado", ""],
    [dateAt(step * 2), "Renovação recusada", "Saldo insuficiente no cartão", "no", "Pagamento recusado", "is-no"],
    [dateAt(step * 2, 13), "Nova tentativa automática", "24 h depois, com aviso por e-mail", "ok", "Pagamento confirmado", "is-save"],
    [dateAt(step * 3), "Renovação automática", "O acesso nunca foi cortado", "ok", "Pagamento confirmado", ""],
  ];
  return (
    <section className="demo sbx" aria-labelledby="sbxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Na prática —</p>
            <SplitHeading id="sbxT" lines={["Monte o plano.", "Veja os ciclos rodarem."]} />
          </div>
          <p className="lede rv">Escolha a frequência e a moeda. A assinante de Nova York renova sozinha, uma renovação é recusada, a nova tentativa confirma e a receita recorrente sobe no painel.</p>
        </div>
        <div className="sbx__ui rv" id="sbx" ref={demo}>
          <div className="sbx__plan dx__card">
            <p className="dx__k">Novo plano</p>
            <p className="sbx__name">Comunidade Global</p>
            <p className="sbx__lab">Frequência</p>
            <div className="dx__seg" id="sbxFreq" role="tablist">
              <button role="tab" aria-selected={frequency === "m"} onClick={() => setManual(["m", currency])}>Mensal</button>
              <button role="tab" aria-selected={frequency === "q"} onClick={() => setManual(["q", currency])}>Trimestral</button>
              <button role="tab" aria-selected={frequency === "y"} onClick={() => setManual(["y", currency])}>Anual</button>
            </div>
            <p className="sbx__lab">Moeda</p>
            <div className="dx__seg" id="sbxCur" role="tablist">
              <button role="tab" aria-selected={currency === "USD"} onClick={() => setManual([frequency, "USD"])}>US$</button>
              <button role="tab" aria-selected={currency === "EUR"} onClick={() => setManual([frequency, "EUR"])}>€</button>
              <button role="tab" aria-selected={currency === "BRL"} onClick={() => setManual([frequency, "BRL"])}>R$</button>
              <button role="tab" aria-selected={currency === "MXN"} onClick={() => setManual([frequency, "MXN"])}>MX$</button>
            </div>
            <div className="sbx__price">
              <b id="sbxPrice">{formatMoney(prices[currency][frequency], currency, 0)}</b>
              <span id="sbxPer">{cycleTypes[frequency].label}</span>
            </div>
            <label className="sbx__trial">
              <input type="checkbox" id="sbxTrial" checked={trial} onChange={(event) => { setTrial(event.target.checked); setManual([frequency, currency]); }} />
              <span className="sbx__sw" aria-hidden="true" />
              7 dias grátis antes da primeira cobrança
            </label>
            <div className="sbx__who">
              <img src="/assets/catalog/flags/us.svg" alt="" />
              <div>
                <b>Emily Carter</b>
                <small>Nova York · cartão Visa</small>
              </div>
            </div>
          </div>
          <div className="sbx__tl dx__card">
            <div className="sbx__tlHead">
              <p className="dx__k">Ciclos da assinante</p>
              <button type="button" className="dx__again" id="sbxAgain" onClick={() => { setManual(null); setTick(0); }}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M10 6a4 4 0 11-1.2-2.8M10 1.5V4H7.5" />
                </svg>
                Repetir
              </button>
            </div>
                        <ol className="sbx__cycles" id="sbxCycles" aria-live="polite" key={tick + "-" + frequency + "-" + currency + "-" + trial}>
              {cycles.map(([date, title, detail, status, label, modifier], index) => (
                <li className={modifier + " in"} key={index} style={{ "--cycle-delay": index * 180 + "ms" } as CSSProperties}>
                  <span>{date}</span><b>{title}<small>{detail}</small></b><em><span className={"st st--" + status}>{label}</span></em>
                </li>
              ))}
            </ol>
          </div>
          <div className="sbx__mrr dx__card">
            <p className="dx__k">Receita recorrente</p>
            <p className="sbx__mrrV" id="sbxMrr">{formatMoney(48920 * prices[currency].fx, currency, 0)}</p>
            <p className="sbx__mrrD">
              <span className="up">+12,4%</span>
              {" no mês"}
            </p>
                        <div className="sbx__bars" id="sbxBars" aria-hidden="true">
              {barHeights.map((height, index) => <i key={index} style={{ height: height + "%", "--k": index } as CSSProperties} />)}
            </div>
            <dl className="sbx__kpis">
              <div>
                <dt>Assinantes ativos</dt>
                <dd>1.284</dd>
              </div>
              <div>
                <dt>Renovações no mês</dt>
                <dd>412</dd>
              </div>
              <div>
                <dt>Salvas pela nova tentativa</dt>
                <dd>37</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="dx__note rv">Assinante, valores e números ilustrativos.</p>
      </div>
    </section>
  );
}
