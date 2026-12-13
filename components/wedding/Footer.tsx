"use client";

import { weddingData } from "@/data/wedding";
import { useLanguage } from "@/lib/LanguageContext";

export const Footer = () => {
  const { t, lang } = useLanguage();
  const brideName =
    weddingData.couple.brideShort.charAt(0).toUpperCase() +
    weddingData.couple.brideShort.slice(1);
  const groomName =
    weddingData.couple.groomShort.charAt(0).toUpperCase() +
    weddingData.couple.groomShort.slice(1);

  return (
    <footer className="border-t border-wedding-gold/10 px-4 py-10 text-center">
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="mx-auto mb-5 h-px w-16 bg-wedding-gold/25" />
        <p className="font-script text-3xl text-wedding-gold">
          {brideName}{" "}
          <span className="text-xl opacity-50">&</span> {groomName}
        </p>
        <p className="text-[0.58rem] uppercase leading-5 tracking-[0.16em] text-wedding-text/55 sm:text-[0.65rem]">
          {t("footer")} {weddingData.parents.combined[lang]}
        </p>
        <div className="pt-3 text-[0.52rem] uppercase tracking-[0.18em] text-wedding-text/35 sm:text-[0.58rem]">
          &copy; 2026 {weddingData.title[lang]}<br />
          Built by Aiman
        </div>
      </div>
    </footer>
  );
};
