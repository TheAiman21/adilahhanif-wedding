"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2f2e29]/45 backdrop-blur-md"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 80, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            ref={modalRef}
            className={cn(
              "relative w-full max-w-md rounded-t-[2rem] border border-wedding-gold/20 bg-wedding-bg p-6 pb-8 shadow-[0_24px_80px_-24px_rgba(61,53,35,0.35)] sm:rounded-[2rem] sm:p-8",
              "focus:outline-none"
            )}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-xl font-serif text-wedding-gold">{title}</h3>
              <button
                aria-label="Close"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-wedding-gold/10 bg-white/50 transition-colors hover:bg-wedding-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wedding-gold/60"
              >
                <X className="h-5 w-5 text-wedding-text" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
