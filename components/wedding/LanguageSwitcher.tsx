"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

export const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed top-6 left-6 z-40">
      <motion.div 
        className="bg-white/80 backdrop-blur-md border border-wedding-gold/30 rounded-full p-1 flex shadow-lg"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <button
          onClick={() => setLang("en")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
            lang === "en" 
              ? "bg-wedding-gold text-white shadow-sm" 
              : "text-wedding-gold hover:bg-wedding-gold/10"
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLang("ms")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
            lang === "ms" 
              ? "bg-wedding-gold text-white shadow-sm" 
              : "text-wedding-gold hover:bg-wedding-gold/10"
          }`}
        >
          BM
        </button>
      </motion.div>
    </div>
  );
};
