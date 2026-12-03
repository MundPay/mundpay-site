"use client";

import { useEffect } from "react";
import type { SiteLocale } from "@/lib/site/locales";

export function DocumentLanguage({ locale }: { locale: SiteLocale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
