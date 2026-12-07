/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { checkoutLabels, checkoutMarkets, currencyWords } from "@/lib/catalog/checkout-examples";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import { localizeHref } from "@/lib/site/routes";
import type { CatalogEntry } from "@/lib/catalog/types";
import { CatalogSignup } from "./CatalogSignup";
import { HeroWave } from "./home/HeroWave";
import { CheckoutMethods, checkoutAmount, type CheckoutCountryCode } from "./demos/CheckoutMethods";
import { useDemoAutoplay } from "./demos/useDemoAutoplay";

const countries = ["US", "MX", "PT", "JP", "GB", "AE", "BR", "DE", "CO"] as const satisfies readonly CheckoutCountryCode[];
const currencyLabels = {
  "pt-BR": currencyWords,
  en: { USD: "dollars", BRL: "reais", MXN: "pesos", EUR: "euros", GBP: "pounds", JPY: "yen", AED: "dirhams", COP: "pesos", CLP: "pesos", CAD: "dollars", AUD: "dollars", INR: "rupees", ZAR: "rand" },
  es: { USD: "dólares", BRL: "reales", MXN: "pesos", EUR: "euros", GBP: "libras", JPY: "yenes", AED: "dírhams", COP: "pesos", CLP: "pesos", CAD: "dólares", AUD: "dólares", INR: "rupias", ZAR: "rands" },
};

