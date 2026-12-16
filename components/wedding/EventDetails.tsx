"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { Button } from "@/components/ui/Button";
import { MapPin, Calendar, Navigation } from "lucide-react";
import { useLanguage, TranslationKey } from "@/lib/LanguageContext";
import Image from "next/image";

export const EventDetails = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-4xl border border-wedding-gold/15 bg-white/55 p-6 shadow-[0_20px_60px_-44px_rgba(129,106,64,0.45)] backdrop-blur-sm sm:p-8"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-wedding-gold/15 bg-wedding-gold/[0.07]">
              <Calendar className="h-5 w-5 text-wedding-gold" />
            </span>
            <h2 className="text-2xl text-wedding-gold sm:text-3xl">{t("eventDetails")}</h2>
          </div>

          <div className="space-y-6">
            <div className="border-b border-wedding-gold/10 pb-6">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-wedding-text/55">{t("tarikh")}</p>
              <p className="font-serif text-lg leading-relaxed text-wedding-gold sm:text-xl">
                {weddingData.date.day[lang]}, {weddingData.date.dayNum} {weddingData.date.month[lang]} {weddingData.date.year}
              </p>
              <p className="mt-1 font-serif text-sm text-wedding-text/65 sm:text-base">
                {weddingData.date.hijri[lang]}
              </p>
            </div>

            <div>
              <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-wedding-text/55">{t("masa")}</p>
              <div className="space-y-4">
                {weddingData.events.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-wedding-gold/50 bg-wedding-gold/20" />
                    <div>
                      <p className="font-serif text-base text-wedding-gold sm:text-lg">{event.time}</p>
                      <p className="mt-1 text-sm text-wedding-text/65">{t(event.nameKey as TranslationKey)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-4xl border border-wedding-gold/15 bg-white/55 p-6 shadow-[0_20px_60px_-44px_rgba(129,106,64,0.45)] backdrop-blur-sm sm:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-wedding-gold/15 bg-wedding-gold/[0.07]">
              <MapPin className="h-5 w-5 text-wedding-gold" />
            </span>
            <h2 className="text-2xl text-wedding-gold sm:text-3xl">{t("location")}</h2>
          </div>

          <div className="relative mb-5 aspect-4/3 w-full overflow-hidden rounded-2xl border border-wedding-gold/15 bg-wedding-gold/5">
            <Image
              src={weddingData.venue.image}
              alt="Wedding venue"
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/25 to-transparent" />
          </div>

          <p className="mb-5 text-sm leading-6 text-wedding-text/75">
            <span className="block font-serif text-base text-wedding-gold">{weddingData.venue.name}</span>
            {weddingData.venue.address}
          </p>

          <Button asChild className="w-full">
            <a href={weddingData.venue.mapLink} target="_blank" rel="noopener noreferrer">
              <Navigation className="mr-2 h-4 w-4" />
              {t("lihatLokasi")}
            </a>
          </Button>
        </motion.article>
      </div>
    </section>
  );
};
