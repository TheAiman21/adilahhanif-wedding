"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { Button } from "@/components/ui/Button";
import { Butterfly, FloralCorner } from "./FloralDecor";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export const Hero = () => {
  const { t, lang } = useLanguage();
  const scrollToMain = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-wedding-bg overflow-hidden px-4 text-center">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-wedding-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <FloralCorner className="absolute top-0 left-0 opacity-40" />
      <FloralCorner className="absolute bottom-0 right-0 rotate-180 opacity-40" />
      
      <Butterfly className="absolute top-1/4 left-10 hidden md:block" />
      <Butterfly className="absolute bottom-1/4 right-10 hidden md:block" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center"
      >
        <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-wedding-gold/30 rounded-sm rotate-45" />
          <div className="absolute inset-2 border border-wedding-gold/20 rounded-sm rotate-45" />
          <div className="text-wedding-gold font-serif flex items-center gap-1">
            <span className="text-6xl font-script transform -translate-y-2">A</span>
            <span className="text-3xl font-script opacity-50">&</span>
            <span className="text-6xl font-script transform translate-y-2">H</span>
          </div>
        </div>

        <p className="text-wedding-gold uppercase tracking-[0.3em] mb-4 text-sm font-bold">
          {t("opening")}
        </p>
        
        <p className="text-wedding-text tracking-[0.1em] mb-2 text-sm italic">
          {weddingData.couple.brideShort} dan {weddingData.couple.groomShort}
        </p>
        
        <p className="text-wedding-text tracking-[0.2em] mb-12 text-sm">
          {weddingData.date.day[lang]}, {weddingData.date.full}
        </p>

        <Button onClick={scrollToMain} className="group">
          {t("openInv")}
          <ChevronDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
        </Button>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10"
      >
        <div className="w-[1px] h-12 bg-wedding-gold/30 mx-auto" />
      </motion.div>
    </section>
  );
};
