import Image from "next/image";
import { diagnosticAssets } from "./assets";

const sellers = [
  { name: "Victão", file: "victao", width: 270 },
  { name: "Filipe Santana", file: "filipe-santana", width: 288 },
  { name: "Leandro Ads", file: "leandro-ads", width: 240 },
  { name: "João Brandão", file: "joao-brandao", width: 270 },
  { name: "Matheus Wanzeller", file: "matheus-wanzeller", width: 360 },
  { name: "Moisés Vinícius", file: "moises-vinicius", width: 270 },
  { name: "Bruno Lopes", file: "bruno-lopes", width: 222 },
  { name: "Deivid Leonardi", file: "deivid-leonardi", width: 270 },
];

export function DiagnosticProof() {
  return (
    <section className="proof-strip" aria-label="Sellers">
      <div className="diagnostic-wrap mx-auto grid gap-[22px]">
        <p><b>+300 mil vendas por ano</b> em mais de 190 países. Quem roda tráfego pesado já vende com a Mundpay.</p>
        <div className="seller-list flex gap-[26px] overflow-x-auto">
          {sellers.map(({ name, file, width }) => (
            <figure className="flex shrink-0 items-center gap-3" key={file}>
              <Image src={diagnosticAssets.sellers + "/" + file + ".jpg"} alt="" width={width} height={360} unoptimized />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
