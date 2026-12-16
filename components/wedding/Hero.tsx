"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { Button } from "@/components/ui/Button";
import { Butterfly, FloralCorner } from "./FloralDecor";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export const Hero = () => {
  const { t, lang } = useLanguage();
  const brideInitial = weddingData.couple.brideShort.charAt(0).toUpperCase();
  const groomInitial = weddingData.couple.groomShort.charAt(0).toUpperCase();
  const brideName = weddingData.couple.brideShort.charAt(0).toUpperCase() + weddingData.couple.brideShort.slice(1);
  const groomName = weddingData.couple.groomShort.charAt(0).toUpperCase() + weddingData.couple.groomShort.slice(1);

  const scrollToMain = () => {
    window.dispatchEvent(new Event("wedding:play-music"));
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-wedding-bg px-5 py-24 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(80vw,38rem)] w-[min(80vw,38rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-wedding-gold/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(64vw,30rem)] w-[min(64vw,30rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-wedding-gold/[0.07]" />

      <FloralCorner className="absolute left-0 top-0 scale-75 origin-top-left opacity-35 md:scale-100" />
      <FloralCorner className="absolute bottom-0 right-0 rotate-180 scale-75 origin-bottom-right opacity-35 md:scale-100" />
      <Butterfly className="absolute left-10 top-1/4 hidden md:block" />
      <Butterfly className="absolute bottom-1/4 right-10 hidden md:block" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex max-w-xl flex-col items-center"
      >
        <div className="relative mb-8 flex h-40 w-40 items-center justify-center md:h-44 md:w-44">
          <div className="absolute inset-0 rotate-45 rounded-[1.75rem] border border-wedding-gold/30" />
          <div className="absolute inset-2 rotate-45 rounded-3xl border border-wedding-gold/20" />
          <div className="relative flex items-center text-wedding-gold">
            <span className="-translate-y-1 font-script text-7xl leading-none">{brideInitial}</span>
            <span className="mx-1 font-script text-3xl opacity-50">&</span>
            <span className="translate-y-1 font-script text-7xl leading-none">{groomInitial}</span>
          </div>
        </div>

        <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.38em] text-wedding-gold sm:text-xs">
          {t("opening")}
        </p>

        <h1 className="mb-5 font-script text-5xl leading-tight text-wedding-gold sm:text-6xl">
          {brideName}{" "}
          <span className="text-3xl opacity-60">&</span> {groomName}
        </h1>

        <div className="mb-9 flex items-center gap-3 text-wedding-text/80">
          <span className="h-px w-8 bg-wedding-gold/25" />
          <p className="font-serif text-[0.65rem] uppercase tracking-[0.18em] sm:text-xs">
            {weddingData.date.day[lang]}, {weddingData.date.full}
            <span className="mt-1.5 block">{weddingData.date.hijri[lang]}</span>
          </p>
          <span className="h-px w-8 bg-wedding-gold/25" />
        </div>

        <Button onClick={scrollToMain} className="group min-w-48" aria-label={t("openInv")}>
          {t("openInv")}
          <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
        </Button>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-7 z-10"
      >
        <div className="mx-auto h-10 w-px bg-linear-to-b from-wedding-gold/50 to-transparent" />
      </motion.div>
    </section>
  );
};
