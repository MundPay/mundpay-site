"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SiteLogo } from "@/components/site/SiteLogo";
import { languages, type SiteLocale } from "@/lib/site/locales";
import { nav as en } from "@/lib/site/locales/en/nav";
import { nav as pt } from "@/lib/site/locales/pt-BR/nav";
import { getLocalizedPath, localizeHref, type SiteRoute } from "@/lib/site/routes";
import { HeaderMenuLink } from "./HeaderMenuLink";
import { getNavSurfaceClassName } from "./headerNavStyles";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileHeaderMenu } from "./MobileHeaderMenu";
import { StartButton } from "./StartButton";
import { TrackOrderLink } from "./TrackOrderLink";

export type SiteHeaderProps = {
  route: SiteRoute;
  locale: SiteLocale;
  query: Record<string, string | string[] | undefined>;
  onStartNow?: () => void;
};

const authItemClass = "flex min-h-10 min-w-[72px] items-center justify-center border px-2.5 py-0.5 uppercase transition hover:bg-mundpay-lime/10";
const campaignButtonClass = "flex items-center justify-center whitespace-nowrap rounded-full bg-mundpay-lime font-space-grotesk font-bold uppercase leading-none tracking-[-0.03em] text-mundpay-ink shadow-[0_0_26px_rgba(162,208,53,0.18)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mundpay-lime";

export function SiteHeader({ route, locale, query, onStartNow }: SiteHeaderProps) {
  const labels = locale === "en" ? en : pt;
  const campaignHref = localizeHref("/lp", locale);
  const helpHref = localizeHref("/help", locale);
  const homeHref = localizeHref("/", locale);
  const [isLight, setIsLight] = useState(false);
  const onLanding = route.kind === "home" || route.kind === "campaign";
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (name === "lang" || value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) params.append(name, item);
  }
  const search = params.size ? "?" + params.toString() : "";
  const availableLocales: readonly SiteLocale[] = route.kind === "bridge" ? [...languages, "es"] : languages;
  const languageLinks = availableLocales.map((language) => ({ locale: language, href: getLocalizedPath(route, language) + search }));
  const languageProps = { current: locale, label: labels.languageSelectLabel, links: languageLinks, isLight };

  useEffect(() => {
    if (!onLanding) return;

    function updateTheme() {
      const features = document.getElementById("features1")?.getBoundingClientRect();
      setIsLight(Boolean(features && features.top <= window.innerHeight * 0.3 && features.bottom > 96));
    }

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);

    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, [onLanding]);

  const authClass = cn(authItemClass, isLight
    ? "border-mundpay-ink/10 bg-mundpay-ink/[0.02] text-mundpay-ink"
    : "border-mundpay-cream/10 bg-mundpay-lime/[0.02] text-mundpay-cream");

  return (
    <motion.header
      id="header"
      className={cn(
        "inset-x-0 z-40 w-full border-0 border-transparent transition-colors duration-500",
        onLanding ? "fixed top-9 max-[359px]:top-12" : "sticky top-0",
        isLight ? "bg-mundpay-cream" : "bg-mundpay-ink",
      )}
      initial={onLanding ? { opacity: 0, y: -12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-300 items-center justify-between px-4 py-3 xl:px-10 xl:py-5">
        {route.kind === "campaign" ? (
          <>
            <div className={getNavSurfaceClassName(isLight, "flex min-h-14 w-fit max-w-full items-center justify-between gap-2 px-2 py-1.5 sm:gap-3 sm:px-3 xl:max-w-[512.17px] xl:px-4 xl:py-2")}>
              <SiteLogo href={homeHref} dark={isLight} className="ml-1 block h-auto w-24 max-w-full object-contain sm:w-36 xl:ml-0" />
              <div className="flex items-center gap-1 xl:hidden">
                <LanguageSwitcher {...languageProps} compact />
                <StartButton href={campaignHref} label={labels.startNow} onStartNow={onStartNow} className={campaignButtonClass + " min-h-10 px-3 text-xs"} />
              </div>
            </div>
            <div className={getNavSurfaceClassName(isLight, "hidden min-h-14 items-center gap-1 p-1.5 xl:flex")}>
              <LanguageSwitcher {...languageProps} />
              <StartButton href={campaignHref} label={labels.startNow} onStartNow={onStartNow} className={campaignButtonClass + " min-h-11 px-4 text-sm sm:px-5 sm:text-[15px]"} />
            </div>
          </>
        ) : (
          <>
            <div className={getNavSurfaceClassName(isLight, "relative z-10 flex min-h-14 w-full items-center justify-between px-3 py-1.5 xl:hidden")}>
              <SiteLogo href={homeHref} dark={isLight} className="ml-1 block h-6 w-36 max-w-full object-contain" />
              <MobileHeaderMenu
                labels={labels}
                locale={locale}
                languageLinks={languageLinks}
                campaignHref={campaignHref}
                helpHref={helpHref}
                isLight={isLight}
                onStartNow={onStartNow}
              />
            </div>

            <nav aria-label={labels.mobileMenuLabel} className={getNavSurfaceClassName(isLight, "hidden min-h-14 items-center gap-3 px-4 py-2 xl:flex xl:min-w-[512.17px]")}>
              <SiteLogo href={homeHref} dark={isLight} className="block h-6 w-36 min-w-36 max-w-none shrink-0 object-contain" />
              <span aria-hidden="true" className={cn("h-4 w-px flex-none", isLight ? "bg-mundpay-ink/12" : "bg-white/12")} />
              <div className={cn("flex items-center gap-1 font-space-grotesk text-base leading-normal tracking-[-0.02em]", isLight ? "text-mundpay-ink/75" : "text-mundpay-cream/75")}>
                <HeaderMenuLink href={onLanding ? "#benefits" : homeHref + "#benefits"} isLight={isLight} label={labels.items.about} />
                <HeaderMenuLink href={localizeHref("/#cobertura", locale)} isLight={isLight} label={labels.items.globalSale} />
                <HeaderMenuLink href="https://mundpay.com/blog" isLight={isLight} label={labels.items.blog} />
                <HeaderMenuLink href={helpHref} isLight={isLight} label={labels.items.help} />
              </div>
            </nav>

            <div className={getNavSurfaceClassName(isLight, "hidden min-h-14 items-center gap-1 p-1.5 font-space-grotesk text-base font-bold uppercase leading-none tracking-[-0.03em] xl:flex xl:min-w-[456px]")}>
              <LanguageSwitcher {...languageProps} />
              <TrackOrderLink label={labels.findOrder} />
              <div className="flex flex-none items-center overflow-hidden rounded-full">
                <StartButton href={campaignHref} label={labels.signUp} onStartNow={onStartNow} className={authClass + " rounded-l-full border-r-mundpay-ink/45"} />
                <a href="https://login.mundpay.com/login" className={authClass + " rounded-r-full border-l-0"}>{labels.logIn}</a>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.header>
  );
}
