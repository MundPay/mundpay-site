/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useEffect, useRef, useState } from "react";

export function AwardsGallery() {
  const pin = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const desktop = window.matchMedia("(min-width: 1080px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function paint() {
      const section = pin.current;
      if (!section || !track) return;
      if (desktop.matches) {
        const total = Math.max(1, section.offsetHeight - innerHeight);
        const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total));
        track.style.transform = "translate3d(" + (-Math.max(0, track.scrollWidth - innerWidth + 80) * progress) + "px,0,0)";
        setIndex(Math.min(3, Math.floor(progress * 4 + .15)));
        if (bar.current) bar.current.style.transform = "scaleX(" + (.25 + progress * .75) + ")";
      } else {
        track.style.transform = "";
        const progress = track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth);
        setIndex(Math.round(progress * 3));
        if (bar.current) bar.current.style.transform = "scaleX(" + (.25 + progress * .75) + ")";
      }
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; paint(); });
    }

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    track.addEventListener("scroll", schedule, { passive: true });
    desktop.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      track.removeEventListener("scroll", schedule);
      desktop.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section className="awards" id="awards" aria-labelledby="awT">
      <div className="awards__pin" id="awardsPin" ref={pin}>
        <div className="awards__sticky">
          <div className="wrap awards__head">
            <div>
              <p className="serif eyebrow">— Mundpay Awards —</p>
              <h2 id="awT" className="h2">
                {"Cada fronteira cruzada "}
                <em>vira uma placa.</em>
              </h2>
            </div>
            <div className="awards__meta">
              <p className="lede">Quatro marcos em dólar, quatro prêmios. A placa chega em casa com dinheiro de verdade emoldurado.</p>
              <p className="awards__count">
                <b id="awNow">{String(index + 1).padStart(2, "0")}</b>
                {" / 04"}
              </p>
            </div>
          </div>
          <div className="awards__rail" id="awRail" ref={rail}>
            <figure className="plq" data-i="0">
              <div className="plq__img">
                <img src="/assets/catalog/art/award-10.jpg" alt="Placa Mundpay de US$ 10 mil com avião e passaporte" loading="lazy" />
              </div>
              <figcaption>
                <span>Marco 01 · US$ 10K</span>
                <b>
                  <small>The</small>
                  First Border
                  <em>Awards</em>
                </b>
                <i>A primeira venda que decolou.</i>
              </figcaption>
            </figure>
            <figure className="plq" data-i="1">
              <div className="plq__img">
                <img src="/assets/catalog/art/award-20.jpg" alt="Placa Mundpay de US$ 20 mil com mala e globo de vidro" loading="lazy" />
              </div>
              <figcaption>
                <span>Marco 02 · US$ 20K</span>
                <b>
                  <small>The</small>
                  Crossing
                  <em>Awards</em>
                </b>
                <i>A operação já sabe atravessar.</i>
              </figcaption>
            </figure>
            <figure className="plq" data-i="2">
              <div className="plq__img">
                <img src="/assets/catalog/art/award-100.jpg" alt="Placa Mundpay de US$ 100 mil com Estátua da Liberdade e táxi" loading="lazy" />
              </div>
              <figcaption>
                <span>Marco 03 · US$ 100K</span>
                <b>
                  <small>The</small>
                  Global Seller
                  <em>Awards</em>
                </b>
                <i>Seis dígitos em dólar.</i>
              </figcaption>
            </figure>
            <figure className="plq plq--gold" data-i="3">
              <div className="plq__img">
                <img src="/assets/catalog/art/award-200.jpg" alt="Placa dourada Mundpay de US$ 200 mil com jato e Burj Khalifa em ouro" loading="lazy" />
              </div>
              <figcaption>
                <span>Marco 04 · US$ 200K</span>
                <b>
                  <small>The</small>
                  World Class
                  <em>Awards</em>
                </b>
                <i>Ninguém chega aqui por acaso.</i>
              </figcaption>
            </figure>
          </div>
          <div className="wrap">
            <div className="awards__bar">
              <i id="awBar" ref={bar} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
