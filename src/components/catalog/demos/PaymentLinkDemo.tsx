/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useState, type CSSProperties } from "react";
import { paymentLinkExamples } from "@/lib/catalog/payment-link-examples";
import { useDemoAutoplay } from "./useDemoAutoplay";

const stepCount = 7;

import { SplitHeading } from "../SplitHeading";

export function PaymentLinkDemo() {
  const [current, setCurrent] = useState(0);
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState(false);
  const example = paymentLinkExamples[current];
  const paid = step >= 5;
  const advance = useCallback(() => {
    if (step === stepCount - 1) {
      setCurrent((value) => manual ? value : (value + 1) % paymentLinkExamples.length);
      setStep(0);
    } else {
      setStep(step + 1);
    }
  }, [manual, step]);
  const demo = useDemoAutoplay<HTMLDivElement>(!manual || step < stepCount - 1, step >= 5 ? 2200 : 1000, advance);

  function select(index: number) {
    setManual(true);
    setCurrent(index);
    setStep(3);
  }

  function pay() {
    setStep(stepCount - 1);
  }
  return (
    <section className="demo lkx" aria-labelledby="lkxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Na prática —</p>
            <SplitHeading id="lkxT" lines={["Um link na conversa.", "O checkout no país de quem clicou."]} />
          </div>
          <p className="lede rv">Escolha quem está comprando. O link é o mesmo; quem abre no México vê peso e OXXO, em Portugal vê euro e MB WAY, nos Estados Unidos vê dólar e Apple Pay.</p>
        </div>
        <div className={"lkx__ui rv" + (step >= 3 ? " opened" : "")} id="lkx" ref={demo}>
          <div className="dx__bar">
            <div className="dx__chips" role="tablist" aria-label="Quem está comprando">
              <button type="button" role="tab" aria-selected={current === 0} onClick={() => select(0)}>
                <img src="/assets/catalog/flags/mx.svg" alt="" />
                México
              </button>
              <button type="button" role="tab" aria-selected={current === 1} onClick={() => select(1)}>
                <img src="/assets/catalog/flags/pt.svg" alt="" />
                Portugal
              </button>
              <button type="button" role="tab" aria-selected={current === 2} onClick={() => select(2)}>
                <img src="/assets/catalog/flags/us.svg" alt="" />
                Estados Unidos
              </button>
            </div>
            <span className="dx__live">
              <i />
              simulação
            </span>
          </div>
          <div className="lkx__grid">
            <div className="lkx__phone">
              <div className="lkx__top">
                <span className="lkx__av" id="lkxAv">{example.nome[0]}</span>
                <div>
                  <b id="lkxNome">{example.nome}</b>
                  <small id="lkxOn">{step >= 3 && !paid ? "abriu o link" : "online"}</small>
                </div>
              </div>
                            <div className="lkx__msgs" id="lkxMsgs" aria-live="polite" key={current}>
                {step >= 1 && <div className="lkx__m in">{example.q}</div>}
                {step >= 2 && <div className="lkx__m out in">{example.r}</div>}
                {step >= 3 && (
                  <div className="lkx__m out link in">
                    <span className="lkx__card">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                      <span><b>Mentoria High Ticket</b><small>{example.preco} · pay.mundpay.com</small></span>
                    </span>
                    <u>pay.mundpay.com/l/mentoria</u>
                  </div>
                )}
                {step >= 6 && <div className="lkx__m in">{example.ok}</div>}
              </div>
              <div className="lkx__type">
                <span id="lkxTyping">Mensagem</span>
                <i />
              </div>
            </div>
            <div className="lkx__ck">
              <div className={paid ? "lkx__toast in" : "lkx__toast"} id="lkxToast" hidden={!paid}>
                <i />
                <span>
                  <b>Pagamento confirmado</b>
                  <small id="lkxToastS">{example.preco} · {example.pnome} · {example.m}</small>
                </span>
              </div>
              <div className="lkx__pane" hidden={current !== 0}>
                <div className="cm" data-cm="" data-modo="link" data-tipo="dinheiro" dir="ltr">
                  <div className="ck__chrome">
                    <i />
                    <i />
                    <i />
                    <span className="ck__url">pay.mundpay.com/es/mentoria</span>
                  </div>
                  <div className="cm__head">
                    <span className="ck__thumb">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                    </span>
                    <div className="cm__prod">
                      <b>Mentoria High Ticket</b>
                      <small>12 semanas · acceso inmediato</small>
                    </div>
                    <div className="cm__price">
                      <b>$9,387.00</b>
                      <small>MXN</small>
                    </div>
                  </div>
                  <div className="cm__body">
                    <div className="cm__f">
                      <span>Nombre completo</span>
                      <i>Sofía Hernández</i>
                    </div>
                    <div className="cm__f">
                      <span>Correo electrónico</span>
                      <i>sofia.hdz@gmail.com</i>
                    </div>
                    <p className="cm__lab">Método de pago</p>
                    <div className="cm__ms">
                      <span className="cm__m on" data-m="OXXO" data-t="dinheiro" title="Ver OXXO" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(214, 0, 28)","color":"rgb(255, 255, 255)"} as CSSProperties}>OXXO</b>
                        </span>
                        <em>OXXO</em>
                      </span>
                      <span className="cm__m" data-m="SPEI" data-t="instantaneo" title="Ver SPEI" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(31, 59, 115)","color":"rgb(255, 255, 255)"} as CSSProperties}>SPEI</b>
                        </span>
                        <em>SPEI</em>
                      </span>
                      <span className="cm__m" data-m="CoDi" data-t="instantaneo" title="Ver CoDi" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(0, 80, 122)","color":"rgb(255, 255, 255)"} as CSSProperties}>CoDi</b>
                        </span>
                        <em>CoDi</em>
                      </span>
                      <span className="cm__m" data-m="Mercado Pago" data-t="carteira" title="Ver Mercado Pago" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/mercadopago.svg" alt="" loading="lazy" />
                        </span>
                        <em>Mercado Pago</em>
                      </span>
                      <span className="cm__m" data-m="Visa" data-t="cartao" title="Ver Visa" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/visa.svg" alt="" loading="lazy" />
                        </span>
                        <em>Tarjeta</em>
                      </span>
                      <span className="cm__m" data-m="Apple Pay" data-t="carteira" title="Ver Apple Pay" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/applepay.svg" alt="" loading="lazy" />
                        </span>
                        <em>Apple Pay</em>
                      </span>
                    </div>
                    <button type="button" className="cm__buy" onClick={pay}>Finalizar compra</button>
                    <p className="cm__safe">
                      <svg viewBox="0 0 10 12" aria-hidden="true">
                        <rect x="1" y="5" width="8" height="6" rx="1.5" />
                        <path d="M3 5V3.5a2 2 0 014 0V5" />
                      </svg>
                      Compra segura
                    </p>
                  </div>
                  <div className="cm__res in" hidden={!paid}>
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </i>
                    <b data-ok="Pago aprobado" data-code="Código de pago generado">Pago aprobado</b>
                    <span data-cm-code="" />
                  </div>
                </div>
              </div>
              <div className="lkx__pane" hidden={current !== 1}>
                <div className="cm" data-cm="" data-modo="link" data-tipo="carteira" dir="ltr">
                  <div className="ck__chrome">
                    <i />
                    <i />
                    <i />
                    <span className="ck__url">pay.mundpay.com/pt-pt/mentoria</span>
                  </div>
                  <div className="cm__head">
                    <span className="ck__thumb">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                    </span>
                    <div className="cm__prod">
                      <b>Mentoria High Ticket</b>
                      <small>12 semanas · acesso imediato</small>
                    </div>
                    <div className="cm__price">
                      <b>457,00 €</b>
                      <small>EUR</small>
                    </div>
                  </div>
                  <div className="cm__body">
                    <div className="cm__f">
                      <span>Nome completo</span>
                      <i>Inês Marques</i>
                    </div>
                    <div className="cm__f">
                      <span>E-mail</span>
                      <i>ines.marques@sapo.pt</i>
                    </div>
                    <p className="cm__lab">Método de pagamento</p>
                    <div className="cm__ms">
                      <span className="cm__m on" data-m="MB WAY" data-t="carteira" title="Ver MB WAY" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(208, 2, 27)","color":"rgb(255, 255, 255)"} as CSSProperties}>MB WAY</b>
                        </span>
                        <em>MB WAY</em>
                      </span>
                      <span className="cm__m" data-m="Multibanco" data-t="dinheiro" title="Ver Multibanco" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(26, 95, 180)","color":"rgb(255, 255, 255)"} as CSSProperties}>MB</b>
                        </span>
                        <em>Multibanco</em>
                      </span>
                      <span className="cm__m" data-m="Visa" data-t="cartao" title="Ver Visa" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/visa.svg" alt="" loading="lazy" />
                        </span>
                        <em>Cartão</em>
                      </span>
                      <span className="cm__m" data-m="Apple Pay" data-t="carteira" title="Ver Apple Pay" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/applepay.svg" alt="" loading="lazy" />
                        </span>
                        <em>Apple Pay</em>
                      </span>
                      <span className="cm__m" data-m="Google Pay" data-t="carteira" title="Ver Google Pay" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/googlepay.svg" alt="" loading="lazy" />
                        </span>
                        <em>Google Pay</em>
                      </span>
                    </div>
                    <button type="button" className="cm__buy" onClick={pay}>Concluir compra</button>
                    <p className="cm__safe">
                      <svg viewBox="0 0 10 12" aria-hidden="true">
                        <rect x="1" y="5" width="8" height="6" rx="1.5" />
                        <path d="M3 5V3.5a2 2 0 014 0V5" />
                      </svg>
                      Pagamento seguro
                    </p>
                  </div>
                  <div className="cm__res in" hidden={!paid}>
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </i>
                    <b data-ok="Pagamento aprovado" data-code="Referência gerada">Pagamento aprovado</b>
                    <span data-cm-code="" />
                  </div>
                </div>
              </div>
              <div className="lkx__pane" hidden={current !== 2}>
                <div className="cm" data-cm="" data-modo="link" data-tipo="carteira" dir="ltr">
                  <div className="ck__chrome">
                    <i />
                    <i />
                    <i />
                    <span className="ck__url">pay.mundpay.com/en/mentoria</span>
                  </div>
                  <div className="cm__head">
                    <span className="ck__thumb">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                    </span>
                    <div className="cm__prod">
                      <b>Mentoria High Ticket</b>
                      <small>12 weeks · instant access</small>
                    </div>
                    <div className="cm__price">
                      <b>$497.00</b>
                      <small>USD</small>
                    </div>
                  </div>
                  <div className="cm__body">
                    <div className="cm__f">
                      <span>Full name</span>
                      <i>Olivia Carter</i>
                    </div>
                    <div className="cm__f">
                      <span>Email</span>
                      <i>olivia.carter@gmail.com</i>
                    </div>
                    <p className="cm__lab">Payment method</p>
                    <div className="cm__ms">
                      <span className="cm__m on" data-m="Apple Pay" data-t="carteira" title="Ver Apple Pay" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/applepay.svg" alt="" loading="lazy" />
                        </span>
                        <em>Apple Pay</em>
                      </span>
                      <span className="cm__m" data-m="ACH Direct Debit" data-t="debito" title="Ver ACH Direct Debit" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <b style={{"backgroundImage":"initial","backgroundPositionX":"initial","backgroundPositionY":"initial","backgroundSize":"initial","backgroundRepeat":"initial","backgroundAttachment":"initial","backgroundOrigin":"initial","backgroundClip":"initial","backgroundColor":"rgb(31, 59, 115)","color":"rgb(255, 255, 255)"} as CSSProperties}>ACH</b>
                        </span>
                        <em>ACH Direct Debit</em>
                      </span>
                      <span className="cm__m" data-m="Cash App Pay" data-t="carteira" title="Ver Cash App Pay" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/cashapp.svg" alt="" loading="lazy" />
                        </span>
                        <em>Cash App Pay</em>
                      </span>
                      <span className="cm__m" data-m="Venmo" data-t="carteira" title="Ver Venmo" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/venmo.svg" alt="" loading="lazy" />
                        </span>
                        <em>Venmo</em>
                      </span>
                      <span className="cm__m" data-m="Klarna" data-t="parcelado" title="Ver Klarna" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/klarna.svg" alt="" loading="lazy" />
                        </span>
                        <em>Klarna</em>
                      </span>
                      <span className="cm__m" data-m="Visa" data-t="cartao" title="Ver Visa" aria-disabled="true">
                        <span className="mlogo mlogo--sm">
                          <img src="/assets/catalog/brands/visa.svg" alt="" loading="lazy" />
                        </span>
                        <em>Card</em>
                      </span>
                    </div>
                    <button type="button" className="cm__buy" onClick={pay}>Complete purchase</button>
                    <p className="cm__safe">
                      <svg viewBox="0 0 10 12" aria-hidden="true">
                        <rect x="1" y="5" width="8" height="6" rx="1.5" />
                        <path d="M3 5V3.5a2 2 0 014 0V5" />
                      </svg>
                      Secure checkout
                    </p>
                  </div>
                  <div className="cm__res in" hidden={!paid}>
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </i>
                    <b data-ok="Payment approved" data-code="Payment code created">Payment approved</b>
                    <span data-cm-code="" />
                  </div>
                </div>
              </div>
              <p className="lkx__url">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M10 14a4.5 4.5 0 006.4 0l3-3a4.5 4.5 0 00-6.4-6.4l-1.2 1.2" />
                  <path d="M14 10a4.5 4.5 0 00-6.4 0l-3 3a4.5 4.5 0 006.4 6.4l1.2-1.2" />
                </svg>
                {"O mesmo link para os três: "}
                <b>pay.mundpay.com/l/mentoria</b>
              </p>
            </div>
          </div>
          <p className="fine">Simulação. Pessoas, produto e valores ilustrativos; a disponibilidade de cada método varia por país.</p>
        </div>
      </div>
    </section>
  );
}
