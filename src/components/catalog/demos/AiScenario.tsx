/* eslint-disable @next/next/no-img-element -- Small fixed-size mock interface logos. */
import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { aiExamples } from "@/lib/catalog/ai-examples";
import { checkoutAmount } from "./CheckoutMethods";

export type AiTask = keyof typeof aiExamples;
export type AiModel = "gpt" | "claude";
export const aiTasks = Object.keys(aiExamples) as AiTask[];

export function AiSidebar({ model, task }: { model: AiModel; task: AiTask }) {
  const { sections, details } = useCatalogHomeCopy();
  const localized = sections.aiScenario;
  const gpt = model === "gpt";
  const labels = gpt ? [localized.newConversation, localized.searchChats, localized.library, localized.projects, "GPTs"] :
    [localized.newConversation, localized.search, localized.conversations, localized.projects, localized.artifacts];
  return (
    <aside className="win__side" id="aiSide">
      <div className="ws__logo">
        {gpt ? <img src="/assets/catalog/brands/openai.svg" alt="ChatGPT" /> : <span className="ws__claude">Claude</span>}
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="2" /><path d="M6 2.5v11" /></svg>
      </div>
      {labels.map((label, index) => (
        <div className="ws__it" key={label}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={["M4 8h8M8 4v8", "M10 10l4 4M11 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0", "M3 4h10v8H3z", "M2 5h4l1 1h7v7H2z", "M2 4h12v7H7l-3 2v-2H2z"][index]} /></svg>{label}
        </div>
      ))}
      <p className="ws__h">{gpt ? localized.recentChats : localized.recent}</p>
      {aiTasks.map((key) => <div className={key === task ? "ws__c on" : "ws__c"} key={key}>{details?.ai[key].title ?? aiExamples[key].title}</div>)}
      <div className="ws__c">{localized.priceCurrency}</div>
      <div className="ws__user"><i>VC</i><span>{localized.you}<small>{gpt ? localized.personalAccount : localized.proPlan}</small></span></div>
    </aside>
  );
}

function AiResult({ task }: { task: AiTask }) {
  const localized = useCatalogHomeCopy().sections.aiScenario;
  if (task === "vendas") {
    return (
      <div className="res msg-a">
        <h4>{localized.salesHeading}</h4>
        <div className="res__bars">
          {[["US", 38], ["PT", 21], ["MX", 17], ["ES", 11], ["CO", 7]].map(([code, value], index) => (
            <div key={code}><span>{code}</span><i style={{ width: Number(value) * 2.4 + "%", animationDelay: index * 90 + "ms" }} /><em>{value}%</em></div>
          ))}
        </div>
        <div className="res__tip">{localized.suggestion}</div>
      </div>
    );
  }

  const offer = task === "oferta";
  const rows = offer ? [
    [localized.price, "US$ 997 · " + checkoutAmount(997, "MX") + " · " + checkoutAmount(997, "PT")],
    ["Checkout", localized.languages], [localized.methods, localized.methodList],
    ["Order bump", localized.workbook],
  ] : [["1º", "OXXO"], ["2º", "SPEI"], ["3º", localized.card], ["4º", "Apple Pay"]];

  return (
    <div className="res msg-a">
      <h4>{offer ? localized.mentorship : localized.mexicoCheckout}</h4>
      <div className="res__tbl">{rows.map(([label, detail]) => <div key={label}><span>{label}</span><b>{detail}</b></div>)}</div>
      {offer && <><p>{localized.paymentLink}</p><div className="res__link"><img src="/assets/catalog/brand/symbol-lime.svg" alt="" /><u>pay.mundpay.com/mentoria-high-ticket</u></div></>}
    </div>
  );
}

export function AiMessages({ task, model, step }: { task: AiTask; model: AiModel; step: number }) {
  const { sections, details } = useCatalogHomeCopy();
  const localized = sections.aiScenario;
  const example = (details?.ai ?? aiExamples)[task];
  const active = Math.max(0, step - 2);
  if (step < 2) return <p className="win__hello">{model === "gpt" ? localized.whereToStart : localized.howToHelp}</p>;

  return (
    <>
      <div className="msg-u">{example.prompt}</div>
      <p className="msg-a">{example.intro}</p>
      {example.tools.slice(0, active).map((tool) => (
        <details className="tool done" key={tool.name}>
          <summary className="tool__h">
            <img src="/assets/catalog/brand/symbol-lime.svg" alt="" /><span className="tool__lbl">Mundpay</span><code>{tool.name}</code><i className="tool__st" />
          </summary>
          <div className="tool__code">{tool.request}</div>
        </details>
      ))}
      {active > example.tools.length && <><p className="msg-a">{example.result}</p><AiResult task={task} /></>}
    </>
  );
}
