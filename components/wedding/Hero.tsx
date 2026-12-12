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
      <FloralCorner className="absolute top-0 left-0" />
      <FloralCorner className="absolute bottom-0 right-0 rotate-180" />
      
      <Butterfly className="absolute top-1/4 left-10 hidden md:block" />
      <Butterfly className="absolute bottom-1/4 right-10 hidden md:block" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10"
      >
        <p className="text-wedding-gold uppercase tracking-[0.3em] mb-6 text-sm font-medium">
          {t("opening")}
        </p>
        
        <h1 className="text-5xl md:text-7xl font-script text-wedding-gold mb-4 leading-relaxed">
          {weddingData.couple.brideShort} <span className="text-3xl md:text-4xl">&</span> {weddingData.couple.groomShort}
        </h1>
        
        <p className="text-wedding-text tracking-[0.2em] mb-12 text-lg">
          {weddingData.date.day[lang].toUpperCase()}, {weddingData.date.full}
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
