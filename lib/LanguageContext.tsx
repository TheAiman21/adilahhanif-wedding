"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { weddingData } from "@/data/wedding";

type Language = "en" | "ms";

export type TranslationKey = keyof typeof weddingData.translations.en;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: keyof typeof weddingData.translations.en) => {
    return weddingData.translations[lang][key] || weddingData.translations.en[key];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
