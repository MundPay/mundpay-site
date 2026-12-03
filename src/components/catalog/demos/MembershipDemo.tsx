/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { membershipExamples } from "@/lib/catalog/membership-examples";

type Language = keyof typeof membershipExamples;

import { SplitHeading } from "../SplitHeading";

export function MembershipDemo() {
  const [language, setLanguage] = useState<Language>("pt");
  const [selected, setSelected] = useState(2);
  const [progress, setProgress] = useState([100, 100, 46, 0]);
  const [playing, setPlaying] = useState(false);
  const lesson = membershipExamples[language];
  const completion = Math.round(progress.reduce((sum, value) => sum + value, 0) / progress.length);
  const inProgress = playing && progress[selected] < 100;

  useEffect(() => {
    if (!inProgress) return;
    const timer = setInterval(() => setProgress((previous) =>
      previous.map((value, index) => index === selected ? Math.min(100, value + 2) : value)), 160);
    return () => clearInterval(timer);
  }, [inProgress, selected]);
  return (
    <section className="demo mbx" aria-labelledby="mbxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Entre como aluno —</p>
            <SplitHeading id="mbxT" lines={["Pagou às 14:02.", "Às 14:02 estava assistindo."]} />
          </div>
          <p className="lede rv">Clique nos módulos, troque o idioma e veja a área de membros do jeito que o aluno vê: com a marca do produto e na língua dele.</p>
        </div>
        <ol className="mbx__flow rv" id="mbxFlow">
          <li>
            <span>14:02:07</span>
            <b>Pagamento confirmado</b>
          </li>
          <li>
            <span>14:02:08</span>
            <b>E-mail de acesso enviado</b>
          </li>
          <li>
            <span>14:02:08</span>
            <b>Aluno dentro</b>
          </li>
        </ol>
        <div className="mbx__win rv" id="mbx">
          <div className="ck__chrome">
            <i />
            <i />
            <i />
            <span className="ck__url" id="mbxUrl">membros.mentoriahighticket.com/{language}</span>
          </div>
          <div className="mbx__top">
            <span className="mbx__brand">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              Mentoria High Ticket
            </span>
            <div className="dx__seg dx__seg--sm" id="mbxLang" role="tablist" aria-label="Idioma do aluno">
              <button role="tab" aria-selected={language === "pt"} onClick={() => setLanguage("pt")}>PT</button>
              <button role="tab" aria-selected={language === "en"} onClick={() => setLanguage("en")}>EN</button>
              <button role="tab" aria-selected={language === "es"} onClick={() => setLanguage("es")}>ES</button>
            </div>
            <span className="mbx__av" aria-hidden="true">EC</span>
          </div>
          <div className="mbx__body">
            <div className="mbx__player">
              <div className={inProgress ? "mbx__screen playing" : "mbx__screen"}>
                <img src="/assets/catalog/backgrounds/layered-globe.jpg" alt="" loading="lazy" />
                <button type="button" className="mbx__play" id="mbxPlay" aria-label={inProgress ? "Pausar" : "Assistir"} aria-pressed={inProgress} onClick={() => setPlaying(!playing)}>
                  <svg viewBox="0 0 10 10">
                    <path d="M3 1.8v6.4L8.4 5z" />
                  </svg>
                </button>
                <div className="mbx__bar">
                  <i id="mbxProg" style={{ width: progress[selected] + "%" }} />
                </div>
              </div>
              <p className="mbx__k">{lesson.continue}</p>
              <h3 className="mbx__lesson" id="mbxLesson">{lesson.lessons[selected]}</h3>
              <p className="mbx__mod" id="mbxModT">{String(selected + 1).padStart(2, "0")} · {lesson.mods[selected]} · {lesson.lesson} 2 · 12 min</p>
            </div>
            <aside className="mbx__side">
              <p className="mbx__k">
                <span>{lesson.course}</span>
                {" "}
                <b id="mbxPct">{completion}%</b>
              </p>
              <div className="mbx__cbar">
                <i id="mbxCbar" style={{ width: completion + "%" }} />
              </div>
                            <ul className="mbx__mods" id="mbxMods">
                {lesson.mods.map((name, index) => (
                  <li key={index}>
                    <button type="button" aria-current={selected === index ? "true" : undefined}
                      className={(progress[index] === 100 ? "done " : "") + (selected === index ? "on" : "")}
                      onClick={() => { setSelected(index); setPlaying(false); }}>
                      <span className="n">{progress[index] === 100 ? "✓" : String(index + 1).padStart(2, "0")}</span>
                      <span className="t">{name}<small><i style={{ "--p": progress[index] + "%" } as CSSProperties} /></small></span>
                      <span className="p">{progress[index]}%</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mbx__cert">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 13.8L7 21l5-2.6 5 2.6-1.5-7.2" />
                </svg>
                <span>{lesson.cert}</span>
              </p>
            </aside>
          </div>
        </div>
        <p className="dx__note rv">Área de membros, aluna e aulas ilustrativas.</p>
      </div>
    </section>
  );
}
