"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Image from "next/image";
import Link from "next/link";
import { localizeHref } from "@/lib/site/routes";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { CentralSearchItem } from "@/lib/catalog/central-search";
import { BrandMark } from "../BrandMark";
import { useDemoAutoplay } from "../demos/useDemoAutoplay";
import { CatalogIcon } from "./CatalogIcon";


const popular = ["/checkout", "/smart-multitry", "/link-de-pagamento", "/cobertura/mexico", "/cobertura/portugal",
  "/metodos-de-pagamento/apple-pay", "/metodos-de-pagamento/oxxo", "/vs/hotmart"];


const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

function rank(name: string, query: string, haystack: string, feature: boolean) {
  if (name === query) return 100;
  if (name.startsWith(query)) return 80;
  if (name.split(/\s+/).some((part) => part.startsWith(query))) return 60;
  if (name.includes(query)) return 45;
  return query.split(/\s+/).every((part) => haystack.includes(part)) ? (feature ? 26 : 20) : 0;
}

function ResultIcon({ item }: { item: CentralSearchItem }) {
  if (item.kind === "country") return <Image className="cxs__flag" src={"/assets/catalog/flags/" + item.flag + ".svg"} alt="" width={30} height={21} />;
  if (item.kind === "method") return <BrandMark method={item.method} />;
  return <span className="cxs__ic"><CatalogIcon name={item.icon} size={17} /></span>;
}

export function CentralSearch({ index, suggestions }: { index: CentralSearchItem[]; suggestions: readonly (readonly [string, string])[] }) {
  const { sections: { search: localized }, locale } = useCatalogHomeCopy();
  const examples = [localized.mexico, "Apple Pay", localized.subscription, "Portugal", localized.cardDeclined, "UPI", "order bump", localized.japan, "Hotmart", "OXXO"];
  const exampleCount = examples.length;
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);
  const [example, setExample] = useState(0);
  const nextExample = useCallback(() => setExample((value) => (value + 1) % exampleCount), [exampleCount]);
  const box = useDemoAutoplay<HTMLDivElement>(!focused && !query, 2200, nextExample);

  const entries = useMemo(() => index.map((item) => ({
    item, name: normalize(item.name), haystack: normalize(item.name + " " + item.detail + " " + item.keywords),
  })), [index]);
  const groups = useMemo(() => {
    const text = normalize(query);
    if (!text) {
      const items = popular.flatMap((href) => index.find((item) => item.href === href) ?? []);
      return [{ title: localized.popular, items, total: items.length }];
    }
    const sorted = entries.map(({ item, name, haystack }) => ({
      item, score: rank(name, text, haystack, item.kind === "feature"),
    })).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
    const best = sorted[0]?.item.kind;
    const categories = [
      { kind: "feature", title: localized.features, limit: 5 },
      { kind: "country", title: localized.countries, limit: 5 },
      { kind: "method", title: localized.methods, limit: 6 },
    ] as const;
    return categories.map(({ kind, title, limit }) => {
      const items = sorted.filter(({ item }) => item.kind === kind).map(({ item }) => item);
      return { title, items: items.slice(0, limit), total: items.length, best: kind === best };
    }).filter(({ items }) => items.length > 0).sort((a, b) => Number(b.best) - Number(a.best));
  }, [entries, index, query, localized]);
  const results = groups.flatMap(({ items }) => items);

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || !(event.target instanceof HTMLElement) ||
        event.target.closest("input, textarea, select, [contenteditable=true]")) return;
      event.preventDefault();
      const field = input.current;
      const bounds = field?.getBoundingClientRect();
      if (!field || !bounds) return;
      field.focus({ preventScroll: true });
      if (bounds.top < 80 || bounds.bottom > window.innerHeight) {
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        field.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "instant" });
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      setQuery("");
      event.currentTarget.blur();
      return;
    }
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && results.length) {
      event.preventDefault();
      const next = (active + (event.key === "ArrowDown" ? 1 : results.length - 1)) % results.length;
      setActive(next);
      setOpen(true);
      const menu = list.current;
      const item = menu?.querySelector<HTMLElement>("#central-result-" + next);
      if (menu && item) {
        const outer = menu.getBoundingClientRect();
        const inner = item.getBoundingClientRect();
        if (inner.bottom > outer.bottom) menu.scrollTop += inner.bottom - outer.bottom;
        if (inner.top < outer.top) menu.scrollTop -= outer.top - inner.top;
      }
      return;
    }
    if (event.key === "Enter" && open && results[active]) {
      event.preventDefault();
      router.push(localizeHref(results[active].href, locale));
    }
  }

  return (
    <div className={"cxs rv" + (open ? " open" : "")} ref={box} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <label className="cxs__bar">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M13.5 13.5L18 18" /></svg>
        <span className="sr-only">{localized.searchLabel}</span>
        <input ref={input} id="cxsIn" type="search" placeholder={localized.placeholder} autoComplete="off" spellCheck={false}
          role="combobox" aria-expanded={open} aria-controls="central-results" aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? "central-result-" + active : undefined}
          value={query} onFocus={() => { setFocused(true); setOpen(true); setActive(0); }} onBlur={() => setFocused(false)}
          onChange={(event) => { setQuery(event.currentTarget.value); setActive(0); setOpen(true); }} onKeyDown={onKeyDown} />
        <span className={"cxs__ph" + (focused || query ? " off" : "")} aria-hidden="true">{localized.try + " "}<b key={example} className={example > 0 ? "in" : undefined}>{examples[example]}</b></span>
        <kbd aria-hidden="true">/</kbd>
      </label>
      <div className="cxs__pop" hidden={!open}>
        <ul ref={list} id="central-results" role="listbox" aria-label={localized.results}>
          {groups.map(({ title, items, total }) => (
            <SearchGroup key={title} title={title} items={items} total={total} results={results} active={active} onActivate={setActive} />
          ))}
          {!results.length && <li role="presentation" className="cxs__none">{localized.noResultsPrefix}{query}{localized.noResultsSuffix}</li>}
        </ul>
        <p className="cxs__foot"><span><kbd>↑</kbd><kbd>↓</kbd>{localized.navigate}</span><span><kbd>Enter</kbd>{localized.open}</span><span><kbd>Esc</kbd>{localized.close}</span></p>
      </div>
      <div className="cxs__sug" aria-label={localized.suggestions}>
        {suggestions.map(([title, href]) => <Link href={localizeHref(href, locale)} prefetch={false} key={href}>{title}</Link>)}
      </div>
    </div>
  );
}

function SearchGroup({ title, items, total, results, active, onActivate }: {
  title: string; items: CentralSearchItem[]; total: number; results: CentralSearchItem[]; active: number; onActivate: (index: number) => void;
}) {
  const { sections: { search: localized }, locale } = useCatalogHomeCopy();
  return (
    <>
      <li className="cxs__h" role="presentation">{title}{total > items.length && <small>{total}{localized.resultCount}</small>}</li>
      {items.map((item) => {
        const position = results.indexOf(item);
        return (
          <li role="option" key={item.href} id={"central-result-" + position} aria-selected={position === active}
            onPointerMove={() => { if (position !== active) onActivate(position); }}>
            <Link href={localizeHref(item.href, locale)} prefetch={false} tabIndex={-1} onMouseDown={(event) => { if (event.button === 0) event.preventDefault(); }}>
              <ResultIcon item={item} />
              <span className="cxs__t"><b>{item.name}</b><small>{item.detail}</small></span><em>{item.group}</em>
            </Link>
          </li>
        );
      })}
    </>
  );
}
