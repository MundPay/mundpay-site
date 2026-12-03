/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { aiExamples } from "@/lib/catalog/ai-examples";
import { AiMessages, AiSidebar, aiTasks, type AiModel, type AiTask } from "./AiScenario";
import { useDemoAutoplay } from "./useDemoAutoplay";

import { SplitHeading } from "../SplitHeading";

export function AiDemo({ footer }: { footer?: React.ReactNode }) {
  const { sections, details } = useCatalogHomeCopy();
  const localized = sections.aiDemo;
  const examples = details?.ai ?? aiExamples;
  const [task, selectTask] = useState<AiTask>("oferta");
  const [model, selectModel] = useState<AiModel>("gpt");
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const chat = useRef<HTMLDivElement>(null);
  const example = examples[task];
  const gpt = model === "gpt";

  const next = useCallback(() => {
    if (step >= example.tools.length + 3) {
      selectTask(aiTasks[(aiTasks.indexOf(task) + 1) % aiTasks.length]);
      setStep(0);
    } else {
      setStep(step + 1);
    }
  }, [example.tools.length, step, task]);
  const stage = useDemoAutoplay<HTMLDivElement>(!paused, step > example.tools.length + 2 ? 3600 : 1550, next);

  useEffect(() => {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight;
  }, [model, task, step]);

  function start(nextTask: AiTask, nextModel: AiModel) {
    selectTask(nextTask);
    selectModel(nextModel);
    setStep(matchMedia("(prefers-reduced-motion: reduce)").matches ? examples[nextTask].tools.length + 3 : 1);
  }
  return (
    <section className="ai" id="ia" aria-labelledby="aiT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="aiT" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <div className="ai__tasks rv" role="tablist" aria-label={localized.task} id="aiTasks">
          <button role="tab" aria-selected={task === "oferta"} className={task === "oferta" && !paused ? "run" : undefined} style={{ "--dur": "17s" } as CSSProperties} onClick={() => start("oferta", model)}>
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M9 1.5l7 3.8-7 3.8-7-3.8z" />
              <path d="M2 9.2l7 3.8 7-3.8M2 12.9l7 3.8 7-3.8" />
            </svg>
            <span>{localized.launch}</span>
            <i className="arr2">→</i>
            <b className="ai__tbar" />
          </button>
          <button role="tab" aria-selected={task === "vendas"} className={task === "vendas" && !paused ? "run" : undefined} style={{ "--dur": "17s" } as CSSProperties} onClick={() => start("vendas", model)}>
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 15.5h14M4 12.5l3.5-4 3 2.5L15 5" />
            </svg>
            <span>{localized.salesByCountry}</span>
            <i className="arr2">→</i>
            <b className="ai__tbar" />
          </button>
          <button role="tab" aria-selected={task === "local"} className={task === "local" && !paused ? "run" : undefined} style={{ "--dur": "17s" } as CSSProperties} onClick={() => start("local", model)}>
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 4.5h12M3 9h8M3 13.5h5" />
              <path d="M13 11l2 2-2 2" />
            </svg>
            <span>{localized.localFirst}</span>
            <i className="arr2">→</i>
            <b className="ai__tbar" />
          </button>
        </div>
        <div className="ai__bar rv">
          <div className="ai__models" role="tablist" aria-label={localized.assistant} id="aiModels">
            <span className="ai__mink" aria-hidden="true" />
            <button role="tab" aria-selected={model === "gpt"} onClick={() => start(task, "gpt")}>
              <img src="/assets/catalog/brands/openai.svg" alt="" />
              ChatGPT
            </button>
            <button role="tab" aria-selected={model === "claude"} onClick={() => start(task, "claude")}>
              <img src="/assets/catalog/brands/claude.svg" alt="" />
              Claude
            </button>
          </div>
          <div className="ai__ctrl">
            <span className="ai__live">
              <i />{localized.demoLabel}</span>
            <button type="button" id="aiPause" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? localized.resume : localized.pause}</button>
            <button type="button" id="aiReplay" onClick={() => { setPaused(false); start(task, model); }}>{localized.replay}</button>
          </div>
        </div>
        <div className="ai__stage rv" ref={stage}>
          <div className="win" id="aiWin" data-m={model}>
            <div className="win__chrome">
              <i />
              <i />
              <i />
              <span className="win__url">
                <svg viewBox="0 0 10 12" aria-hidden="true">
                  <rect x="1" y="5" width="8" height="6" rx="1.5" />
                  <path d="M3 5V3.5a2 2 0 014 0V5" />
                </svg>
                <span id="aiUrl">{gpt ? "chatgpt.com" : "claude.ai"}</span>
              </span>
              <span className="win__dots">···</span>
            </div>
            <div className="win__body">
              <AiSidebar model={model} task={task} />
              <div className="win__main">
                <div className="win__top">
                  <b id="aiTitle">{gpt ? "ChatGPT" : step >= 2 ? example.title : localized.newConversation}</b>
                  <span className="win__share">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M6 8V1.5M3.5 4L6 1.5 8.5 4M2 7v3.5h8V7" />
                    </svg>{localized.share}</span>
                </div>
                <div className="win__chat" id="aiChat" ref={chat}>
                  <AiMessages task={task} model={model} step={step} />
                </div>
                <div className="win__composer">
                  <div className={step === 1 ? "win__input has" : "win__input"}>
                    <span id="aiTyping">{step === 1 ? example.prompt : ""}</span>
                    <em className="caret" id="aiCaret" />
                    <span className="win__ph" id="aiPh">{gpt ? localized.askAnything : localized.howCanIHelp}</span>
                  </div>
                  <div className="win__tools">
                    <span className="win__plus">+</span>
                    <span className="win__conn">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                      Mundpay
                    </span>
                    <span className="win__model" id="aiModelName">{gpt ? "ChatGPT" : "Sonnet"}</span>
                    <button className={step === 1 ? "win__send ready" : "win__send"} type="button" id="aiSend" aria-label={localized.runDemo} onClick={() => setStep(2)}>
                      <svg viewBox="0 0 12 12">
                        <path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="win__disc" id="aiDisc">{gpt ? localized.chatgptNotice : localized.claudeNotice}</p>
              </div>
            </div>
          </div>
          <aside className="acct" aria-label={localized.changesLabel}>
            <div className="acct__head">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              <div>
                <b>{localized.account}</b>
                <span>{localized.activity}</span>
              </div>
              <i className="acct__live">
                <i />{localized.live}</i>
            </div>
            <ol className="acct__feed" id="acctFeed">
                            {step <= 2 && <li className="acct__empty">{localized.waiting}</li>}
              {example.tools.slice(0, Math.max(0, step - 2)).map(({ name, event: [icon, title, detail] }) => (
                <li className="acct__ev" key={name}>
                  <i>{icon}</i><div><b>{title}</b><span>{detail}</span><em>via {gpt ? "ChatGPT" : "Claude"}</em></div>
                </li>
              ))}
            </ol>
            <div className="acct__perm">
              <p>{localized.permissions}</p>
              <ul>
                <li className="ok">{localized.createProducts}</li>
                <li className="ok">{localized.readSales}</li>
                <li className="ok">{localized.editCheckouts}</li>
                <li className="no">{localized.bankDetails}</li>
              </ul>
            </div>
          </aside>
        </div>
        <p className="fine ai__fine rv">{localized.notice}</p>
      </div>
      {footer}
    </section>
  );
}
