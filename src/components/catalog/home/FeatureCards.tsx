"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Link from "next/link";
import { localizeHref } from "@/lib/site/routes";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { featureGroups } from "@/lib/catalog/central-groups";
import type { CatalogEntry, CatalogGroup } from "@/lib/catalog/types";
import { Arrow } from "../CatalogHero";
import { CatalogSignup } from "../CatalogSignup";
import { useDemoVisibility } from "../demos/useDemoAutoplay";
import { CatalogIcon } from "./CatalogIcon";
import { FeaturePreview } from "./FeaturePreview";

type Feature = Pick<CatalogEntry, "slug" | "name" | "summary" | "group" | "icon">;
type Filter = CatalogGroup | "all";


export function FeatureCards({ entries }: { entries: Feature[] }) {
  const { sections, details, locale } = useCatalogHomeCopy();
  const localized = sections.featureCards;
  const groups = featureGroups.map(([key, label]) => [key, details?.groups[key] ?? label] as const);
  const tabs = [["all", localized.all], ...groups] as const;
  const [group, setGroup] = useState<Filter>("all");
  const { ref, visible } = useDemoVisibility<HTMLDivElement>(0);
  const groupName = new Map<Filter, string>(groups);

  function select(value: Filter) {
    setGroup(value);
    if (ref.current) ref.current.scrollLeft = 0;
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, position: number) {
    const offset = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!offset) return;
    event.preventDefault();
    const next = tabs[(position + offset + tabs.length) % tabs.length][0];
    select(next);
    document.getElementById("central-filter-" + next)?.focus();
  }

  return (
    <>
      <div className="cxf rv" role="tablist" aria-label={localized.filterLabel}>
        {tabs.map(([value, label], index) => (
          <button type="button" role="tab" id={"central-filter-" + value} aria-controls="central-features" aria-selected={group === value}
            tabIndex={group === value ? 0 : -1} key={value} onClick={() => select(value)} onKeyDown={(event) => navigate(event, index)}>
            {label} <small>{value === "all" ? entries.length : entries.filter((entry) => entry.group === value).length}</small>
          </button>
        ))}
      </div>
      <p className="cxg__hint" aria-hidden="true">{localized.swipe + " "}<span>→</span></p>
      <div className={"cxg" + (visible ? " on" : "")} id="central-features" role="tabpanel" aria-labelledby={"central-filter-" + group} ref={ref}>
        {entries.map((entry, index) => (
          <Link className="cxc spot rv" key={entry.slug} href={localizeHref("/" + entry.slug, locale)} prefetch={false}
            style={{ "--rd": (index % 4) * 70 + "ms" } as CSSProperties} hidden={group !== "all" && group !== entry.group}>
            <div className="cxc__viz" aria-hidden="true"><FeaturePreview slug={entry.slug} icon={entry.icon} /></div>
            <div className="cxc__txt">
              <span className="cxc__top"><span className="cxc__ic"><CatalogIcon name={entry.icon} size={18} /></span><small>{groupName.get(entry.group)}</small></span>
              <b>{entry.name}</b>
              <span className="cxc__d">{entry.summary}</span>
            </div>
            <span className="cxc__go" aria-hidden="true">{localized.open + " "}<Arrow /></span>
          </Link>
        ))}
        <CatalogSignup className="cxc cxc--cta rv" hidden={group !== "all"}>
          <span className="cxc__cta-k">{localized.allInOne}</span>
          <b>{localized.noMonthlyFee}</b>
          <span className="btn btn--lima btn--sm"><span>{localized.signUp}</span><Arrow /></span>
        </CatalogSignup>
      </div>
    </>
  );
}
