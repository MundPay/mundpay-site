import type { Metadata } from "next";
import { diagnosticAssets } from "./assets";
import { siteUrl } from "@/lib/site/metadata";

const canonical = new URL("/diagnostico", siteUrl).href;

export const diagnosticMetadata: Metadata = {
  title: "Mundpay · Venda em 190 países",
  description: "O mundo quer comprar seu produto. Seu checkout recusa. A Mundpay vende em mais de 190 países, na moeda e no método local, com 97% de aprovação e saque em D+3.",
  alternates: { canonical },
  robots: { index: false, follow: false },
  icons: [{ url: diagnosticAssets.symbol, type: "image/svg+xml" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Mundpay",
    url: canonical,
    title: "O mundo quer comprar seu produto. Seu checkout recusa.",
    description: "190+ países, 97% de aprovação, saque em D+3. Diagnóstico individual da sua operação.",
    images: [{ url: new URL(diagnosticAssets.openGraph, siteUrl).href, width: 1200, height: 628 }],
  },
};
