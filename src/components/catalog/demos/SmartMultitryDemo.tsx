/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { multitryExamples } from "@/lib/catalog/multitry-examples";

type Scenario = keyof typeof multitryExamples;
const titles = { idle: "aguardando", busy: "analisando", no: "recusada", ok: "aprovada", skip: "não precisou" };

import { SplitHeading } from "../SplitHeading";

export function SmartMultitryDemo() {
  const [scenario, setScenario] = useState<Scenario>("us");
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(0);
  const demo = useRef<HTMLDivElement>(null);
  const { card, steps } = multitryExamples[scenario];

  function start(next: Scenario) {
    setScenario(next);
    setStage(0);
    setRun((value) => value + 1);
  }

  useEffect(() => {
    if (run) return;
    const element = demo.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun(1);
        observer.disconnect();
      }
    }, { threshold: .4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [run]);

  useEffect(() => {
    if (!run) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const times = steps.flatMap(([status], index) => status === "skip" ? [] : [index * 1550 + 450, (index + 1) * 1550]);
    const timers = times.map((time, index) => setTimeout(() => setStage(index + 1), reduced ? index * 20 : time));
    return () => timers.forEach(clearTimeout);
  }, [run, steps]);

  function status(index: number) {
    return stage < index * 2 + 1 ? (steps[index][0] === "skip" && stage >= index * 2 ? "skip" : "idle") :
      stage === index * 2 + 1 ? "busy" : steps[index][0];
  }

  function flow(index: number) {
    const state = status(index);
    return "net__flow" + (state === "busy" ? " run" : state === "no" || state === "ok" ? " " + state : "");
  }

  const success = steps.some(([value], index) => value === "ok" && status(index) === "ok");
  return (
    <section className="multi" id="multitry" aria-labelledby="multiT">
      <div className="wrap multi__grid">
        <div className="multi__copy">
          <p className="serif eyebrow rv">— Smart Multitry —</p>
          <SplitHeading id="multiT" lines={["Um cartão recusado.", "Uma venda salva."]} />
          <p className="lede rv">Quando um banco recusa o cartão, a Mundpay reprocessa a transação em outra adquirente em milissegundos, antes de o comprador desistir. E o antifraude com IA separa o golpista do cliente legítimo, para você não perder venda boa por excesso de cuidado.</p>
          <div className="chips rv" role="tablist" id="scen">
            <button role="tab" aria-selected={scenario === "us"} onClick={() => start("us")}>
              <img src="/assets/catalog/flags/us.svg" alt="" />
              Cartão nos EUA
            </button>
            <button role="tab" aria-selected={scenario === "mx"} onClick={() => start("mx")}>
              <img src="/assets/catalog/flags/mx.svg" alt="" />
              Cartão no México
            </button>
            <button role="tab" aria-selected={scenario === "pt"} onClick={() => start("pt")}>
              <img src="/assets/catalog/flags/pt.svg" alt="" />
              Cartão em Portugal
            </button>
          </div>
        </div>
        <div className="net rv" id="net" ref={demo}>
          <div className="net__head">
            <span>
              {"transação "}
              <b id="txId">tx_8f3a21</b>
            </span>
            <button type="button" id="runMulti" onClick={() => start(scenario)}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M10 6a4 4 0 11-1.2-2.8M10 1.5V4H7.5" />
              </svg>
              Rodar de novo
            </button>
          </div>
          <div className="net__map">
            <svg className="net__svg" viewBox="0 0 520 260" aria-hidden="true">
              <path className="net__p" id="np0" d="M110 130 C 220 130, 250 50, 380 50" />
              <path className="net__p" id="np1" d="M110 130 C 220 130, 250 130, 380 130" />
              <path className="net__p" id="np2" d="M110 130 C 220 130, 250 210, 380 210" />
              <path className={flow(0)} id="nf0" d="M110 130 C 220 130, 250 50, 380 50" />
              <path className={flow(1)} id="nf1" d="M110 130 C 220 130, 250 130, 380 130" />
              <path className={flow(2)} id="nf2" d="M110 130 C 220 130, 250 210, 380 210" />
            </svg>
            <div className="node node--src" style={{"--x":"21%","--y":"50%"} as CSSProperties}>
              <span className="node__ic">
                <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              </span>
              <b>Checkout</b>
              <i id="netCard">{card}</i>
            </div>
            <div className={"node node--acq " + status(0)} style={{"--x":"79%","--y":"19%"} as CSSProperties}>
              <span className="node__dot" />
              <b>Adquirente A</b>
              <i>{titles[status(0)]}</i>
            </div>
            <div className={"node node--acq " + status(1)} style={{"--x":"79%","--y":"50%"} as CSSProperties}>
              <span className="node__dot" />
              <b>Adquirente B</b>
              <i>{titles[status(1)]}</i>
            </div>
            <div className={"node node--acq " + status(2)} style={{"--x":"79%","--y":"81%"} as CSSProperties}>
              <span className="node__dot" />
              <b>Adquirente C</b>
              <i>{titles[status(2)]}</i>
            </div>
          </div>
                    <ol className="net__log" id="netLog" aria-live="polite">
            <li><span className="t">+0ms</span>checkout · {card}</li>
            {steps.map(([state, detail], index) => {
              const progress = status(index);
              if (progress === "idle" || progress === "skip") return null;
              return (
                <li key={index}>
                  <span className="t">+{200 + (index + 1) * 250}ms</span>
                  {progress === "busy" ? <>adquirente {"ABC"[index]} · enviando</> :
                    <><span className={state === "ok" ? "k" : "e"}>{detail}</span>{state === "ok" ? " · acesso liberado" : " → reprocessando"}</>}
                </li>
              );
            })}
          </ol>
          <div className={success ? "net__res ok" : "net__res"} id="netRes">
            <span>Resultado</span>
            <b id="netResT">{success ? "Venda salva em " + (scenario === "us" ? "0,95 s" : "0,70 s") : run ? "processando…" : "aguardando"}</b>
          </div>
          <p className="net__fine">Simulação ilustrativa. Nenhuma transação real é feita.</p>
        </div>
      </div>
    </section>
  );
}
