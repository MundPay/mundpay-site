import Image from "next/image";
import { diagnosticAssets } from "./assets";
import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";

const awards = [10, 20, 100];

export function DiagnosticAwards() {
  return (
    <section className="diagnostic-section section-alternate relative" id="awards">
      <div className="diagnostic-wrap mx-auto">
        <DiagnosticSectionHeading
          number="04"
          label="Mundpay Awards"
          title={<>Cada fronteira cruzada <em>vira uma placa.</em></>}
          description="Os marcos são em dólar. A placa chega na sua casa com o valor emoldurado, para lembrar o dia em que a sua operação deixou de ser só brasileira."
        />
        <div className="award-list">
          {awards.map((award, index) => (
            <figure className="relative overflow-hidden" key={award} data-reveal>
              <Image
                src={diagnosticAssets.awards + "/award-" + award + "k-usd.jpg"}
                width={672}
                height={900}
                alt={`Placa Mundpay de US$ ${award} mil`}
                unoptimized
              />
              <figcaption><small>Marco 0{index + 1}</small><b>US$ {award} mil</b></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
