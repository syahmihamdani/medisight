import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { en, type TranslationKey } from "./translations/en";
import { id } from "./translations/id";

export type Language = "en" | "id";

const translations: Record<Language, Record<string, string>> = { en, id };

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey, replacements?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem("physimetric_lang") || localStorage.getItem("medisight_lang");
    return (saved === "id" ? "id" : "en") as Language;
  });

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("physimetric_lang", newLang);
  }, []);

  const t = useCallback(
    (key: TranslationKey, replacements?: Record<string, string | number>): string => {
      let text = translations[lang]?.[key] ?? translations.en[key] ?? key;
      if (replacements) {
        for (const [placeholder, value] of Object.entries(replacements)) {
          text = text.replace(new RegExp(`\\{\\{${placeholder}\\}\\}`, "g"), String(value));
        }
      }
      return text;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
