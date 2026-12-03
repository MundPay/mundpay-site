"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { checkoutAmount, type CheckoutCountryCode } from "../demos/CheckoutMethods";
import { useDemoAutoplay } from "../demos/useDemoAutoplay";

export function AppPreview() {
  const { locale, sections } = useCatalogHomeCopy();
  const localized = sections.appPreview;
  const sales: [CheckoutCountryCode, number, string, string, string][] = [
    ["PT", 297, localized.lisbon, "MB WAY", localized.trafficCourse],
    ["AE", 2497, "Dubai", "Apple Pay", localized.mentorship],
    ["US", 997, "Miami", "Cash App Pay", localized.liveWorkshop],
    ["MX", 497, localized.mexicoCity, "OXXO", localized.annualCommunity],
    ["GB", 2497, localized.london, "Apple Pay", localized.mentorship],
    ["JP", 197, localized.tokyo, localized.card, localized.copyCourse],
    ["CO", 97, "Bogotá", "Nequi", localized.subscription],
  ];
  const [time, setTime] = useState(["06:42", localized.initialDate]);
  const [count, setCount] = useState(1);
  const advance = useCallback(() => setCount((value) => value + 1), []);
  const stack = useDemoAutoplay<HTMLDivElement>(true, 3400, advance);
  useEffect(() => {
    const clock = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" });
    const calendar = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" });
    const update = () => {
      const now = new Date();
      setTime([clock.format(now), calendar.format(now)]);
    };
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, [locale]);

  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__scr">
        <span className="phone__island" />
        <p className="phone__time">{time[0]}</p>
        <p className="phone__date">{time[1]}</p>
        <div className="phone__stack" ref={stack}>
          {Array.from({ length: Math.min(3, count + 1) }, (_, position) => {
            const index = count - position;
            const [country, amount, city, method, product] = sales[index % sales.length];
            return (
              <div className={"pn " + (position ? "pn--old" : "pn--hero")} key={index}
                style={position ? { "--n": position } as CSSProperties : undefined}>
                <div className="pn__top"><span className="pn__ic">
                  <Image src="/assets/catalog/brand/symbol-lime.svg" width={16} height={16} alt="" />
                </span><b>Mundpay</b><i>{localized.now}</i></div>
                <p className="pn__t">{localized.saleApproved + " "}<em>💸</em></p>
                <p className="pn__v">+ {checkoutAmount(amount, country)}</p>
                <p className="pn__m"><Image src={"/assets/catalog/flags/" + country.toLowerCase() + ".svg"} width={16} height={11} alt="" />{city} · {method}</p>
                <p className="pn__p">{product} · ≈ US$ {amount.toLocaleString(locale)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
