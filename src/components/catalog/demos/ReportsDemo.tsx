"use client";

import { useCallback, useState } from "react";
import { ReportCard } from "./ReportCard";
import { reportActions, reportMetrics, reportTemplates, type ReportMetricKey } from "./reportMetrics";
import { useDemoAutoplay } from "./useDemoAutoplay";

const groups = ["Vendas", "Global", "Crescimento"] as const;
const metrics = Object.keys(reportMetrics) as ReportMetricKey[];
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

import { SplitHeading } from "../SplitHeading";

export function ReportsDemo() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ReportMetricKey[]>([]);
  const [touched, setTouched] = useState(false);
  const [period, setPeriod] = useState(30);
  const [mail, setMail] = useState(false);
  const [saved, setSaved] = useState(false);
  const advance = useCallback(() => {
    setSelected(reportTemplates.overview);
    setTouched(true);
  }, []);
  const stage = useDemoAutoplay<HTMLDivElement>(!touched, 2400, advance);

  function toggle(key: ReportMetricKey) {
    setTouched(true);
    setSaved(false);
    setSelected((previous) => previous.includes(key) ? previous.filter((item) => item !== key) : [...previous, key]);
  }
  return (
    <section className="rp" id="relatorios" aria-labelledby="rpT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Relatórios —</p>
            <SplitHeading id="rpT" lines={["Escolha o dado.", "O painel se monta sozinho."]} />
          </div>
          <p className="lede rv">Marque o que você quer acompanhar: faturamento, países, métodos, funil, assinaturas, afiliados. A Mundpay monta o relatório na hora, do seu jeito, e manda no seu e-mail toda segunda.</p>
        </div>
        <div className="rp__app rv" id="rp" ref={stage}>
          <aside className="rp__side">
            <div className="rp__side-h">
              <b>Dados</b>
              <span id="rpCount">{selected.length} {selected.length === 1 ? "selecionado" : "selecionados"}</span>
            </div>
            <label className="rp__search">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input id="rpQ" type="search" placeholder="Buscar métrica" aria-label="Buscar métrica" autoComplete="off" value={search} onChange={(event) => { setTouched(true); setSearch(event.target.value); }} />
            </label>
                        <div className="rp__lib" id="rpLib">
              {groups.map((group) => {
                const items = metrics.filter((key) => reportMetrics[key].group === group && normalize(reportMetrics[key].label).includes(normalize(search.trim())));
                return items.length > 0 && (
                  <div className="rp__grp" key={group}>
                    <p>{group}</p>
                    {items.map((key) => (
                      <button type="button" className="rp__it" aria-pressed={selected.includes(key)} key={key} onClick={() => toggle(key)}>
                        <span className="cb"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.2 2L9.5 3.5" /></svg></span>
                        {reportMetrics[key].label}<span className="ty">{reportMetrics[key].type}</span>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </aside>
          <div className="rp__main">
            <div className="rp__bar">
              <div className="rp__name">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 2.5h7l3 3v8H3z" />
                  <path d="M5.5 8h5M5.5 10.5h5" />
                </svg>
                <span id="rpName" className="rp__name-t">Novo relatório</span>
                <i className="rp__caret" id="rpCaret" />
              </div>
              <div className="rp__per" role="tablist" aria-label="Período" id="rpPer">
                <button role="tab" aria-selected={period === 7} onClick={() => { setTouched(true); setPeriod(7); setSaved(false); }}>7 dias</button>
                <button role="tab" aria-selected={period === 30} onClick={() => { setTouched(true); setPeriod(30); setSaved(false); }}>30 dias</button>
                <button role="tab" aria-selected={period === 90} onClick={() => { setTouched(true); setPeriod(90); setSaved(false); }}>90 dias</button>
              </div>
              <span className="rp__mail">
                <button className="rp__sw" id="rpMail" type="button" role="switch" aria-checked={mail} aria-label="Enviar toda segunda, 8h"
                  onClick={() => { setMail(!mail); setSaved(false); }}><i /></button>
                Enviar toda segunda, 8h
              </span>
              <button type="button" className="rp__save" id="rpSave" onClick={() => { setTouched(true); setSaved(true); }} disabled={!selected.length}>Salvar relatório</button>
            </div>
            <div className="rp__tpl" id="rpTpl">
              <span>Começar de um modelo:</span>
              {reportActions.map(([key, label]) => (
                <button type="button" className={key === "clear" ? "rp__clear" : undefined} key={key}
                  onClick={() => { setTouched(true); setSaved(false); setSelected(reportTemplates[key]); }}>{label}</button>
              ))}
            </div>
            <div className="rp__canvas" id="rpCanvas">
              <div className={selected.length ? "rp__empty off" : "rp__empty"} id="rpEmpty" hidden={selected.length > 0}>
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="6" y="8" width="16" height="12" rx="3" />
                  <rect x="26" y="8" width="16" height="22" rx="3" />
                  <rect x="6" y="24" width="16" height="16" rx="3" />
                  <rect x="26" y="34" width="16" height="6" rx="3" />
                </svg>
                <b>Seu relatório começa vazio</b>
                <span>Marque um dado à esquerda ou escolha um modelo.</span>
              </div>
              <div className="rp__grid" id="rpGrid">{selected.map((key) => <ReportCard metric={key} days={period} key={key} />)}</div>
            </div>
            <div className={saved ? "rp__toast show" : "rp__toast"} id="rpToast" role="status" hidden={!saved}>
              <i>
                <svg viewBox="0 0 12 12">
                  <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                </svg>
              </i>
              <div>
                <b>Relatório salvo</b>
                <small id="rpToastS">{mail ? "Envio semanal selecionado na demonstração" : "Relatório salvo nesta demonstração"}</small>
              </div>
            </div>
            <svg className="rp__cursor" id="rpCursor" viewBox="0 0 20 22" aria-hidden="true">
              <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
            </svg>
          </div>
        </div>
        <p className="fine rv">Dados ilustrativos, em dólar. Cada relatório salvo vira uma aba no painel e pode ser exportado em PDF ou CSV.</p>
      </div>
    </section>
  );
}
