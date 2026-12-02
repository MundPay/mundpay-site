import { CatalogSignup } from "@/components/catalog/CatalogSignup";
import { DiagnosticArrowIcon } from "../icons/DiagnosticArrowIcon";
import { DiagnosticSuccessIcon } from "../icons/DiagnosticSuccessIcon";

const outcomes = {
  qualified: {
    description: "A sua operação entrou na fila do especialista. O que acontece agora:",
    steps: [
      "Ele analisa taxa, aprovação e prazo do que você vende hoje.",
      "Te chama no WhatsApp com a conta pronta.",
      "Se fizer sentido, o nosso time cuida da migração.",
    ],
  },
  selfService: {
    description: "Você já pode começar sozinho, sem mensalidade, e o time te acompanha por lá:",
    steps: [
      "Crie a conta grátis em poucos minutos.",
      "Publique o primeiro checkout no mesmo dia.",
      "Quando escalar, o especialista desenha o seu fluxo.",
    ],
  },
};

export function DiagnosticFormSuccess({ name, qualified }: { name: string; qualified: boolean }) {
  const firstName = name.trim().split(/\s+/)[0];
  const { description, steps } = qualified ? outcomes.qualified : outcomes.selfService;

  return (
    <div className="form-step form-success" aria-live="polite">
      <div className="success-mark grid place-items-center"><DiagnosticSuccessIcon /></div>
      <h3 tabIndex={-1} id="diagnostic-form-success">Recebemos, {firstName}.</h3>
      <p>{description}</p>
      <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      {!qualified && (
        <CatalogSignup
          className="diagnostic-button button-primary inline-flex w-full items-center justify-center gap-3"
          target="_blank"
          rel="noopener"
        >
          <span>Criar minha conta grátis</span><DiagnosticArrowIcon />
        </CatalogSignup>
      )}
    </div>
  );
}
