"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Volume2 } from "lucide-react";

export const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    void playMusic();

    const handlePlayEvent = () => {
      void playMusic();
    };

    const handleFirstInteraction = () => {
      void playMusic();
    };

    window.addEventListener("wedding:play-music", handlePlayEvent);
    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("wedding:play-music", handlePlayEvent);
      window.removeEventListener("pointerdown", handleFirstInteraction);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void playMusic();
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/lagu.mp3" loop preload="auto" />
      <motion.button
        type="button"
        onClick={toggleMusic}
        whileTap={{ scale: 0.92 }}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="fixed bottom-4 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-wedding-gold/20 bg-white/90 text-wedding-gold shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md transition-colors hover:bg-wedding-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50 sm:bottom-6 sm:left-6"
      >
        {isPlaying ? <Pause className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </motion.button>
    </>
  );
};
