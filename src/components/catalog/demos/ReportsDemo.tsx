"use client";

import { useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useState } from "react";
import { ReportCard } from "./ReportCard";
import { reportActions, reportMetrics, reportTemplates, type ReportMetricKey } from "./reportMetrics";
import { useDemoAutoplay } from "./useDemoAutoplay";

const groups = ["Vendas", "Global", "Crescimento"] as const;
const metrics = Object.keys(reportMetrics) as ReportMetricKey[];
const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

import { SplitHeading } from "../SplitHeading";

export function ReportsDemo() {
  const copy = useCatalogDemoCopy("reportsDemo");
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
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="rpT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="rp__app rv" id="rp" ref={stage}>
          <aside className="rp__side">
            <div className="rp__side-h">
              <b>{copy.data}</b>
              <span id="rpCount">{selected.length} {selected.length === 1 ? copy.oneSelected : copy.manySelected}</span>
            </div>
            <label className="rp__search">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input id="rpQ" type="search" placeholder={copy.search} aria-label={copy.search} autoComplete="off" value={search} onChange={(event) => { setTouched(true); setSearch(event.target.value); }} />
            </label>
                        <div className="rp__lib" id="rpLib">
              {groups.map((group) => {
                const items = metrics.filter((key) => reportMetrics[key].group === group && normalize(copy.metrics[key]).includes(normalize(search.trim())));
                return items.length > 0 && (
                  <div className="rp__grp" key={group}>
                    <p>{copy.groups[group]}</p>
                    {items.map((key) => (
                      <button type="button" className="rp__it" aria-pressed={selected.includes(key)} key={key} onClick={() => toggle(key)}>
                        <span className="cb"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.2 2L9.5 3.5" /></svg></span>
                        {copy.metrics[key]}<span className="ty">{copy.types[reportMetrics[key].type]}</span>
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
                <span id="rpName" className="rp__name-t">{copy.newReport}</span>
                <i className="rp__caret" id="rpCaret" />
              </div>
              <div className="rp__per" role="tablist" aria-label={copy.period} id="rpPer">
                <button role="tab" aria-selected={period === 7} onClick={() => { setTouched(true); setPeriod(7); setSaved(false); }}>{copy.sevenDays}</button>
                <button role="tab" aria-selected={period === 30} onClick={() => { setTouched(true); setPeriod(30); setSaved(false); }}>{copy.thirtyDays}</button>
                <button role="tab" aria-selected={period === 90} onClick={() => { setTouched(true); setPeriod(90); setSaved(false); }}>{copy.ninetyDays}</button>
              </div>
              <span className="rp__mail">
                <button className="rp__sw" id="rpMail" type="button" role="switch" aria-checked={mail} aria-label={copy.weekly}
                  onClick={() => { setMail(!mail); setSaved(false); }}><i /></button>
                {copy.weekly}
              </span>
              <button type="button" className="rp__save" id="rpSave" onClick={() => { setTouched(true); setSaved(true); }} disabled={!selected.length}>{copy.save}</button>
            </div>
            <div className="rp__tpl" id="rpTpl">
              <span>{copy.template}</span>
              {reportActions.map(([key]) => (
                <button type="button" className={key === "clear" ? "rp__clear" : undefined} key={key}
                  onClick={() => { setTouched(true); setSaved(false); setSelected(reportTemplates[key]); }}>{copy.templates[key]}</button>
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
                <b>{copy.emptyHeading}</b>
                <span>{copy.emptyDescription}</span>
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
                <b>{copy.saved}</b>
                <small id="rpToastS">{mail ? copy.scheduled : copy.savedInDemo}</small>
              </div>
            </div>
            <svg className="rp__cursor" id="rpCursor" viewBox="0 0 20 22" aria-hidden="true">
              <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
            </svg>
          </div>
        </div>
        <p className="fine rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
