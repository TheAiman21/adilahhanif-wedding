"use client";

import { useState, useEffect } from "react";
import { weddingData } from "@/data/wedding";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const TARGET_DATE = new Date("2026-12-26T09:00:00+08:00");
const END_DATE = new Date("2026-12-26T17:00:00+08:00");

export const Countdown = () => {
  const { t, lang } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    status: "pending" | "ongoing" | "ended";
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      
      if (now > END_DATE) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, status: "ended" });
        return;
      }
      
      if (now > TARGET_DATE) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, status: "ongoing" });
        return;
      }

      const difference = TARGET_DATE.getTime() - now.getTime();
      
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        status: "pending",
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) return null;

  return (
    <section className="py-20 px-4 bg-wedding-bg text-center">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-wedding-gold/20 shadow-sm"
        >
          <div className="mb-12">
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-wedding-text mb-6">
              {t("countdown")}
            </h2>
            <div className="flex flex-col items-center gap-4">
              <span className="text-wedding-gold font-serif text-2xl md:text-3xl tracking-widest border-y border-wedding-gold/20 py-2">
                {weddingData.date.day[lang].toUpperCase()} / {weddingData.date.dayNum} / {weddingData.date.month[lang]} / {weddingData.date.year}
              </span>
            </div>
          </div>

          {timeLeft.status === "pending" ? (
            <div className="grid grid-cols-4 gap-4 md:gap-8">
              {[
                { label: t("hari"), value: timeLeft.days },
                { label: t("jam"), value: timeLeft.hours },
                { label: t("minit"), value: timeLeft.minutes },
                { label: t("saat"), value: timeLeft.seconds },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="text-3xl md:text-5xl font-serif text-wedding-gold mb-2">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] md:text-xs uppercase tracking-widest text-wedding-text opacity-70">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-2xl md:text-3xl font-serif text-wedding-gold animate-pulse">
              {timeLeft.status === "ongoing" 
                ? t("ongoing") 
                : t("ended")}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
