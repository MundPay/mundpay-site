import { DocumentLanguage } from "@/components/site/DocumentLanguage";
import { DiagnosticAwards } from "./DiagnosticAwards";
import { DiagnosticClosing } from "./DiagnosticClosing";
import { DiagnosticCosts } from "./DiagnosticCosts";
import { DiagnosticFaq } from "./DiagnosticFaq";
import { DiagnosticHeader, DiagnosticHero } from "./DiagnosticHero";
import { DiagnosticInteractions } from "./DiagnosticInteractions";
import { DiagnosticMechanism } from "./DiagnosticMechanism";
import { DiagnosticMobileDock } from "./DiagnosticMobileDock";
import { DiagnosticOffer } from "./DiagnosticOffer";
import { DiagnosticProof } from "./DiagnosticProof";
import { DiagnosticSupport } from "./DiagnosticSupport";
import "./styles/base.css";
import "./styles/form.css";
import "./styles/demo.css";
import "./styles/sections.css";

export function DiagnosticPage() {
  return (
    <DiagnosticInteractions>
      <DocumentLanguage locale="pt-BR" />
      <DiagnosticHeader />
      <main>
        <DiagnosticHero />
        <DiagnosticProof />
        <DiagnosticCosts />
        <DiagnosticMechanism />
        <DiagnosticSupport />
        <DiagnosticAwards />
        <DiagnosticOffer />
        <DiagnosticFaq />
        <DiagnosticClosing />
      </main>
      <footer>
        <div className="diagnostic-wrap mx-auto flex flex-wrap justify-between gap-x-6 gap-y-2.5">
          <span>Mundpay · CNPJ 55.009.285/0001-13</span>
          <span>PCI DSS · Antifraude em cada transação</span>
        </div>
      </footer>
      <DiagnosticMobileDock />
    </DiagnosticInteractions>
  );
}
