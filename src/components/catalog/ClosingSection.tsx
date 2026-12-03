/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import { Fragment, type CSSProperties } from "react";
import { CatalogSignup } from "./CatalogSignup";

function ClosingLine({ text, offset = 0, lime = false }: { text: string; offset?: number; lime?: boolean }) {
  let delay = offset;
  return (
    <span className={lime ? "chars lima" : "chars"} aria-hidden="true">
      {text.split(" ").map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          <span className="wd">
            {Array.from(word).map((character, index) => <span key={index} className="ch" style={{ "--i": delay++ } as CSSProperties}>{character}</span>)}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

export function ClosingSection({ localized = catalogHomeSections.closing }: { localized?: CatalogHomeSections["closing"] }) {
  return (
    <section className="final" id="criar" aria-labelledby="finT">
      <div className="final__bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 760px)" srcSet="/assets/catalog/media/earth-mobile.jpg" />
          <img src="/assets/catalog/media/earth-desktop.jpg" alt="" id="terra" loading="lazy" />
        </picture>
      </div>
      <div className="wrap final__in">
        <img className="final__mark" src="/assets/catalog/brand/symbol-lime.svg" alt="" aria-hidden="true" />
        <h2 id="finT" className="final__h" aria-label={localized.accessibleTitle}>
          <ClosingLine text={localized.title} />
          <ClosingLine text={localized.accent} offset={20} lime />
        </h2>
        <p className="lede final__lede">{localized.description}</p>
        <div className="hero__cta final__cta">
          <CatalogSignup className="btn btn--lima btn--lg btn--glint">
            <span>{localized.signUp}</span>
            <svg className="arr" viewBox="0 0 14 10" aria-hidden="true">
              <path d="M1 5h12M9 1l4 4-4 4" />
            </svg>
          </CatalogSignup>
          <a className="btn btn--ghost btn--lg" href="https://api.whatsapp.com/send/?phone=%2B5521988294968&text&type=phone_number&app_absent=0" id="contato">
            <span>{localized.talkToTeam}</span>
          </a>
        </div>
        <p className="final__fine">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 6.5l2.2 2L9.5 3.5" />
          </svg>
          {(localized.existingCustomer + " ")}
          <a href="https://login.mundpay.com/login">{localized.logIn}</a>
        </p>
      </div>
    </section>
  );
}
