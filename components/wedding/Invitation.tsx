"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { GoldFrame } from "./FloralDecor";
import { useLanguage } from "@/lib/LanguageContext";

export const Invitation = () => {
  const { t } = useLanguage();

  return (
    <section id="invitation" className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <GoldFrame className="p-3 sm:p-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 px-5 py-12 text-center sm:px-12 sm:py-16"
          >
            <div className="mb-10">
              <p className="mb-2 text-2xl text-wedding-gold sm:text-3xl">بسم الله الرحمن الرحيم</p>
              <p className="text-[0.58rem] uppercase tracking-[0.22em] text-wedding-gold/65 sm:text-[0.65rem]">
                Bismillahir Rahmanir Rahim
              </p>
            </div>

            <div className="mb-10 space-y-3">
              <h2 className="text-base font-semibold tracking-[0.12em] text-wedding-gold sm:text-xl">
                {weddingData.parents.father}
              </h2>
              <p className="font-script text-2xl text-wedding-gold/55">&</p>
              <h2 className="text-base font-semibold tracking-[0.12em] text-wedding-gold sm:text-xl">
                {weddingData.parents.mother}
              </h2>
            </div>

            <p className="mb-3 text-[0.65rem] leading-7 tracking-[0.16em] text-wedding-text/75 sm:text-xs">
              {t("inviteLine1")}
            </p>
            <p className="mb-8 text-[0.65rem] leading-7 tracking-[0.16em] text-wedding-text/75 sm:text-xs">
              {t("inviteLine2")}
            </p>

            <div className="mx-auto mb-8 h-px w-16 bg-wedding-gold/35" />

            <p className="mb-8 text-[0.65rem] tracking-[0.16em] text-wedding-text/75 sm:text-xs">
              {t("inviteLine3")}
            </p>

            <h3 className="mb-6 font-script text-5xl leading-tight text-wedding-gold sm:text-6xl">
              {weddingData.couple.bride}
            </h3>

            <p className="mb-6 text-[0.58rem] uppercase tracking-[0.22em] text-wedding-text/55 sm:text-[0.65rem]">
              {t("inviteLine4")}
            </p>

            <h3 className="mb-8 font-script text-5xl leading-tight text-wedding-gold sm:text-6xl">
              {weddingData.couple.groom}
            </h3>

            <div className="mx-auto h-px w-16 bg-wedding-gold/35" />
          </motion.div>
        </GoldFrame>
      </div>
    </section>
  );
};
