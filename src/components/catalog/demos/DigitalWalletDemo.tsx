/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useEffect, useState } from "react";
import { BrandMark } from "../BrandMark";
import { MethodCards } from "../MethodCards";
import { paymentMethods } from "@/lib/catalog/markets";
import { walletExamples } from "@/lib/catalog/wallet-examples";
import { useDemoAutoplay } from "./useDemoAutoplay";

const wallets = paymentMethods.filter((method) => method.type === "carteira");
const walletByName = new Map(wallets.map((wallet) => [wallet.name as string, wallet]));

import { SplitHeading } from "../SplitHeading";

export function DigitalWalletDemo() {
  const [selected, setSelected] = useState(0);
  const [phase, setPhase] = useState(0);
  const example = walletExamples[selected];
  const method = walletByName.get(example.name);
  const advance = useCallback(() => {
    setPhase(0);
    setSelected((value) => (value + 1) % walletExamples.length);
  }, []);
  const demo = useDemoAutoplay<HTMLDivElement>(true, 3700, advance);

  function select(next: number) {
    setSelected(next);
    setPhase(0);
  }

  useEffect(() => {
    const timers = [900, 2000].map((delay, index) => setTimeout(() => setPhase(index + 1), delay));
    return () => timers.forEach(clearTimeout);
  }, [selected]);
  return (
    <section className="demo wlx" aria-labelledby="wlxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Na prática —</p>
            <SplitHeading id="wlxT" lines={["Cada país com a sua carteira.", "Um toque para pagar."]} />
          </div>
          <p className="lede rv">Toque numa carteira e veja a compra como o comprador vê: na moeda dele, confirmando no celular dele. Sem número de cartão, sem formulário.</p>
        </div>
        <div className="wlx__ui rv" id="wlx" ref={demo}>
          <div className="wlx__list" role="tablist" aria-label="Carteiras">
            {walletExamples.map((wallet, index) => {
              const item = walletByName.get(wallet.name);
              return (
                <button key={wallet.name} type="button" role="tab" aria-selected={selected === index} onClick={() => select(index)}>
                  {item && <BrandMark method={item} />}
                  <span><b>{wallet.name}</b><small>{item?.global ? "Todos os países" : wallet.country}</small></span>
                </button>
              );
            })}
          </div>
          <div className="wlx__phone">
            <div className="wlx__screen">
              <div className="wlx__page">
                <span />
                <span />
                <span className="s" />
                <span />
              </div>
              <div className={"wlx__sheet up" + (phase === 2 ? " paid" : "")} id="wlxSheet" key={selected}>
                <div className="wlx__sh-top">
                  <span className="wlx__logo" id="wlxLogo">{method && <BrandMark method={method} />}<b>{example.name}</b></span>
                  <span className="wlx__x">×</span>
                </div>
                <p className="wlx__merchant">
                  <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                  Mentoria High Ticket
                </p>
                <p className="wlx__amount" id="wlxAmt">{example.amount}</p>
                <p className="wlx__where">
                  <img id="wlxFlag" src={"/assets/catalog/flags/" + example.flag + ".svg"} alt="" />
                  <span id="wlxPais">{example.country}</span>
                </p>
                <div className={phase === 1 ? "wlx__bio scan" : "wlx__bio"} id="wlxBio">
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <path d="M20 6a13 13 0 0113 13v3M7 19a13 13 0 017.5-11.8M12 33c1.6-2.5 2.5-6 2.5-10a5.5 5.5 0 0111 0c0 4.5-.8 8.3-2.4 11.4M20 22.5c0 5-1.2 9.2-3.4 12.3M26.6 30c.3-1.5.4-3.4.4-5.6M30 33.5c1.4-3 2-6.3 2-10.5" />
                  </svg>
                  <span id="wlxBioT">{["Confirme no celular", "Confirmando…", "Pago"][phase]}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="wlx__side">
            <p className="dx__k">O que o comprador não faz</p>
            <ul className="wlx__nope">
              <li>Digitar 16 números</li>
              <li>Procurar a validade</li>
              <li>Virar o cartão para o código</li>
              <li>Preencher endereço de cobrança</li>
            </ul>
            <p className="dx__k">O que você ganha</p>
            <ul className="wlx__yes">
              <li>Menos abandono no checkout</li>
              <li>Autenticação do lado do comprador</li>
              <li>O método que o país já usa</li>
            </ul>
          </div>
        </div>
        <p className="fine rv">Simulação. A carteira aparece quando o aparelho e o país do comprador são compatíveis; disponibilidade conforme a tabela de métodos da Mundpay.</p>
        <div className="wlx__all">
          <div className="mgx__blk rv">
            <p className="mgx__h">
              As 37 carteiras do checkout
              <small>toque para ver onde cada uma funciona</small>
            </p>
            <MethodCards methods={wallets} />
          </div>
        </div>
      </div>
    </section>
  );
}
