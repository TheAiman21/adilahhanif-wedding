"use client";

import { Share2, Check } from "lucide-react";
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
    <div className="fixed right-4 top-4 z-40 sm:right-6 sm:top-6">
      <motion.button
        aria-label="Share invitation"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.92 }}
        onClick={handleShare}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-wedding-gold/20 bg-white/80 shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md text-wedding-gold transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50"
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
    </div>
  );
};
