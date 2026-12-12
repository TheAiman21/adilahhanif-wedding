"use client";

import { motion } from "framer-motion";

export const FloralCorner = ({ className }: { className?: string }) => (
  <div className={className}>
    <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10C10 10 50 10 80 40C110 70 110 110 110 110" stroke="#B8995A" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 10C10 10 10 50 40 80C70 110 110 110 110 110" stroke="#B8995A" strokeWidth="1" strokeLinecap="round" />
      <circle cx="110" cy="110" r="3" fill="#B8995A" />
      <path d="M40 20C40 20 60 10 80 20" stroke="#B8995A" strokeWidth="0.5" />
      <path d="M20 40C20 40 10 60 20 80" stroke="#B8995A" strokeWidth="0.5" />
    </svg>
  </div>
);

export const Butterfly = ({ className }: { className?: string }) => (
  <motion.div
    animate={{ 
      y: [0, -10, 0],
      rotate: [0, 5, -5, 0]
    }}
    transition={{ 
      duration: 4, 
      repeat: Infinity,
      ease: "easeInOut"
    }}
    className={className}
  >
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 15C15 15 10 5 5 10C0 15 10 20 15 15Z" fill="#B8995A" fillOpacity="0.3" />
      <path d="M15 15C15 15 20 5 25 10C30 15 20 20 15 15Z" fill="#B8995A" fillOpacity="0.3" />
      <path d="M15 12V18" stroke="#B8995A" strokeWidth="1" />
    </svg>
  </motion.div>
);

export const GoldFrame = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative p-1 ${className}`}>
    <div className="absolute inset-0 border-[1px] border-wedding-gold/30 m-2 pointer-events-none" />
    <div className="absolute inset-0 border-[3px] border-wedding-gold/10 m-1 pointer-events-none" />
    <div className="relative bg-wedding-bg shadow-[0_0_50px_rgba(184,153,90,0.05)]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-20 pointer-events-none" />
      {children}
    </div>
  </div>
);

export const FloralDivider = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center justify-center gap-4 py-8", className)}>
    <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-wedding-gold/30" />
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-wedding-gold opacity-40">
      <path d="M20 5C20 5 22 15 32 15C22 15 20 25 20 25C20 25 18 15 8 15C18 15 20 5 20 5Z" fill="currentColor" />
    </svg>
    <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-wedding-gold/30" />
  </div>
);
