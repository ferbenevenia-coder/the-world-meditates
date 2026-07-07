import React, { createContext, useCallback, useContext, useState } from "react";

import { Lang, TranslationKey, translations } from "@/constants/translations";

type LanguageContextValue = {
  lang: Lang;
  hasEnteredApp: boolean;
  enterApp: (lang: Lang) => void;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  hasEnteredApp: false,
  enterApp: () => {},
  setLang: () => {},
  t: (key) => translations.en[key],
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [hasEnteredApp, setHasEnteredApp] = useState(false);

  const enterApp = useCallback((selectedLang: Lang) => {
    setLang(selectedLang);
    setHasEnteredApp(true);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => translations[lang][key] ?? translations.en[key],
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, hasEnteredApp, enterApp, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
