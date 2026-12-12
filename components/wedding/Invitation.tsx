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
            <p className="font-serif text-xl mb-8 text-wedding-gold italic">
              Bismillahir Rahmanir Rahim
            </p>

            <div className="space-y-4 mb-12">
              <h2 className="text-2xl font-serif text-wedding-gold">
                {weddingData.parents.father}
              </h2>
              <h2 className="text-2xl font-serif text-wedding-gold">
                & {weddingData.parents.mother}
              </h2>
            </div>

            <p className="text-wedding-text mb-8 leading-loose">
              {t("inviteLine1")}<br />
              {t("inviteLine2")}
            </p>

            <p className="text-wedding-text mb-12 italic">
              {t("inviteLine3")}
            </p>

            <h3 className="text-3xl md:text-4xl font-script text-wedding-gold mb-8">
              {weddingData.couple.bride}
            </h3>

            <p className="text-wedding-text mb-8 italic">
              {t("inviteLine4")}
            </p>

            <h3 className="text-3xl md:text-4xl font-script text-wedding-gold mb-12">
              {weddingData.couple.groom}
            </h3>

            <div className="w-24 h-[1px] bg-wedding-gold/30 mx-auto" />
          </motion.div>
        </GoldFrame>
      </div>
    </section>
  );
};
