"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { LanguageChevronIcon } from "@/components/icons/LanguageChevronIcon";
import { rememberLanguage } from "@/lib/site/browser-language";
import type { SiteLocale } from "@/lib/site/locales";
import { cn } from "@/lib/utils";

const options = {
  "pt-BR": { label: "Português", short: "PT", flag: "/assets/flags/brazil.avif" },
  en: { label: "English", short: "EN", flag: "/assets/flags/united-states.png" },
  es: { label: "Español", short: "ES", flag: undefined },
} as const;

export type LanguageLink = { locale: SiteLocale; href: string };

type LanguageSwitcherProps = {
  current: SiteLocale;
  label: string;
  links: LanguageLink[];
  compact?: boolean;
  isLight?: boolean;
};

function selectLanguage(event: MouseEvent<HTMLAnchorElement>, locale: SiteLocale) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  rememberLanguage(locale);
  event.currentTarget.hash = window.location.hash;
}

function LanguageFlag({ language }: { language: SiteLocale }) {
  const { flag, short } = options[language];
  return flag ? (
    <Image src={flag} alt="" width={20} height={20} unoptimized className="size-5 rounded-full object-cover" />
  ) : (
    <span className="flex size-5 items-center justify-center text-[10px] font-semibold">{short}</span>
  );
}

export function LanguageSwitcher({ current, label, links, compact = false, isLight = false }: LanguageSwitcherProps) {
  return (
    <details
      className={compact ? "group relative h-10 w-11 shrink-0" : "group relative h-10 w-[78px] shrink-0"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
        event.stopPropagation();
        event.preventDefault();
      }}
    >
      <summary
        aria-label={label + " (" + options[current].label + ")"}
        className={cn("flex h-full cursor-pointer list-none items-center justify-center gap-1.5 rounded-full transition-colors focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-mundpay-lime [&::-webkit-details-marker]:hidden",
          isLight ? "text-mundpay-ink hover:bg-mundpay-ink/5" : "text-mundpay-cream hover:bg-mundpay-cream/5")}
      >
        <LanguageFlag language={current} />
        <LanguageChevronIcon className="size-3 transition-transform group-open:rotate-180" />
      </summary>
      <ul
        aria-label={label}
        className={cn("absolute left-0 top-[46px] z-50 min-w-[78px] overflow-hidden rounded-xl border py-1 shadow-[0_14px_28px_rgba(0,0,0,0.24)]",
          isLight ? "border-mundpay-ink/10 bg-mundpay-cream" : "border-mundpay-cream/12 bg-mundpay-ink")}
      >
        {links.map(({ locale, href }) => (
          <li key={locale}>
            <a
              href={href}
              hrefLang={locale}
              lang={locale}
              aria-label={options[locale].label}
              aria-current={locale === current ? "true" : undefined}
              onClick={(event) => selectLanguage(event, locale)}
              className={cn("flex h-9 items-center gap-2 px-3 text-sm font-semibold",
                locale === current ? "bg-mundpay-lime text-mundpay-ink"
                  : isLight ? "text-mundpay-ink/80 hover:bg-mundpay-ink/8 focus-visible:bg-mundpay-ink/8"
                  : "text-mundpay-cream/80 hover:bg-mundpay-cream/10 focus-visible:bg-mundpay-cream/10")}
            >
              <LanguageFlag language={locale} />
              {options[locale].short}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
