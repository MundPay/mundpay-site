"use client";

import { useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useState } from "react";
import type { dashboardSnapshot } from "./dashboardModel";

type Snapshot = ReturnType<typeof dashboardSnapshot>;
const dateLabel = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "UTC" });

export function DashboardChart({ series, active, money }: { series: Snapshot["series"]; active: Snapshot["active"]; money: (value: number) => string }) {
  const copy = useCatalogDemoCopy("dashboardChart");
  const [selected, setSelected] = useState<number | null>(null);
  const count = active.length;
  const width = 620;
  const max = Math.ceil(Math.max(...series.flatMap(({ values }) => values)) / 10000) * 10000;
  const x = (index: number) => 60 + index / (count - 1) * 475;
  const y = (value: number) => 186 - value / max * 174;
  const path = (values: number[]) => values.map((value, index) => (index ? "L" : "M") + x(index) + " " + y(value)).join(" ");
  const select = (index: number) => setSelected(Math.max(0, Math.min(count - 1, index)));
  const hovered = selected === null ? null : Math.min(count - 1, selected);

  return (
    <div className="dchart" id="dsChart">
      <svg viewBox="0 0 620 218" role="img" aria-label={copy.chartLabel}>
        <defs>
          <linearGradient id="catalog-dashboard-fill" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#76A324" stopOpacity=".4" /><stop offset="1" stopColor="#76A324" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, .25, .5, .75, 1].map((fraction) => (
          <g key={fraction}>
            <g className="grid"><line x1={60} x2={545} y1={y(fraction * max)} y2={y(fraction * max)} /></g>
            <g className="axis"><text x="52" y={y(fraction * max) + 4} textAnchor="end">{money(fraction * max)}</text></g>
          </g>
        ))}
        {[0, .25, .5, .75, 1].map((fraction) => {
          const index = Math.round((count - 1) * fraction);
          return <g className="axis" key={fraction}><text x={x(index)} y={209} textAnchor="middle">{dateLabel.format(active[index].date)}</text></g>;
        })}
        <path className="area" d={path(series[0].values) + " L535 186 L60 186 Z"} fill="url(#catalog-dashboard-fill)" />
        {series.map(({ name, color, values }) => <path className="ln" key={name} d={path(values)} style={{ stroke: color }} />)}
        {hovered !== null && (
          <>
            <line className="xh" x1={x(hovered)} x2={x(hovered)} y1={12} y2={186} />
            {series.map(({ name, values, color }) => <circle key={name} cx={x(hovered)} cy={y(values[hovered])} r={5} className="hp" style={{ fill: color }} />)}
          </>
        )}
        <rect x={60} y={0} width={width - 80} height={198} fill="transparent" tabIndex={0} aria-label={copy.explore}
          onFocus={() => select(count - 1)} onBlur={() => setSelected(null)}
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            select(Math.round((event.clientX - bounds.left) / bounds.width * (count - 1)));
          }}
          onPointerLeave={() => setSelected(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              select((hovered ?? count - 1) + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }} />
      </svg>
      {hovered !== null && (
        <div className="dtip" style={{ left: Math.max(22, Math.min(79, x(hovered) / width * 100)) + "%", top: "42%" }}>
          <b>{dateLabel.format(active[hovered].date)}</b>
          {series.map(({ name, values }) => <p key={name}><span>{name}</span><em>{money(values[hovered])}</em></p>)}
        </div>
      )}
    </div>
  );
}
