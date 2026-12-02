"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { diagnosticFormFeedback } from "@/lib/site/locales/pt-BR/diagnostic";
import { submitLead } from "@/libs/leadCaptureApi";
import { useDiagnosticFormCompletion } from "../DiagnosticInteractions";
import { DiagnosticArrowIcon } from "../icons/DiagnosticArrowIcon";
import { DiagnosticCheckIcon } from "../icons/DiagnosticCheckIcon";
import { DiagnosticLockIcon } from "../icons/DiagnosticLockIcon";
import { DiagnosticFormSuccess } from "./DiagnosticFormSuccess";
import { DiagnosticQualification } from "./DiagnosticQualification";
import { emptyQualification, revenueOptions } from "./form-options";

const contactFields = [
  { name: "name", label: "Nome", type: "text", autoComplete: "name", placeholder: "Seu nome", error: "Escreva o seu nome." },
  { name: "whatsapp", label: "WhatsApp", type: "tel", autoComplete: "tel", placeholder: "(21) 99999-9999", error: "Confira o número com DDD." },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email", placeholder: "voce@empresa.com", error: "Confira o e-mail." },
] as const;

type ContactField = (typeof contactFields)[number]["name"];
type Contact = Record<ContactField, string>;
type Step = "qualification" | "contact" | "success";

function formatWhatsapp(value: string) {
  const input = value.replace(/\D/g, "");
  const local = input.length > 11 && input.startsWith("55") ? input.slice(2) : input;
  const digits = local.slice(0, 11);
  if (digits.length > 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, -4) + "-" + digits.slice(-4);
  if (digits.length > 2) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
  return digits;
}

const primaryButton = "diagnostic-button button-primary inline-flex w-full items-center justify-center gap-3";

export function DiagnosticForm() {
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);
  const [step, setStep] = useState<Step>("qualification");
  const [profile, setProfile] = useState(emptyQualification);
  const [contact, setContact] = useState<Contact>({ name: "", whatsapp: "", email: "" });
  const [invalid, setInvalid] = useState<ContactField[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submissionFailed, setSubmissionFailed] = useState(false);
  const { setCompleted } = useDiagnosticFormCompletion();
  const ready = Boolean(profile.revenue && profile.platform && profile.abroad);
  const qualified = revenueOptions.find((option) => option.value === profile.revenue)?.qualified ?? false;

  useEffect(() => {
    if (step === "contact") nameInput.current?.focus({ preventScroll: true });
    if (step === "success") {
      cardRef.current?.scrollIntoView({ block: "start" });
      cardRef.current?.querySelector<HTMLElement>("#diagnostic-form-success")?.focus({ preventScroll: true });
    }
  }, [step]);

  function updateContact(name: ContactField, value: string) {
    setContact((current) => ({ ...current, [name]: name === "whatsapp" ? formatWhatsapp(value) : value }));
    setInvalid((current) => current.filter((field) => field !== name));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || step !== "contact" || inFlight.current) return;

    const name = contact.name.trim();
    const whatsapp = contact.whatsapp.replace(/\D/g, "");
    const email = contact.email.trim();
    const valid = {
      name: name.length >= 2 && name.length <= 120,
      whatsapp: /^[1-9]\d{9,10}$/.test(whatsapp),
      email: email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email),
    };
    const errors = contactFields.map(({ name }) => name).filter((name) => !valid[name]);
    setInvalid(errors);
    const first = errors[0];
    if (first) {
      const input = formRef.current?.elements.namedItem(first);
      if (input instanceof HTMLInputElement) input.focus();
      return;
    }

    inFlight.current = true;
    setSubmitting(true);
    setSubmissionFailed(false);
    try {
      await submitLead({ name, whatsapp: "+55" + whatsapp, email, source: "diagnostic" });
      setStep("success");
      setCompleted(true);
    } catch {
      setSubmissionFailed(true);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  const isQualification = step === "qualification";
  return (
    <div className="diagnostic-form" id="form" ref={cardRef}>
      <form noValidate onSubmit={submit} ref={formRef} aria-busy={submitting}>
        {step === "success" ? (
          <DiagnosticFormSuccess name={contact.name} qualified={qualified} />
        ) : (
          <div className="form-step" key={step}>
            <div className="form-heading flex items-start justify-between gap-3.5">
              <div>
                <p className="form-title">{isQualification ? "Solicite seu diagnóstico" : "Para quem o especialista liga?"}</p>
                <p className="form-description">{isQualification
                  ? "Individual, com um especialista em direct response."
                  : "Ele te chama no WhatsApp com a conta pronta."}</p>
              </div>
              <span className="form-step-number">{isQualification ? "1 de 2" : "2 de 2"}</span>
            </div>
            <div className="form-progress" aria-hidden="true"><i className={isQualification ? "" : "is-complete"} /></div>

            {isQualification ? (
              <>
                <DiagnosticQualification fields={profile} onChange={(name, value) => setProfile((current) => ({ ...current, [name]: value }))} />
                <button className={primaryButton} type="button" disabled={!ready} onClick={() => setStep("contact")}>
                  <span>Continuar</span><DiagnosticArrowIcon />
                </button>
                <p className="form-note"><DiagnosticCheckIcon />Menos de 2 minutos. Sem custo e sem compromisso.</p>
              </>
            ) : (
              <>
                {contactFields.map((field) => {
                  const fieldInvalid = invalid.includes(field.name);
                  return (
                    <label className={"form-field" + (fieldInvalid ? " has-error" : "")} key={field.name}>
                      <span>{field.label}</span>
                      <input
                        ref={field.name === "name" ? nameInput : undefined}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        aria-invalid={fieldInvalid}
                        aria-describedby={fieldInvalid ? "diagnostic-error-" + field.name : undefined}
                        value={contact[field.name]}
                        onChange={(event) => updateContact(field.name, event.currentTarget.value)}
                        disabled={submitting}
                        maxLength={field.name === "name" ? 120 : field.name === "email" ? 254 : undefined}
                        required
                      />
                      <small id={"diagnostic-error-" + field.name}>{field.error}</small>
                    </label>
                  );
                })}
                <div className="flex items-center gap-2.5">
                  <button className="form-back" type="button" disabled={submitting} onClick={() => setStep("qualification")}>Voltar</button>
                  <button className={primaryButton} type="submit" disabled={submitting}>
                    <span>{submitting ? diagnosticFormFeedback.submitting : "Solicitar meu diagnóstico"}</span><DiagnosticArrowIcon />
                  </button>
                </div>
                {submissionFailed && <p role="alert" className="form-note text-red-300">{diagnosticFormFeedback.error}</p>}
                <p className="form-note"><DiagnosticLockIcon />Seus dados ficam com a Mundpay e servem só para este diagnóstico, conforme a LGPD.</p>
              </>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
