"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { apiExamples } from "@/lib/catalog/api-examples";

type Language = keyof typeof apiExamples;

const response = JSON.stringify({
  id: "ch_3Qx81mPd", status: "pending", amount: 4700, currency: "EUR", country: "PT",
  checkout_url: "https://pay.mundpay.com/c/3Qx81mPd", payment_methods: ["mb_way", "card"],
  metadata: { app_user_id: "usr_8841" },
}, null, 2);
const events = [
  ["payment.created", "pagamento gerado · € 47,00"],
  ["payment.approved", "aprovado · MB WAY · Portugal"],
  ["payout.scheduled", "saque em D+3 · € 42,85"],
];

function highlighted(source: string) {
  return source.split(/("[^"\n]*"|'[^'\n]*'|\b\d+\b|\b(?:import|from|const|new|await|curl)\b)/g).map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    const style = /^["']/.test(part) ? "s" : /^\d/.test(part) ? "n" : "k";
    return <span className={style} key={index}>{part}</span>;
  });
}

import { SplitHeading } from "../SplitHeading";

export function DeveloperDemo() {
  const [language, setLanguage] = useState<Language>("curl");
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(0);
  const [typed, setTyped] = useState<number | null>(null);
  const code = apiExamples[language];
  const demo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = demo.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun((value) => value || 1);
        observer.disconnect();
      }
    }, { threshold: .3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = run === 1 && !reduced ? 300 + Math.ceil(code.length / 3) * 12 + 500 : 0;
    const timers = [420, 1300, 2200, 3100].map((delay, index) => setTimeout(() => setStage(index + 1), reduced ? index * 15 : start + delay));
    if (start) {
      timers.push(setTimeout(() => setTyped(0), 0));
      for (let index = 0; index < code.length; index += 3) {
        const length = index + 3;
        timers.push(setTimeout(() => setTyped(length >= code.length ? null : length), 300 + index * 4));
      }
    }
    return () => timers.forEach(clearTimeout);
  }, [code, run]);

  function execute() {
    setStage(0);
    setTyped(null);
    setRun((value) => value + 1);
  }
  return (
    <section className="api" id="api" aria-labelledby="apiT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— API para desenvolvedores —</p>
            <SplitHeading id="apiT" lines={["Integre seu SaaS e seu app.", "Em uma tarde."]} />
          </div>
          <p className="lede rv">API REST, webhooks assinados e sandbox completo. Crie cobranças, assinaturas e checkouts de dentro do seu produto e receba cada evento em tempo real, em qualquer moeda.</p>
        </div>
        <div className="api__ui rv" id="apiUi" ref={demo}>
          <div className="api__ed">
            <div className="api__bar">
              <span className="api__dots">
                <i />
                <i />
                <i />
              </span>
              <div className="api__tabs" role="tablist" aria-label="Linguagem" id="apiTabs">
                <button role="tab" aria-selected={language === "curl"} onClick={() => { setLanguage("curl"); execute(); }}>cURL</button>
                <button role="tab" aria-selected={language === "node"} onClick={() => { setLanguage("node"); execute(); }}>Node.js</button>
                <button role="tab" aria-selected={language === "py"} onClick={() => { setLanguage("py"); execute(); }}>Python</button>
              </div>
              <span className="api__env">
                <i />
                sandbox
              </span>
            </div>
            <pre className="api__code" id="apiCode" aria-label="Exemplo de código">{typed === null ? highlighted(code) : <>{code.slice(0, typed)}<span className="api__caret" /></>}</pre>
            <div className="api__run">
              <span className="api__ep">
                <b>POST</b>
                {" /v1/charges"}
              </span>
              <button type="button" id="apiRun" className={run && !stage ? "press" : undefined} onClick={execute}>
                {"Executar "}
                <svg viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2.5 1.5l6 3.5-6 3.5z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="api__side">
            <div className="api__res">
              <div className="api__res-h">
                <span id="apiStatus" className={stage ? "api__st ok" : "api__st"}>{stage ? "201 Created" : run ? "enviando…" : "aguardando"}</span>
                <span id="apiMs">{stage ? "184 ms" : ""}</span>
              </div>
              <pre className="api__json" id="apiJson">{stage ? highlighted(response) : ""}</pre>
            </div>
            <div className="api__hooks">
              <div className="api__res-h">
                <b>Webhooks</b>
                <span>https://seuapp.com/mundpay/webhook</span>
              </div>
                            <ol className="api__log" id="apiLog" aria-live="polite">
                {events.slice(0, Math.max(0, stage - 1)).map(([event, detail], index) => (
                  <li key={event}><time>14:02:0{index + 6}</time><b>{event}</b><em>200 OK</em><small>{detail} · assinatura HMAC ✓</small></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <div className="api__feats">
          <div className="rv">
            <b>REST + JSON</b>
            <span>Cobranças, assinaturas, clientes, reembolsos e saques.</span>
          </div>
          <div className="rv">
            <b>Webhooks assinados</b>
            <span>HMAC SHA-256 em cada evento, com nova tentativa automática.</span>
          </div>
          <div className="rv">
            <b>Sandbox completo</b>
            <span>Teste qualquer país, moeda e método sem dinheiro de verdade.</span>
          </div>
          <div className="rv">
            <b>SDKs e MCP</b>
            <span>Node.js, Python e PHP. E um servidor MCP para a sua IA operar a conta.</span>
          </div>
        </div>
        <p className="fine rv">
          {"Endpoints, chaves e respostas ilustrativos. "}
          <a href="https://api.whatsapp.com/send/?phone=%2B5521988294968&text&type=phone_number&app_absent=0">Pedir acesso à documentação →</a>
        </p>
      </div>
    </section>
  );
}
