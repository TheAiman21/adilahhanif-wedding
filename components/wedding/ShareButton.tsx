"use client";

import { Share2, Check, MessageCircle } from "lucide-react";
import { useState } from "react";
import { weddingData } from "@/data/wedding";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export const ShareButton = () => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: weddingData.title[lang],
      text: `Jemputan ke Majlis Perkahwinan ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // The native share sheet can be dismissed by the user.
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div className="fixed right-4 top-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:top-6">
      <motion.button
        aria-label="Share invitation"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.92 }}
        onClick={handleShare}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-wedding-gold/20 bg-white/80 shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] text-wedding-gold backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50"
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.div key="check" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
              <Check className="h-5 w-5" />
            </motion.div>
          ) : (
            <motion.div key="share" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}>
              <Share2 className="h-5 w-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <motion.a
        href="https://wa.me/60162754922?text=Hi%20Aiman%2C%20saya%20berminat%20dengan%20kad%20kahwin%20digital."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Aiman for an e-wedding card"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="flex min-h-11 items-center gap-2 rounded-full border border-wedding-gold/20 bg-white/90 px-3 py-2 text-wedding-gold shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md transition-colors hover:bg-wedding-gold hover:text-white sm:px-4"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="text-left">
          <span className="block text-[0.55rem] font-bold uppercase leading-none tracking-[0.12em]">
            {lang === "ms" ? "Kad Kahwin Digital" : "Digital Wedding Card"}
          </span>
          <span className="mt-1 block text-[0.48rem] leading-none opacity-70">016-275 4922</span>
        </span>
      </motion.a>
    </div>
  );
};
