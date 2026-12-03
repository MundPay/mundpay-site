"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SiteLogo } from "@/components/site/SiteLogo";
import { defaultLanguage, languages, normalizeLanguage } from "@/lib/site/locales";
import { getLocalizedPath, localizeHref, resolveSiteRoute } from "@/lib/site/routes";
import { cn } from "@/lib/utils";
import { captureCampaignParams, withCampaignParams } from "@/libs/campaignParams";
import { LanguageSwitcher } from "./LanguageSwitcher";

const surface = "flex min-h-14 rounded-[32px] border border-white/[0.04] bg-[linear-gradient(180deg,rgb(11,11,14)_0%,#050700_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.1)]";

export function SupportNavbar({ kind }: { kind: "help" | "legal" }) {
  const { t, i18n } = useTranslation();
  const locale = normalizeLanguage(i18n.resolvedLanguage) ?? defaultLanguage;
  const route = resolveSiteRoute(usePathname());
  const query = useSearchParams().toString();
  const params = new URLSearchParams(query);
  params.delete("lang");
  const links = route ? languages.map((language) => ({
    locale: language,
    href: getLocalizedPath(route, language) + (params.size ? "?" + params : ""),
  })) : [];
  const legal = kind === "legal";
  const homeHref = localizeHref("/", locale);
  const registerHref = "https://app.mundpay.com/register";

  useEffect(() => {
    captureCampaignParams();
  }, [query]);

  return (
    <header className={cn("sticky top-0 z-30 bg-mundpay-ink/95 backdrop-blur-md", legal && "border-b border-mundpay-cream/[0.03]")}>
      <div className={cn("mx-auto flex w-full max-w-[1175px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-5 md:px-0", legal ? "py-5" : "py-2")}>
        <nav className={surface + " min-w-0 items-center px-2 py-2 sm:px-4"}>
          <SiteLogo href={legal ? homeHref : localizeHref("/help", locale)} className="h-auto w-[90px] min-[380px]:w-31 sm:w-36" />
          <span aria-hidden="true" className="mx-4 hidden h-4 w-px shrink-0 bg-mundpay-cream/10 sm:block" />
          <span className="hidden shrink-0 font-instrument-serif text-[15px] italic leading-none text-mundpay-cream sm:inline">
            {t(legal ? "home.nav.legalAreaLabel" : "home.nav.helpAreaLabel")}
          </span>
          <span aria-hidden="true" className="mx-5 hidden h-4 w-px shrink-0 bg-mundpay-cream/10 md:block" />
          <Link href={homeHref} className="hidden h-10 items-center rounded-full px-3 font-space-grotesk text-[16px] font-medium leading-none tracking-[-0.02em] text-mundpay-cream/75 transition hover:text-mundpay-cream md:flex">
            {t("home.nav.knowMundpay")}
          </Link>
        </nav>
        <div className={surface + " shrink-0 items-center gap-1 p-1.5 font-space-grotesk text-[13px] font-bold uppercase leading-none tracking-[-0.03em] max-sm:[&_details]:w-11 sm:text-[16px]"}>
          <LanguageSwitcher current={locale} label={t("home.nav.languageSelectLabel")} links={links} />
          <a href="https://app.mundpay.com/login" target="_blank" rel="noopener"
            className="flex h-10 items-center justify-center rounded-full px-1.5 text-mundpay-cream transition hover:bg-mundpay-cream/5 min-[380px]:px-3 sm:px-4">
            {t("home.nav.logIn")}
          </a>
          <a href={registerHref} target="_blank" rel="noopener"
            onClick={(event) => { event.currentTarget.href = withCampaignParams(registerHref); }}
            className="flex h-10 items-center justify-center rounded-full bg-mundpay-lime/[0.02] px-1.5 text-mundpay-cream transition hover:bg-mundpay-lime/10 min-[380px]:px-3 sm:px-4">
            {t("home.nav.signUp")}
          </a>
        </div>
      </div>
    </header>
  );
}
