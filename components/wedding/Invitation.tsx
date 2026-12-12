"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { GoldFrame } from "./FloralDecor";
import { useLanguage } from "@/lib/LanguageContext";

export const Invitation = () => {
  const { t } = useLanguage();

  return (
    <section id="invitation" className="py-20 px-4 bg-wedding-bg">
      <div className="max-w-3xl mx-auto">
        <GoldFrame className="p-8 md:p-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 space-y-2">
              <p className="text-3xl font-serif text-wedding-gold mb-2">بسم الله الرحمن الرحيم</p>
              <p className="text-xs tracking-[0.2em] text-wedding-gold opacity-70 uppercase">Bismillahir Rahmanir Rahim</p>
            </div>

            <div className="space-y-4 mb-12">
              <h2 className="text-2xl font-serif text-wedding-gold tracking-widest">
                {weddingData.parents.father}
              </h2>
              <p className="text-wedding-gold text-xl">&</p>
              <h2 className="text-2xl font-serif text-wedding-gold tracking-widest">
                {weddingData.parents.mother}
              </h2>
            </div>

            <p className="text-wedding-text text-sm mb-4 leading-loose tracking-widest uppercase">
              {t("inviteLine1")}
            </p>
            <p className="text-wedding-text text-sm mb-8 leading-loose tracking-widest uppercase">
              {t("inviteLine2")}
            </p>

            <div className="w-24 h-[1px] bg-wedding-gold/30 mx-auto mb-8" />

            <p className="text-wedding-text text-sm mb-12 tracking-widest uppercase">
              {t("inviteLine3")}
            </p>

            <h3 className="text-4xl md:text-5xl font-script text-wedding-gold mb-8">
              {weddingData.couple.bride}
            </h3>

            <p className="text-wedding-text text-xs mb-8 tracking-[0.2em] uppercase opacity-70">
              {t("inviteLine4")}
            </p>

            <h3 className="text-4xl md:text-5xl font-script text-wedding-gold mb-12">
              {weddingData.couple.groom}
            </h3>

            <div className="w-24 h-[1px] bg-wedding-gold/30 mx-auto" />
          </motion.div>
        </GoldFrame>
      </div>
    </section>
  );
};
