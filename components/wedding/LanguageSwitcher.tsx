"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

export const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed left-4 top-4 z-40 sm:left-6 sm:top-6">
      <motion.div
        aria-label="Language"
        className="flex rounded-full border border-wedding-gold/20 bg-white/80 p-1 shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
      >
        {(["en", "ms"] as const).map((item) => (
          <button
            key={item}
            aria-pressed={lang === item}
            onClick={() => setLang(item)}
            className={`min-w-10 rounded-full px-3 py-2 text-[0.65rem] font-bold tracking-[0.08em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50 ${
              lang === item
                ? "bg-wedding-gold text-white shadow-sm"
                : "text-wedding-gold hover:bg-wedding-gold/10"
            }`}
          >
            {item === "en" ? "EN" : "BM"}
          </button>
        ))}
      </motion.div>
    </div>
  );
};
