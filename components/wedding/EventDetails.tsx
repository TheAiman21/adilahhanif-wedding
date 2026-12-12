"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/data/wedding";
import { Button } from "@/components/ui/Button";
import { MapPin, Calendar, Clock } from "lucide-react";
import * as ics from 'ics';

export const EventDetails = () => {
  const downloadIcs = () => {
    const date = new Date(weddingData.date.iso);
    const event: ics.EventAttributes = {
      start: [date.getFullYear(), date.getMonth() + 1, date.getDate(), 9, 0],
      duration: { hours: 8 },
      title: weddingData.title,
      description: `Majlis Perkahwinan ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}`,
      location: `${weddingData.venue.name}, ${weddingData.venue.address}`,
      url: window.location.href,
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
    };

    ics.createEvent(event, (error, value) => {
      if (error) {
        console.log(error);
        return;
      }
      const blob = new Blob([value], { type: 'text/calendar;charset=utf-8' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'wedding-adilah-hanif.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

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
          <h2 className="text-4xl font-serif text-wedding-gold mb-8">Butiran Majlis</h2>
          
          <div className="flex gap-4">
            <Calendar className="w-6 h-6 text-wedding-gold shrink-0" />
            <div>
              <p className="font-medium text-wedding-text uppercase tracking-wider">Tarikh</p>
              <p className="text-xl text-wedding-gold font-serif">
                {weddingData.date.day}, {weddingData.date.dayNum} Disember {weddingData.date.year}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock className="w-6 h-6 text-wedding-gold shrink-0" />
            <div className="space-y-2">
              <p className="font-medium text-wedding-text uppercase tracking-wider">Masa</p>
              {weddingData.events.map((event, index) => (
                <div key={index}>
                  <p className="text-wedding-gold font-serif text-lg">{event.time}</p>
                  <p className="text-sm text-wedding-text opacity-70">{event.name}</p>
                </div>
              ))}
            </div>
          </div>

          <Button variant="outline" onClick={downloadIcs} className="w-full sm:w-auto">
            Tambah ke Kalendar
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl font-serif text-wedding-gold mb-8">Lokasi</h2>
          
          <div className="flex gap-4">
            <MapPin className="w-6 h-6 text-wedding-gold shrink-0" />
            <div>
              <p className="font-medium text-wedding-text uppercase tracking-wider">Alamat</p>
              <p className="text-lg text-wedding-gold font-serif leading-relaxed">
                {weddingData.venue.name}<br />
                {weddingData.venue.address}
              </p>
            </div>
          </div>

          <div className="aspect-video w-full bg-wedding-gold/10 rounded-2xl flex items-center justify-center p-8 text-center border border-wedding-gold/20">
            <div>
              <MapPin className="w-12 h-12 text-wedding-gold mx-auto mb-4 opacity-50" />
              <p className="text-sm text-wedding-text italic mb-6">
                Klik butang di bawah untuk navigasi menggunakan Google Maps
              </p>
              <Button asChild>
                <a href={weddingData.venue.mapLink} target="_blank" rel="noopener noreferrer">
                  Lihat Lokasi
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
