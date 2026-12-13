"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const START_AT_SECONDS = 45;
const FADE_DURATION_MS = 1400;

export const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const isMutedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);

  const fadeTo = useCallback(
    (targetVolume: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }

      const startVolume = audio.volume;
      const startTime = performance.now();

      fadeTimerRef.current = window.setInterval(() => {
        const progress = Math.min((performance.now() - startTime) / FADE_DURATION_MS, 1);
        audio.volume = startVolume + (targetVolume - startVolume) * progress;

        if (progress >= 1) {
          if (fadeTimerRef.current !== null) {
            window.clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
        }
      }, 40);
    },
    [fadeTimerRef]
  );

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      fadeTo(isMutedRef.current ? 0 : 0.7);
    } catch {
      // Browsers may require a user interaction before playback can begin.
    }
  }, [fadeTo, isMutedRef]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;

    const setStartPosition = () => {
      if (audio.currentTime < START_AT_SECONDS) {
        audio.currentTime = START_AT_SECONDS;
      }
    };

    if (audio.readyState >= 1) {
      setStartPosition();
    } else {
      audio.addEventListener("loadedmetadata", setStartPosition, { once: true });
    }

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
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      window.removeEventListener("wedding:play-music", handlePlayEvent);
      window.removeEventListener("pointerdown", handleFirstInteraction);
    };
  }, [playMusic]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      isMutedRef.current = false;
      setIsMuted(false);
      if (audio.paused) {
        void playMusic().then(() => fadeTo(0.7));
      } else {
        fadeTo(0.7);
      }
    } else {
      isMutedRef.current = true;
      setIsMuted(true);
      fadeTo(0);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/lagu.mp3" loop preload="auto" />
      <motion.button
        type="button"
        onClick={toggleMusic}
        whileTap={{ scale: 0.92 }}
        aria-label={isMuted ? "Turn music volume on" : "Turn music volume off"}
        aria-pressed={!isMuted}
        className="fixed bottom-4 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-wedding-gold/20 bg-white/90 text-wedding-gold shadow-[0_8px_30px_-18px_rgba(61,53,35,0.45)] backdrop-blur-md transition-colors hover:bg-wedding-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/50 sm:bottom-6 sm:left-6"
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </motion.button>
    </>
  );
};