export function CheckoutHero({ home = false, extra, entry }: { home?: boolean; extra?: ReactNode;
  entry?: Pick<CatalogEntry, "eyebrow" | "heading" | "introduction" | "cta">;
}) {
  const { hero, sections, locale } = useCatalogHomeCopy();
  const localized = sections.hero;
  const copy = getCatalogPageUi(locale);
  const benefits = [
    localized.checkoutLanguages, copy.currencyCount, localized.paymentMethods, "Smart Multitry", localized.fraudProtection,
    localized.payoutTime, copy.oneClickUpsell, localized.membersArea, localized.noMonthlyFee,
  ];
  const content = entry ? { ...entry, accessibleHeading: copy.checkoutHeading } : hero;
  const [index, setIndex] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState(0);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "approved">("idle");
  const [run, setRun] = useState(0);
  const [written, setWritten] = useState<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [click, setClick] = useState<{ x: number; y: number; frame: number } | null>(null);
  const checkout = useRef<HTMLDivElement>(null);
  const code = countries[index];
  const market = checkoutMarkets[code];
  const labels = checkoutLabels[market.lang];
  const price = checkoutAmount(2497, code);

  function select(next: number) {
    setIndex(next);
    setPhase("idle");
    setSelectedMethod(0);
    setWritten(null);
    setRun((value) => value + 1);
  }

  const advance = useCallback(() => {
    setIndex((value) => (value + 1) % countries.length);
    setPhase("idle");
    setSelectedMethod(0);
    setWritten(null);
    setRun((value) => value + 1);
  }, [setPhase, setSelectedMethod]);
  const demo = useDemoAutoplay<HTMLElement>(!paused, 5600, advance);

  useEffect(() => {
    if (phase !== "loading") return;
    const timer = setTimeout(() => setPhase("approved"), 900);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = checkout.current;
    const hero = demo.current;
    if (!element || !hero) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    function point(selector: string) {
      const parent = element!.getBoundingClientRect();
      const target = element!.querySelector(selector)?.getBoundingClientRect();
      return target ? { x: target.left - parent.left + target.width * .62, y: target.top - parent.top + target.height * .62 } : null;
    }

    function play() {
      setWritten(0);
      setCursor(null);
      setClick(null);
      const name = market.who[0];
      const typed = name.length * 34;
      [...name].forEach((_, index) => timers.push(setTimeout(() => setWritten(index + 1), index * 34)));
      timers.push(setTimeout(() => setCursor(point(".meth")), typed + 350));
      timers.push(setTimeout(() => {
        const target = point(".meth");
        if (target) setClick({ ...target, frame: 0 });
      }, typed + 1300));
      timers.push(setTimeout(() => setCursor(point(".ck__buy")), typed + 1800));
      timers.push(setTimeout(() => {
        const target = point(".ck__buy");
        if (target) setClick({ ...target, frame: 1 });
        setPhase((value) => value === "idle" ? "loading" : value);
      }, typed + 2700));
      timers.push(setTimeout(() => setCursor(null), typed + 3600));
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timers.push(setTimeout(play, run ? 0 : 900));
        observer.disconnect();
      }
    }, { threshold: .05 });
    observer.observe(hero);
    return () => { observer.disconnect(); timers.forEach(clearTimeout); };
  }, [demo, market.who, paused, run]);
  return (
    <section className="hero" id="topo" ref={demo}>
      <div className="hero__video" aria-hidden="true">
        <video id="heroVideo" muted loop playsInline autoPlay preload="auto" poster="/assets/catalog/media/globe-poster.jpg">
          <source src="/assets/catalog/media/globe-540.mp4" type="video/mp4" media="(max-width: 760px)" />
          <source src="/assets/catalog/media/globe-1080.mp4" type="video/mp4" />
        </video>
      </div>
      {home && <HeroWave />}
      <div className="hero__grain" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="serif eyebrow blur-in" style={{"--d":"0ms"} as CSSProperties}>— {content.eyebrow} —</p>
          <h1 className="hero__h1" aria-label={content.accessibleHeading}>
            {content.heading.map((line, index) => (
              <span className="line" key={line}>
                {line.split(" ").map((word, position) => (
                    <span className="contents" key={word + position}>
                    {position > 0 && " "}
                    <span className="w blur-in" style={{ "--d": (80 + index * 120 + position * 60) + "ms" } as CSSProperties}>{word}</span>
                  </span>
                ))}
              </span>
            ))}
            <span className="line">
              <span className="rot blur-in" id="rot" aria-hidden="true" style={{"--d":"400ms"} as CSSProperties}>
                <span className={index === 0 ? "rot__w" : "rot__w in"} key={code}>{currencyLabels[locale][market.cur]}</span>
              </span>
              <span className="dot-lima blur-in" style={{"--d":"440ms"} as CSSProperties}>.</span>
            </span>
          </h1>
          <p className="hero__sub blur-in" style={{"--d":"520ms"} as CSSProperties}>{content.introduction}</p>
          <div className="hero__cta blur-in" style={{"--d":"600ms"} as CSSProperties}>
            <CatalogSignup href={home ? "#criar" : undefined} className="btn btn--lima btn--glint">
              <span>{content.cta}</span>
              <svg className="arr" viewBox="0 0 14 10" aria-hidden="true">
                <path d="M1 5h12M9 1l4 4-4 4" />
              </svg>
            </CatalogSignup>
            <Link prefetch={false} className="btn btn--ghost" href={localizeHref("/direct-response", locale)}>
              <span>{localized.viewPaymentFlow}</span>
            </Link>
          </div>
          <Link prefetch={false} className="hero__fine blur-in" href={localizeHref("/taxas", locale)} style={{"--d":"680ms"} as CSSProperties}>
            {(localized.globalSaleFee + " ")}
            <span aria-hidden="true">→</span>
          </Link>
          {extra}
        </div>
        <div className={paused ? "stage blur-in paused" : "stage blur-in"} style={{"--d":"300ms"} as CSSProperties}>
                    <div className="stage__tabs" role="tablist" aria-label={localized.buyerCountry} id="ckTabs">
            {countries.map((country, position) => (
              <button className="ctab" type="button" role="tab" aria-selected={index === position} key={country} onClick={() => select(position)} style={{ "--dur": "5600ms" } as CSSProperties}>
                <img src={"/assets/catalog/flags/" + country.toLowerCase() + ".svg"} alt="" />{country}<i className="ctab__p" />
              </button>
            ))}
          </div>
          <div className="ck" id="ck" ref={checkout} lang={market.lang} dir={market.lang === "ar" ? "rtl" : "ltr"}>
            <div className="ck__chrome">
              <i />
              <i />
              <i />
              <span className="ck__url">
                <svg viewBox="0 0 10 12" aria-hidden="true">
                  <rect x="1" y="5" width="8" height="6" rx="1.5" />
                  <path d="M3 5V3.5a2 2 0 014 0V5" />
                </svg>
                pay.mundpay.com/
                <b id="ckPath">{labels.path}-{code.toLowerCase()}</b>
              </span>
            </div>
            <div className="ck__head">
              <div className="ck__prod">
                <span className="ck__thumb">
                  <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                </span>
                <div>
                  <p className="ck__name">{localized.exampleProduct}</p>
                  <p className="ck__meta" id="ckMeta">{labels.meta}</p>
                </div>
              </div>
              <div className="ck__price">
                <p className="ck__amount" id="ckPrice">{price}</p>
                <p className="ck__conv" id="ckConv">{market.cur === "USD" ? localized.chargedInUsd : copy.usdEquivalent}</p>
              </div>
            </div>
            <div className="ck__body">
              <div className="ck__row2">
                <label className="ck__f">
                  <span id="lName">{labels.name}</span>
                  <i>
                    <b id="vName">{market.who[0].slice(0, written ?? market.who[0].length)}</b>
                    <em className="caret" />
                  </i>
                </label>
                <label className="ck__f">
                  <span id="lMail">{labels.mail}</span>
                  <i>
                    <b id="vMail">{market.who[1]}</b>
                  </i>
                </label>
              </div>
              <p className="ck__lab" id="lPay">{labels.pay}</p>
              <div className="ck__methods" id="ckMethods"><CheckoutMethods code={code} active={selectedMethod} onChoose={setSelectedMethod} /></div>
              <button className={"ck__buy" + (phase === "loading" ? " is-load" : phase === "approved" ? " is-ok" : "")} type="button" id="ckBuy" onClick={() => setPhase("loading")}>
                <span className="ck__buyT" id="lBuy">{labels.buy}</span>
                <span className="ck__spin" aria-hidden="true" />
                <span className="ck__ok" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M3 8.5l3.2 3L13 4.5" />
                  </svg>
                  <b id="lOk">{labels.ok}</b>
                </span>
              </button>
              <p className="ck__safe">
                <svg viewBox="0 0 10 12" aria-hidden="true">
                  <rect x="1" y="5" width="8" height="6" rx="1.5" />
                  <path d="M3 5V3.5a2 2 0 014 0V5" />
                </svg>
                <span id="lSafe">{labels.safe}</span>
                {" · PCI DSS"}
              </p>
            </div>
            <svg className={click ? "cursor click" : "cursor"} id="cursor" viewBox="0 0 20 22" aria-hidden="true"
              style={cursor ? { opacity: 1, transform: "translate(" + cursor.x + "px," + cursor.y + "px)" } : undefined}>
              <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
            </svg>
                        <span className={click ? "ripple go" : "ripple"} id="ripple" aria-hidden="true"
              key={run + "-" + (click?.frame ?? "idle")} style={click ? { left: click.x, top: click.y } : undefined} />
          </div>
          <div className={phase === "approved" ? "toast show" : "toast"} id="toast" aria-hidden="true">
            <span className="toast__ic">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
            </span>
            <div>
              <p className="toast__t">{localized.saleApproved}</p>
              <p className="toast__d" id="toastD">{code} · {price}</p>
            </div>
            <span className="toast__time">{localized.justNow}</span>
          </div>
          <div className="stage__foot">
            <span>{localized.demoNotice}</span>
            <button className="pause" id="ckPause" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
              <svg viewBox="0 0 10 10" aria-hidden="true">
                <path className="pz" d="M3 2v6M7 2v6" />
                <path className="pl" d="M3 2l5 3-5 3z" />
              </svg>
              <span>{paused ? localized.resume : localized.pause}</span>
            </button>
          </div>
        </div>
      </div>
      <div className="marquee" aria-label={localized.benefits}>
        <div className="marquee__track" id="benefits">
          {[...benefits, ...benefits].map((benefit, index) => (
            <span key={benefit + "-" + index} aria-hidden={index >= benefits.length || undefined}>{benefit}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
