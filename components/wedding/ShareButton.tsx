"use client";

import { Share2, Check, MessageCircle } from "lucide-react";
import { useState } from "react";
import { weddingData } from "@/data/wedding";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export const ShareButton = () => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [showAd, setShowAd] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: weddingData.title[lang],
      text: `Jemputan ke Majlis Kesyukuran Pernikahan ${weddingData.couple.brideShort} & ${weddingData.couple.groomShort}`,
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

      <div className="relative">
        <motion.button
          type="button"
          onClick={() => setShowAd((current) => !current)}
          whileTap={{ scale: 0.92 }}
          aria-label="Digital wedding card service"
          aria-expanded={showAd}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-wedding-gold/20 bg-white/90 text-wedding-gold shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md transition-colors hover:bg-wedding-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50"
        >
          <MessageCircle className="h-5 w-5" />
        </motion.button>

        <AnimatePresence>
          {showAd && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              className="absolute right-0 top-14 w-64 rounded-2xl border border-wedding-gold/20 bg-white/95 p-4 text-left text-wedding-text shadow-[0_18px_50px_-20px_rgba(61,53,35,0.4)] backdrop-blur-md"
            >
              <p className="font-serif text-base text-wedding-gold">
                {lang === "ms" ? "Kad Kahwin Digital" : "Digital Wedding Card"}
              </p>
              <p className="mt-1 text-xs leading-5 opacity-70">
                {lang === "ms"
                  ? "Boleh tempah kad kahwin digital yang elegan dan mudah dikongsi."
                  : "Get an elegant and easy-to-share digital wedding invitation."}
              </p>
              <a
                href="https://wa.me/60162754922?text=Hi%20Aiman%2C%20saya%20berminat%20dengan%20kad%20kahwin%20digital."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-full bg-wedding-gold px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#967740]"
              >
                <MessageCircle className="h-4 w-4" />
                016-275 4922
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
