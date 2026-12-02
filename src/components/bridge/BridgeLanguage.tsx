import { useRouter } from "next/navigation";
import { rememberLanguage } from "@/lib/site/browser-language";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { useBridgeTranslation } from "./useBridgeTranslation";

const languages = [
  { code: "pt-BR", label: "PT, Português", short: "PT" },
  { code: "en", label: "EN, English", short: "EN" },
  { code: "es", label: "ES, Español", short: "ES" },
] as const;

export function BridgeLanguage() {
  const { t, language } = useBridgeTranslation();
  const router = useRouter();

  function selectLanguage(next: SiteLocale) {
    if (next === language) return;
    rememberLanguage(next);
    const params = new URLSearchParams(window.location.search);
    params.delete("lang");
    const href = localizeHref("/bridge", next) + (params.size ? "?" + params : "") + window.location.hash;
    router.push(href, { scroll: false });
  }

  return (
    <div className="lang" role="group" aria-label={t("lang_label")}>
      {languages.map(({ code, label, short }) => (
        <button key={code} type="button" lang={code} aria-label={label} aria-pressed={language === code} onClick={() => selectLanguage(code)}>
          {short}
        </button>
      ))}
    </div>
  );
}
