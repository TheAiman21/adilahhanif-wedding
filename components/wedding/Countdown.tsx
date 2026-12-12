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
    <section className="px-4 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-4xl rounded-[2.25rem] border border-wedding-gold/15 bg-white/55 px-5 py-10 text-center shadow-[0_24px_70px_-48px_rgba(129,106,64,0.55)] backdrop-blur-sm sm:px-10 sm:py-12"
      >
        <p className="mb-5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-wedding-text/55 sm:text-xs">
          {t("countdown")}
        </p>
        <p className="mx-auto mb-10 inline-block border-y border-wedding-gold/15 px-5 py-2 font-serif text-sm tracking-[0.12em] text-wedding-gold sm:text-lg sm:tracking-[0.18em]">
          {weddingData.date.day[lang].toUpperCase()} <span className="mx-1 opacity-35">/</span> {weddingData.date.dayNum} <span className="mx-1 opacity-35">/</span> {weddingData.date.month[lang].toUpperCase()} <span className="mx-1 opacity-35">/</span> {weddingData.date.year}
        </p>

        {timeLeft.status === "pending" ? (
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {[
              { label: t("hari"), value: timeLeft.days },
              { label: t("jam"), value: timeLeft.hours },
              { label: t("minit"), value: timeLeft.minutes },
              { label: t("saat"), value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-wedding-gold/10 bg-wedding-bg/80 px-1 py-4 sm:py-6">
                <div className="mb-2 font-serif text-2xl text-wedding-gold sm:text-5xl">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-wedding-text/55 sm:text-xs sm:tracking-[0.18em]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-wedding-gold/10 bg-wedding-gold/[0.06] px-4 py-6 font-serif text-lg text-wedding-gold sm:text-2xl">
            {timeLeft.status === "ongoing" ? t("ongoing") : t("ended")}
          </div>
        )}
      </motion.div>
    </section>
  );
};
