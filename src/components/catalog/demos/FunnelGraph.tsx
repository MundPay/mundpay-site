/* eslint-disable @next/next/no-img-element -- The flags are illustrative SVGs with fixed sizes. */
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import type { funnelExamples } from "@/lib/catalog/funnel-examples";

type Funnel = (typeof funnelExamples)[keyof typeof funnelExamples];

export function FunnelGraph({ funnel, copy, locale }: {
  funnel: Funnel;
  copy: Record<string, { label: string; detail: string }>;
  locale: SiteLocale;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1150);
  const [motion, setMotion] = useState(false);
  const vertical = width < 900;
  const maxColumn = Math.max(...funnel.nodes.map((node) => node.column));
  const maxRows = Math.max(...Array.from({ length: maxColumn + 1 }, (_, column) => funnel.nodes.filter((node) => node.column === column).length));
  const height = vertical ? 130 + maxColumn * 156 : 420;
  const nodeWidth = vertical ? Math.min(180, Math.floor((width - 24) / Math.max(2, maxRows)) - 8) : 144;
  const positions = new Map(funnel.nodes.map((node) => [
    node.id,
    vertical ?
      [width / 2 + node.row * (nodeWidth + 10), 70 + node.column * 156] :
      [96 + node.column * (width - 192) / maxColumn, height / 2 + node.row * 128],
  ]));

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const resize = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    const visible = new IntersectionObserver(([entry]) => setMotion(entry.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches));
    resize.observe(element);
    visible.observe(element);
    return () => { resize.disconnect(); visible.disconnect(); };
  }, []);

  function line([from, to, label]: readonly [string, string, string]) {
    const start = funnel.nodes.find((node) => node.id === from)!;
    const end = funnel.nodes.find((node) => node.id === to)!;
    const [ax, ay] = positions.get(start.id)!;
    const [bx, by] = positions.get(end.id)!;
    const middleX = (ax + bx) / 2;
    const middleY = (ay + by) / 2;
    const sameStage = start.column === end.column;
    const path = vertical
      ? (sameStage ? "M" + (ax + nodeWidth / 2) + "," + ay + "L" + (bx - nodeWidth / 2) + "," + by : "M" + ax + "," + (ay + 35) + "C" + ax + "," + middleY + " " + bx + "," + middleY + " " + bx + "," + (by - 35))
      : (sameStage ? "M" + ax + "," + (ay + 35) + "L" + bx + "," + (by - 35) : "M" + (ax + nodeWidth / 2) + "," + ay + "C" + middleX + "," + ay + " " + middleX + "," + by + " " + (bx - nodeWidth / 2) + "," + by);
    return { path, label: locale === "en" ? label.replace(",", ".") : label, hot: end.sale || "price" in end, x: middleX + (vertical && !sameStage ? 13 : 0), y: middleY - (vertical ? 0 : 15) };
  }

  const lines = funnel.edges.map(line);

  return (
    <div className="fv__stage spot" ref={stage} style={{ height }}>
      <svg className="fv__wires" viewBox={"0 0 " + width + " " + height} width={width} height={height} aria-hidden="true">
        {lines.map((edge, index) => (
          <g key={index}>
            <path d={edge.path} className={edge.hot ? "hot draw" : "draw"} pathLength={1}
              style={{ "--len": 1, "--d": index * .08 + "s" } as CSSProperties} />
            {motion && (
              <circle r={edge.hot ? 3 : 2} fill={edge.hot ? "var(--lima)" : "#869657"}>
                <animateMotion dur={2.4 + index * .19 + "s"} path={edge.path} begin={index * .14 + "s"} repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
      </svg>
      <div className="fv__nodes show">
        {funnel.nodes.map((node, index) => {
          const [left, top] = positions.get(node.id)!;
          return (
            <div className={node.sale ? "fvn fvn--ok" : "fvn"} key={node.id}
              style={{ left, top, width: nodeWidth, "--d": index * .07 + "s" } as CSSProperties}>
              <div className="fvn__h">
                <i>{"flag" in node ? <img src={"/assets/catalog/flags/" + node.flag + ".svg"} alt="" /> : "icon" in node ? node.icon : ""}</i>
                <span>{copy[node.id].label}</span>
              </div>
              <b className="fvn__n">{node.count.toLocaleString(locale)}</b><span className="fvn__s">{copy[node.id].detail}</span>
            </div>
          );
        })}
        {lines.map(({ label, x, y }, index) => label && <span className="fv__pct" key={index} style={{ left: x, top: y }}>{label}</span>)}
      </div>
    </div>
  );
}
