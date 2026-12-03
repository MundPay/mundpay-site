import type { Metadata } from "next";
import { slides } from "@/content/guia";
import { SlideDeck } from "./_components/slide-deck";

// Guia do template em slides. Material de onboarding — removível (ver CLAUDE.md).
export const metadata: Metadata = { title: "Guia do template · MundPay App" };

export default function GuiaPage() {
  return <SlideDeck slides={slides} />;
}
