"use client";

import { weddingData } from "@/data/wedding";
import { useLanguage } from "@/lib/LanguageContext";

export const Footer = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="py-12 px-4 bg-wedding-bg text-center border-t border-wedding-gold/10">
      <div className="max-w-4xl mx-auto space-y-4">
        <p className="font-script text-2xl text-wedding-gold">
          {weddingData.couple.brideShort} & {weddingData.couple.groomShort}
        </p>
        <p className="text-sm text-wedding-text opacity-70 tracking-widest uppercase">
          {t("footer")} {weddingData.parents.combined[lang]}
        </p>
        <div className="pt-8 text-[10px] text-wedding-text opacity-40 uppercase tracking-[0.2em]">
          &copy; 2026 {weddingData.title[lang]}
        </div>
      </div>
    </footer>
  );
};
