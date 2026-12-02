"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MenuIcon } from "@/components/icons/MenuIcon";
import { XMarkIcon } from "@/components/icons/XMarkIcon";
import { AppDrawer } from "@/components/shared/AppDrawer";
import { cn } from "@/lib/utils";
import type { SiteLocale } from "@/lib/site/locales";
import type { nav } from "@/lib/site/locales/en/nav";
import { LanguageSwitcher, type LanguageLink } from "./LanguageSwitcher";
import { TrackOrderLink } from "./TrackOrderLink";
import { StartButton } from "./StartButton";

type MobileHeaderMenuProps = {
  labels: typeof nav;
  locale: SiteLocale;
  languageLinks: LanguageLink[];
  campaignHref: string;
  helpHref: string;
  isLight: boolean;
  onStartNow?: () => void;
};

export function MobileHeaderMenu({ labels, locale, languageLinks, campaignHref, helpHref, isLight, onStartNow }: MobileHeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const startNow = onStartNow ? () => {
    close();
    onStartNow();
  } : undefined;
  const menuLinkClass = cn(
    "flex min-h-13 items-center justify-center rounded-full border px-5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
    isLight ? "border-mundpay-ink/10 text-mundpay-ink hover:bg-mundpay-ink/5 focus-visible:outline-mundpay-ink/40"
      : "border-mundpay-cream/10 text-mundpay-cream hover:bg-mundpay-cream/5 focus-visible:outline-mundpay-cream/40",
  );

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <AppDrawer
      open={open}
      onOpenChange={setOpen}
      title={labels.mobileMenuLabel}
      tone={isLight ? "light" : "dark"}
      trigger={
        <button
          type="button"
          aria-label={labels.openMenu}
          className={cn("flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
            isLight ? "bg-mundpay-ink text-mundpay-cream focus-visible:outline-mundpay-ink/40"
              : "bg-mundpay-lime text-mundpay-ink focus-visible:outline-mundpay-lime")}
        >
          <MenuIcon className="size-5" />
        </button>
      }
    >
      <div className="flex items-center justify-between">
        <LanguageSwitcher current={locale} label={labels.languageSelectLabel} links={languageLinks} isLight={isLight} />
        <button type="button" aria-label={labels.closeMenu} className="flex size-11 items-center justify-center rounded-full hover:bg-mundpay-cream/5" onClick={close}>
          <XMarkIcon className="size-6" />
        </button>
      </div>
      <nav aria-label={labels.mobileMenuLabel} className="flex flex-col gap-2 pt-4 font-space-grotesk text-[15px] font-bold uppercase leading-none tracking-[-0.02em]">
        <TrackOrderLink label={labels.findOrder} mobile onClick={close} />
        {startNow
          ? <StartButton href={campaignHref} label={labels.startNow} onStartNow={startNow} className={menuLinkClass} />
          : <Link href={campaignHref} className={menuLinkClass} onClick={close}>{labels.startNow}</Link>}
        <a href="https://login.mundpay.com/login" className={menuLinkClass} onClick={close}>{labels.myAccount}</a>
        <Link href={helpHref} className={menuLinkClass} onClick={close}>{labels.items.help}</Link>
      </nav>
    </AppDrawer>
  );
}
