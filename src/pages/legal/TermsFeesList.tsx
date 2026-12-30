import { useTranslation } from "react-i18next";

const fees = [
  { key: "globalSale", amount: "9,90% + US$ 1,00" },
  { key: "brazilCard", amount: "7,99% + R$ 1,50" },
  { key: "pix", amount: "5,99% + R$ 1,50" },
  { key: "domesticWithdrawal", amount: "R$ 7,90" },
  { key: "internationalWithdrawal", amount: "US$ 3,00" },
] as const;

export function TermsFeesList() {
  const { t } = useTranslation(undefined, { keyPrefix: "legal.pages.termsOfUse.fees" });

  return (
    <>
      <h3>{t("title")}</h3>
      <ul>
        {fees.map(({ key, amount }) => (
          <li key={key}>{t(key, { amount })}</li>
        ))}
      </ul>
    </>
  );
}
