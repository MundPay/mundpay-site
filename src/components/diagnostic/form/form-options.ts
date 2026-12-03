export type Qualification = {
  revenue: string;
  platform: string;
  abroad: string;
};

export const emptyQualification: Qualification = { revenue: "", platform: "", abroad: "" };

export const revenueOptions = [
  { value: "ate-10k", label: "Até R$ 10 mil", qualified: false },
  { value: "10k-50k", label: "R$ 10 a 50 mil", qualified: false },
  { value: "50k-200k", label: "R$ 50 a 200 mil", qualified: true },
  { value: "200k-1m", label: "R$ 200 mil a 1 mi", qualified: true },
  { value: "1m+", label: "Acima de R$ 1 milhão", qualified: true },
];

export const platformOptions = [
  { value: "Hotmart", label: "Hotmart" },
  { value: "Kiwify", label: "Kiwify" },
  { value: "Hubla", label: "Hubla" },
  { value: "Cakto", label: "Cakto" },
  { value: "Outra", label: "Outra" },
  { value: "Ainda nao vendo", label: "Ainda não" },
];

export const abroadOptions = [
  { value: "sim", label: "Sim" },
  { value: "quero", label: "Quero começar" },
  { value: "nao", label: "Só Brasil" },
];
