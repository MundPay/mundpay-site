"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { diagnosticAssets } from "../assets";

const checkouts = [
  { flag: "us", path: "en-us", description: "Lifetime access", price: "$97.00", methods: ["Card", "Apple Pay", "Google Pay"], action: "Buy now" },
  { flag: "mx", path: "es-mx", description: "Acceso de por vida", price: "MX$1,690.00", methods: ["Tarjeta", "OXXO", "SPEI"], action: "Comprar ahora" },
  { flag: "pt", path: "pt-pt", description: "Acesso vitalício", price: "89,00 €", methods: ["Cartão", "MB WAY", "Multibanco"], action: "Comprar agora" },
  { flag: "co", path: "es-co", description: "Acceso de por vida", price: "COP 389.000", methods: ["Tarjeta", "Nequi", "Google Pay"], action: "Comprar ahora" },
  { flag: "de", path: "de-de", description: "Lebenslanger Zugang", price: "89,00 €", methods: ["Karte", "SEPA", "Apple Pay"], action: "Jetzt kaufen" },
  { flag: "br", path: "pt-br", description: "Acesso vitalício", price: "R$ 497,00", methods: ["Pix", "Cartão", "Boleto"], action: "Comprar agora" },
] as const;

export function DiagnosticCheckoutDemo() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function synchronizeMotion() {
      window.clearInterval(timer);
      if (!preference.matches) {
        timer = window.setInterval(() => setIndex((current) => (current + 1) % checkouts.length), 2_400);
      }
    }

    synchronizeMotion();
    preference.addEventListener("change", synchronizeMotion);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener("change", synchronizeMotion);
    };
  }, []);

  const checkout = checkouts[index];
  return (
    <div className="checkout-demo grid gap-2.5">
      <div className="checkout-flags flex justify-center gap-2">
        {checkouts.map(({ flag }, flagIndex) => (
          <Image
            key={flag}
            className={flagIndex === index ? "is-active" : undefined}
            src={diagnosticAssets.flags[flag]}
            width={28}
            height={19}
            alt=""
            unoptimized
          />
        ))}
      </div>
      <div className="checkout-example checkout-transition grid" key={checkout.path}>
        <div className="checkout-url">pay.mundpay.com/<b>{checkout.path}</b></div>
        <div className="checkout-header flex items-center justify-between gap-2.5">
          <div>
            <p className="checkout-product">Tráfego Pro</p>
            <p className="checkout-description">{checkout.description}</p>
          </div>
          <p className="checkout-price">{checkout.price}</p>
        </div>
        <div className="checkout-methods flex gap-1.5">
          {checkout.methods.map((method) => <span key={method}>{method}</span>)}
        </div>
        <div className="checkout-button">{checkout.action}</div>
      </div>
    </div>
  );
}
