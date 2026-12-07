"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { marketCheckoutCopy } from "@/lib/catalog/market-checkout";
import { paymentMethodPath } from "@/lib/catalog/paths";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import type { Market, PaymentMethod } from "@/lib/catalog/types";
import { BrandMark } from "../BrandMark";
import { useDemoVisibility } from "../demos/useDemoAutoplay";

type CheckoutMethod = Pick<PaymentMethod, "slug" | "name" | "type" | "logo" | "initials" | "background">;

type MarketCheckoutProps = {
  language: Market["language"];
  currency: string;
  price: string;
  copy: ReturnType<typeof marketCheckoutCopy>;
  methods: CheckoutMethod[];
  fixedMethod: boolean;
  siteLocale: SiteLocale;
};

type CheckoutFrame = {
  first: number;
  shown: number;
  selected: number;
  phase: "methods" | "processing" | "result";
  automatic: boolean;
  details: string;
};

const initialFrame: CheckoutFrame = {
  first: 0,
  shown: 0,
  selected: 0,
  phase: "methods",
  automatic: true,
  details: "",
};

function nextFrame(frame: CheckoutFrame, methods: CheckoutMethod[], cycleLength: number): CheckoutFrame {
  if (frame.phase === "methods") {
    const shown = frame.shown + 1;
    return shown === cycleLength
      ? { ...frame, phase: "processing" }
      : { ...frame, shown, selected: (frame.first + shown) % cycleLength };
  }

  if (frame.phase === "processing") {
    const method = methods[frame.selected];
    const details = method.type === "dinheiro"
      ? Array.from({ length: 4 }, () => Math.floor(1000 + Math.random() * 9000)).join(" ")
      : method.name + " · " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    return { ...frame, phase: "result", details };
  }

  const first = (frame.first + 1) % cycleLength;
  return { ...initialFrame, first, selected: first };
}

function Lock() {
  return (
    <svg viewBox="0 0 10 12" aria-hidden="true">
      <rect x="1" y="5" width="8" height="6" rx="1.5" /><path d="M3 5V3.5a2 2 0 014 0V5" />
    </svg>
  );
}

export function MarketCheckout({ language, currency, price, copy, methods, fixedMethod, siteLocale }: MarketCheckoutProps) {
  const { ref, visible } = useDemoVisibility<HTMLDivElement>(.35);
  const [frame, setFrame] = useState(initialFrame);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = methods[frame.selected];
  const cycleLength = fixedMethod ? 1 : Math.min(methods.length, 4);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fixedMethod && frame.phase === "result") return;
    if (frame.automatic ? !visible || reduced || (!fixedMethod && (hovered || focused)) : frame.phase !== "processing") return;

    const durations = { methods: fixedMethod ? 1100 : 1300, processing: reduced ? 0 : 700, result: 2600 };
    const duration = durations[frame.phase];
    let timer: ReturnType<typeof setTimeout>;

    function schedule() {
      timer = setTimeout(() => {
        if (frame.automatic && document.hidden) {
          schedule();
          return;
        }

        const next = nextFrame(frame, methods, cycleLength);
        setFrame(next);
      }, duration);
    }

    schedule();
    return () => clearTimeout(timer);
  }, [cycleLength, fixedMethod, focused, frame, hovered, methods, visible]);

  function choose(selected: number) {
    setFrame({ ...initialFrame, automatic: false, selected });
  }

  function buy() {
    setFrame({ ...frame, phase: "processing", automatic: false, details: "" });
  }

  return (
    <div className="cm" ref={ref} lang={language} dir={language === "ar" ? "rtl" : "ltr"}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}>
      <div className="ck__chrome">
        <i /><i /><i /><span className="ck__url" dir="ltr">pay.mundpay.com/{language.toLowerCase()}/mentoria</span>
      </div>
      <div className="cm__head">
        <span className="ck__thumb"><Image src="/assets/catalog/brand/symbol-lime.svg" alt="" width={32} height={32} /></span>
        <div className="cm__prod"><b>Mentoria High Ticket</b><small>{copy.meta}</small></div>
        <div className="cm__price"><b>{price}</b><small>{currency}</small></div>
      </div>
      <div className="cm__body">
        <div className="cm__f"><span>{copy.name}</span><i>{copy.person[0]}</i></div>
        <div className="cm__f"><span>{copy.mail}</span><i><bdi>{copy.person[1]}</bdi></i></div>
        <p className="cm__lab">{copy.pay}</p>
        <div className="cm__ms" role="group" aria-label={copy.pay}>
          {methods.map((method, index) => {
            const selected = index === frame.selected;
            const className = selected ? "cm__m on" : "cm__m";
            const label = <><BrandMark method={method} /><em>{method.name === "Visa" ? copy.card : method.name}</em></>;

            if (fixedMethod) {
              return selected
                ? <span className={className} aria-current="true" key={method.slug}>{label}</span>
                : <Link prefetch={false} href={localizeHref(paymentMethodPath(method.slug), siteLocale)} className={className} key={method.slug}>{label}</Link>;
            }
            return (
              <button type="button" className={className} aria-pressed={selected} key={method.slug} onClick={() => choose(index)}>
                {label}
              </button>
            );
          })}
        </div>
        <button type="button" className={frame.phase === "processing" ? "cm__buy press load" : "cm__buy"}
          onClick={buy} disabled={frame.phase === "processing"} aria-busy={frame.phase === "processing"}>{copy.buy}</button>
        <p className="cm__safe"><Lock />{copy.safe}</p>
      </div>
      <div className="cm__res" role="status" hidden={frame.phase !== "result"}>
        <i><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.2 2L9.5 3.5" /></svg></i>
        <b>{active.type === "dinheiro" ? copy.code : copy.ok}</b>
        <span><bdi>{frame.details}</bdi></span>
      </div>
    </div>
  );
}
