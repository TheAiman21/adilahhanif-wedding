"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FloralCorner = ({ className }: { className?: string }) => (
  <div className={className}>
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10C10 10 50 10 80 40C110 70 110 110 110 110" stroke="#A88A4F" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 10C10 10 10 50 40 80C70 110 110 110 110 110" stroke="#A88A4F" strokeWidth="1" strokeLinecap="round" />
      <circle cx="110" cy="110" r="3" fill="#A88A4F" />
      <path d="M40 20C40 20 60 10 80 20" stroke="#A88A4F" strokeWidth="0.5" />
      <path d="M20 40C20 40 10 60 20 80" stroke="#A88A4F" strokeWidth="0.5" />
    </svg>
  </div>
);

export const Butterfly = ({ className }: { className?: string }) => (
  <motion.div
    animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    className={className}
  >
    <svg width="34" height="34" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 15C15 15 10 5 5 10C0 15 10 20 15 15Z" fill="#A88A4F" fillOpacity="0.35" />
      <path d="M15 15C15 15 20 5 25 10C30 15 20 20 15 15Z" fill="#A88A4F" fillOpacity="0.35" />
      <path d="M15 12V18" stroke="#A88A4F" strokeWidth="1" />
    </svg>
  </motion.div>
);

export const GoldFrame = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative ${className}`}>
    <div className="pointer-events-none absolute -inset-2 rounded-[2.25rem] border border-wedding-gold/15" />
    <div className="pointer-events-none absolute inset-1 rounded-[2rem] border border-wedding-gold/25" />
    <div className="pointer-events-none absolute inset-3 rounded-[1.75rem] border border-wedding-gold/10" />
    <div className="relative overflow-hidden rounded-[1.75rem] border border-wedding-gold/15 bg-wedding-bg/95 shadow-[0_24px_70px_-38px_rgba(129,106,64,0.45)]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(168,138,79,.45)_0.7px,transparent_0.7px)] [background-size:8px_8px]" />
      {children}
    </div>
  </div>
);

export const FloralDivider = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center justify-center gap-3 py-5", className)}>
    <div className="h-px w-10 bg-gradient-to-r from-transparent to-wedding-gold/35 sm:w-20" />
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-wedding-gold/55">
      <path d="M20 5C20 5 22 15 32 15C22 15 20 25 20 25C20 25 18 15 8 15C18 15 20 5 20 5Z" fill="currentColor" />
    </svg>
    <div className="h-px w-10 bg-gradient-to-l from-transparent to-wedding-gold/35 sm:w-20" />
  </div>
);
