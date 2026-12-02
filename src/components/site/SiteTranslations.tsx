"use client";

import { createInstance, type ResourceLanguage } from "i18next";
import { useState, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import type { SiteLocale } from "@/lib/site/locales";

export function SiteTranslations({ children, language, messages }: {
  children: ReactNode;
  language: SiteLocale;
  messages: ResourceLanguage;
}) {
  const [instance] = useState(() => {
    const translator = createInstance();
    void translator.init({
      lng: language,
      fallbackLng: false,
      initAsync: false,
      resources: { [language]: { translation: messages } },
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
    return translator;
  });

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
