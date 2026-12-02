"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useState } from "react";
import { contactHref } from "@/lib/catalog/links";
import { SplitHeading } from "./SplitHeading";

export function CatalogFaq({ items }: { items: [string, string][] }) {
  const localized = useCatalogHomeCopy().sections.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq" id="faq" aria-labelledby="catalog-faq-title">
      <div className="wrap faq__grid">
        <div className="faq__side">
          <p className="serif eyebrow rv">{localized.eyebrow}</p>
          <SplitHeading id="catalog-faq-title" lines={[localized.title, localized.titleAccent]} />
          <p className="lede rv">{localized.needMoreHelp + " "}<a href={contactHref}>{localized.talkToTeam}</a></p>
        </div>
        <div className="acc">
          {items.map(([question, answer], index) => {
            const expanded = open === index;
            const id = "catalog-faq-answer-" + index;
            return (
              <div className={expanded ? "acc__i rv is-open" : "acc__i rv"} key={question}>
                <button className="acc__q" type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setOpen(expanded ? null : index)}>
                  {question}<i aria-hidden="true" />
                </button>
                <div className="acc__a" id={id} aria-hidden={!expanded}><div><p>{answer}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
