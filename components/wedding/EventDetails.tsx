"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { Button } from "@/components/ui/Button";
import { MapPin, Calendar, Clock } from "lucide-react";
import { useLanguage, TranslationKey } from "@/lib/LanguageContext";
import Image from "next/image";

export const EventDetails = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 px-4 bg-white/50">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl font-serif text-wedding-gold mb-8">{t("eventDetails")}</h2>
          
          <div className="flex gap-4">
            <Calendar className="w-6 h-6 text-wedding-gold shrink-0" />
            <div>
              <p className="font-medium text-wedding-text uppercase tracking-wider">{t("tarikh")}</p>
              <p className="text-xl text-wedding-gold font-serif">
                {weddingData.date.day[lang]}, {weddingData.date.dayNum} {weddingData.date.month[lang]} {weddingData.date.year}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock className="w-6 h-6 text-wedding-gold shrink-0" />
            <div className="space-y-4">
              <p className="font-medium text-wedding-text uppercase tracking-wider">{t("masa")}</p>
              {weddingData.events.map((event, index) => (
                <div key={index}>
                  <p className="text-wedding-gold font-serif text-lg">{event.time}</p>
                  <p className="text-sm text-wedding-text opacity-70">
                    {t(event.nameKey as TranslationKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl font-serif text-wedding-gold mb-8">{t("location")}</h2>
          
          <div className="flex gap-4">
            <MapPin className="w-6 h-6 text-wedding-gold shrink-0" />
            <div>
              <p className="font-medium text-wedding-text uppercase tracking-wider">{t("alamat")}</p>
              <p className="text-lg text-wedding-gold font-serif leading-relaxed">
                {weddingData.venue.name}<br />
                {weddingData.venue.address}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative aspect-[2.74/1] w-full rounded-2xl overflow-hidden border border-wedding-gold/20 shadow-sm bg-wedding-gold/5">
              <Image 
                src={weddingData.venue.image}
                alt="Wedding Venue Panoramic View"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            <div className="text-center">
              <p className="text-sm text-wedding-text italic mb-6">
                {t("navigasi")}
              </p>
              <Button asChild className="w-full">
                <a href={weddingData.venue.mapLink} target="_blank" rel="noopener noreferrer">
                  {t("lihatLokasi")}
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
